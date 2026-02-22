// ============================================================
// SECURITY UTILITIES
// Rate limiting, webhook signature verification, input sanitization.
// ============================================================

import { type NextRequest } from "next/server";
import { z } from "zod";

// ─── In-Memory Rate Limiter ─────────────────────────────────
// For production, replace with Redis (e.g., Upstash).

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

export function checkRateLimit(
  key: string,
  maxRequests = Number(process.env.RATE_LIMIT_MAX ?? 10),
  windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS ?? 60_000)
): { allowed: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  const entry = rateLimitStore.get(key);

  if (!entry || now > entry.resetAt) {
    const resetAt = now + windowMs;
    rateLimitStore.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: maxRequests - 1, resetAt };
  }

  if (entry.count >= maxRequests) {
    return { allowed: false, remaining: 0, resetAt: entry.resetAt };
  }

  entry.count++;
  return { allowed: true, remaining: maxRequests - entry.count, resetAt: entry.resetAt };
}

// ─── Webhook Signature Verification ───────────────────────

export async function verifyWebhookSignature(
  req: NextRequest,
  body: string
): Promise<boolean> {
  const secret = process.env.N8N_WEBHOOK_SECRET;
  if (!secret) return false;

  const signature = req.headers.get("x-webhook-signature");
  if (!signature) return false;

  // HMAC-SHA256 verification
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"]
  );

  const sigBytes = Buffer.from(signature.replace("sha256=", ""), "hex");
  const bodyBytes = encoder.encode(body);

  return crypto.subtle.verify("HMAC", key, sigBytes, bodyBytes);
}

// ─── Input Validation Schema ───────────────────────────────

export const leadFormSchema = z.object({
  firstName: z.string().min(1).max(100).trim(),
  lastName: z.string().min(1).max(100).trim(),
  email: z.string().email().max(255).toLowerCase(),
  phone: z.string().max(50).optional(),
  company: z.string().min(1).max(200).trim(),
  website: z.string().url().max(500).optional().or(z.literal("")),
  industry: z.string().min(1).max(100).trim(),
  companySize: z.enum(["1-10", "11-50", "51-200", "201-500", "500+"]),
  annualRevenue: z.string().max(100).optional(),
  automationGoal: z.string().min(10).max(2000).trim(),
  currentPainPoints: z.string().min(10).max(2000).trim(),
  budget: z.string().max(100).optional(),
  timeline: z.string().max(100).optional(),
  utmSource: z.string().max(100).optional(),
  utmMedium: z.string().max(100).optional(),
  utmCampaign: z.string().max(100).optional(),
  // Honeypot — must be empty
  website_url: z.string().max(0).optional(),
});

// ─── Request IP Extraction ─────────────────────────────────

export function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown"
  );
}

// ─── API Key Verification ──────────────────────────────────

export function verifyInternalApiKey(req: NextRequest): boolean {
  const key = req.headers.get("x-api-key");
  return key === process.env.APP_SECRET_KEY;
}

// ─── Sanitize String for HTML ──────────────────────────────

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
