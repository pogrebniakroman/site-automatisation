// ============================================================
// POST /api/leads
// Lead capture endpoint:
//  1. Validate & sanitize input
//  2. Rate-limit by IP
//  3. Store lead in Supabase
//  4. Trigger n8n webhook asynchronously
//  5. Return success immediately (non-blocking)
// ============================================================

import { type NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";
import {
  leadFormSchema,
  checkRateLimit,
  getClientIp,
  verifyInternalApiKey,
} from "@/lib/security";
import { createLead } from "@/lib/supabase";
import type { ApiResponse } from "@/types/lead";

export const runtime = "nodejs";

// ─── POST Handler ──────────────────────────────────────────

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    // 1. Rate limiting
    const ip = getClientIp(req);
    const rateCheck = checkRateLimit(`lead:${ip}`);

    if (!rateCheck.allowed) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Zu viele Anfragen. Bitte warten Sie kurz.", code: "RATE_LIMITED" },
        {
          status: 429,
          headers: {
            "Retry-After": String(Math.ceil((rateCheck.resetAt - Date.now()) / 1000)),
            "X-RateLimit-Remaining": "0",
          },
        }
      );
    }

    // 2. Parse body
    let rawBody: unknown;
    try {
      rawBody = await req.json();
    } catch {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Ungültiges JSON.", code: "BAD_REQUEST" },
        { status: 400 }
      );
    }

    // 3. Honeypot check (bot detection)
    if (
      rawBody &&
      typeof rawBody === "object" &&
      "website_url" in rawBody &&
      (rawBody as Record<string, unknown>).website_url
    ) {
      // Silently accept to fool bots — don't store
      return NextResponse.json<ApiResponse>({ success: true, data: { id: "ok" } });
    }

    // 4. Validate with Zod
    const input = leadFormSchema.parse(rawBody);

    // 5. Persist to Supabase
    const lead = await createLead(input, {
      ipAddress: ip,
      userAgent: req.headers.get("user-agent") ?? undefined,
    });

    // 6. Trigger n8n webhook — fire and forget, do NOT await
    triggerN8nWebhook(lead.id, input).catch((err) =>
      console.error("[n8n trigger error]", err)
    );

    return NextResponse.json<ApiResponse>(
      {
        success: true,
        data: { id: lead.id },
        message: "Vielen Dank! Wir melden uns in Kürze bei Ihnen.",
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof ZodError) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          error: "Bitte überprüfen Sie Ihre Eingaben.",
          code: "VALIDATION_ERROR",
        },
        { status: 422 }
      );
    }

    console.error("[POST /api/leads] Unexpected error:", err);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.", code: "INTERNAL_ERROR" },
      { status: 500 }
    );
  }
}

// ─── GET Handler (Admin) ───────────────────────────────────
// Returns all leads — protected by internal API key.

export async function GET(req: NextRequest): Promise<NextResponse> {
  if (!verifyInternalApiKey(req)) {
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Unauthorized", code: "UNAUTHORIZED" },
      { status: 401 }
    );
  }

  const { getAdminClient } = await import("@/lib/supabase");
  const db = getAdminClient();

  const { data, error } = await db
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    return NextResponse.json<ApiResponse>(
      { success: false, error: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json<ApiResponse>({ success: true, data });
}

// ─── n8n Webhook Trigger ───────────────────────────────────

async function triggerN8nWebhook(
  leadId: string,
  lead: ReturnType<typeof leadFormSchema.parse>
): Promise<void> {
  const webhookUrl = process.env.N8N_WEBHOOK_URL;
  if (!webhookUrl) {
    console.warn("[n8n] N8N_WEBHOOK_URL is not set — skipping trigger");
    return;
  }

  const payload = {
    leadId,
    lead,
    timestamp: new Date().toISOString(),
    source: "website",
  };

  const body = JSON.stringify(payload);

  // Generate HMAC-SHA256 signature
  const secret = process.env.N8N_WEBHOOK_SECRET ?? "";
  let signature = "";
  if (secret) {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );
    const sigBuffer = await crypto.subtle.sign("HMAC", key, encoder.encode(body));
    signature = `sha256=${Buffer.from(sigBuffer).toString("hex")}`;
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Webhook-Signature": signature,
      "X-Source": "ai-agency-website",
    },
    body,
    signal: AbortSignal.timeout(10_000), // 10s timeout
  });

  if (!response.ok) {
    throw new Error(`n8n webhook returned ${response.status}: ${await response.text()}`);
  }
}
