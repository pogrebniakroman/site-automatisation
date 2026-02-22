// ============================================================
// SUPABASE CLIENT
// Two clients:
//  - anon  → for client-side (limited RLS-protected access)
//  - admin → for server-side API routes (service_role, full access)
// ============================================================

import { createClient } from "@supabase/supabase-js";
import type { Lead, LeadFormInput, LeadAnalysis, LeadStatus } from "@/types/lead";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// Client-side singleton
export const supabaseClient = createClient(supabaseUrl, supabaseAnonKey);

// Server-side admin client — NEVER expose to browser
export function getAdminClient() {
  return createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

// ─── Lead CRUD ─────────────────────────────────────────────

export async function createLead(
  input: LeadFormInput,
  meta: { ipAddress?: string; userAgent?: string } = {}
): Promise<Lead> {
  const db = getAdminClient();

  const { data, error } = await db
    .from("leads")
    .insert({
      first_name: input.firstName,
      last_name: input.lastName,
      email: input.email,
      phone: input.phone ?? null,
      company: input.company,
      website: input.website ?? null,
      industry: input.industry,
      company_size: input.companySize,
      annual_revenue: input.annualRevenue ?? null,
      automation_goal: input.automationGoal,
      current_pain_points: input.currentPainPoints,
      budget: input.budget ?? null,
      timeline: input.timeline ?? null,
      utm_source: input.utmSource ?? null,
      utm_medium: input.utmMedium ?? null,
      utm_campaign: input.utmCampaign ?? null,
      ip_address: meta.ipAddress ?? null,
      user_agent: meta.userAgent ?? null,
      status: "new",
    })
    .select()
    .single();

  if (error) throw new Error(`createLead: ${error.message}`);
  return mapRowToLead(data);
}

export async function getLeadById(id: string): Promise<Lead | null> {
  const db = getAdminClient();
  const { data, error } = await db
    .from("leads")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return mapRowToLead(data);
}

export async function updateLeadStatus(
  id: string,
  status: LeadStatus
): Promise<void> {
  const db = getAdminClient();
  const { error } = await db
    .from("leads")
    .update({ status })
    .eq("id", id);

  if (error) throw new Error(`updateLeadStatus: ${error.message}`);
}

export async function saveLeadAnalysis(
  id: string,
  analysis: LeadAnalysis
): Promise<void> {
  const db = getAdminClient();
  const { error } = await db
    .from("leads")
    .update({
      category: analysis.category,
      score: analysis.score,
      analysis_reasoning: analysis.reasoning,
      analysis_strengths: analysis.strengths,
      analysis_concerns: analysis.concerns,
      recommended_services: analysis.recommendedServices,
      estimated_value: analysis.estimatedProjectValue,
      urgency: analysis.urgency,
      follow_up_strategy: analysis.followUpStrategy,
      status: "analyzed",
    })
    .eq("id", id);

  if (error) throw new Error(`saveLeadAnalysis: ${error.message}`);
}

export async function saveLeadPdfUrl(
  id: string,
  pdfUrl: string
): Promise<void> {
  const db = getAdminClient();
  const { error } = await db
    .from("leads")
    .update({ pdf_url: pdfUrl, status: "offer_generated" })
    .eq("id", id);

  if (error) throw new Error(`saveLeadPdfUrl: ${error.message}`);
}

export async function markEmailSent(id: string): Promise<void> {
  const db = getAdminClient();
  const { error } = await db
    .from("leads")
    .update({ status: "email_sent", email_sent_at: new Date().toISOString() })
    .eq("id", id);

  if (error) throw new Error(`markEmailSent: ${error.message}`);
}

export async function logEmail(params: {
  leadId: string;
  type: string;
  subject: string;
  recipient: string;
  providerId?: string;
  metadata?: Record<string, unknown>;
}): Promise<void> {
  const db = getAdminClient();
  await db.from("email_logs").insert({
    lead_id: params.leadId,
    type: params.type,
    subject: params.subject,
    recipient: params.recipient,
    provider_id: params.providerId ?? null,
    metadata: params.metadata ?? null,
  });
}

export async function scheduleFollowUp(
  leadId: string,
  step: number,
  scheduledAt: Date
): Promise<void> {
  const db = getAdminClient();
  await db.from("follow_up_sequences").insert({
    lead_id: leadId,
    step,
    scheduled_at: scheduledAt.toISOString(),
  });
}

// ─── Row Mapper ─────────────────────────────────────────────

function mapRowToLead(row: Record<string, unknown>): Lead {
  return {
    id: row.id as string,
    firstName: row.first_name as string,
    lastName: row.last_name as string,
    email: row.email as string,
    phone: row.phone as string | undefined,
    company: row.company as string,
    website: row.website as string | undefined,
    industry: row.industry as string,
    companySize: row.company_size as Lead["companySize"],
    annualRevenue: row.annual_revenue as string | undefined,
    automationGoal: row.automation_goal as string,
    currentPainPoints: row.current_pain_points as string,
    budget: row.budget as string | undefined,
    timeline: row.timeline as string | undefined,
    utmSource: row.utm_source as string | undefined,
    utmMedium: row.utm_medium as string | undefined,
    utmCampaign: row.utm_campaign as string | undefined,
    ipAddress: row.ip_address as string | undefined,
    userAgent: row.user_agent as string | undefined,
    status: row.status as Lead["status"],
    category: row.category as Lead["category"] | undefined,
    analysis: row.category
      ? {
          category: row.category as LeadAnalysis["category"],
          score: row.score as number,
          reasoning: row.analysis_reasoning as string,
          strengths: (row.analysis_strengths as string[]) ?? [],
          concerns: (row.analysis_concerns as string[]) ?? [],
          recommendedServices: (row.recommended_services as string[]) ?? [],
          estimatedProjectValue: row.estimated_value as string,
          urgency: row.urgency as LeadAnalysis["urgency"],
          followUpStrategy: row.follow_up_strategy as string,
        }
      : undefined,
    pdfUrl: row.pdf_url as string | undefined,
    emailSentAt: row.email_sent_at as string | undefined,
    createdAt: row.created_at as string,
    updatedAt: row.updated_at as string,
  };
}
