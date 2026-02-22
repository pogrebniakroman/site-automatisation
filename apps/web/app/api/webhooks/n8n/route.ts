// ============================================================
// POST /api/webhooks/n8n
// Receives callbacks from n8n after workflow steps complete.
// Handles: analysis_done, email_sent, follow_up_scheduled
// All events verified by HMAC signature.
// ============================================================

import { type NextRequest, NextResponse } from "next/server";
import { verifyWebhookSignature } from "@/lib/security";
import {
  getLeadById,
  updateLeadStatus,
  saveLeadAnalysis,
  markEmailSent,
  scheduleFollowUp,
  logEmail,
} from "@/lib/supabase";
import type { LeadAnalysis } from "@/types/lead";

export const runtime = "nodejs";

type WebhookEvent =
  | { event: "analysis_done"; leadId: string; analysis: LeadAnalysis }
  | { event: "email_sent"; leadId: string; emailId: string; subject: string; type: string }
  | { event: "follow_up_scheduled"; leadId: string; step: number; scheduledAt: string }
  | { event: "lead_converted"; leadId: string }
  | { event: "lead_lost"; leadId: string; reason: string };

export async function POST(req: NextRequest): Promise<NextResponse> {
  // 1. Read raw body (needed for HMAC verification)
  const rawBody = await req.text();

  // 2. Verify HMAC signature
  const isValid = await verifyWebhookSignature(req, rawBody);
  if (!isValid) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let payload: WebhookEvent;
  try {
    payload = JSON.parse(rawBody) as WebhookEvent;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  try {
    switch (payload.event) {
      case "analysis_done": {
        const lead = await getLeadById(payload.leadId);
        if (!lead) break;
        await saveLeadAnalysis(payload.leadId, payload.analysis);
        break;
      }

      case "email_sent": {
        await markEmailSent(payload.leadId);
        await logEmail({
          leadId: payload.leadId,
          type: payload.type,
          subject: payload.subject,
          recipient: (await getLeadById(payload.leadId))?.email ?? "unknown",
          providerId: payload.emailId,
        });
        break;
      }

      case "follow_up_scheduled": {
        await scheduleFollowUp(
          payload.leadId,
          payload.step,
          new Date(payload.scheduledAt)
        );
        await updateLeadStatus(payload.leadId, "follow_up");
        break;
      }

      case "lead_converted": {
        await updateLeadStatus(payload.leadId, "converted");
        break;
      }

      case "lead_lost": {
        await updateLeadStatus(payload.leadId, "lost");
        break;
      }

      default:
        console.warn("[n8n webhook] Unknown event:", (payload as { event: string }).event);
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("[n8n webhook] Handler error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
