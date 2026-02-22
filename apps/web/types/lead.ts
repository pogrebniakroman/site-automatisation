// ============================================================
// LEAD TYPES
// Central type definitions for the lead-to-offer pipeline.
// ============================================================

export type LeadCategory = "A" | "B" | "C";

export type LeadStatus =
  | "new"
  | "analyzing"
  | "analyzed"
  | "offer_generated"
  | "email_sent"
  | "follow_up"
  | "converted"
  | "lost";

export interface LeadFormInput {
  // Contact
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company: string;
  website?: string;
  // Business context
  industry: string;
  companySize: "1-10" | "11-50" | "51-200" | "201-500" | "500+";
  annualRevenue?: string;
  // Project details
  automationGoal: string;
  currentPainPoints: string;
  budget?: string;
  timeline?: string;
  // Meta
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

export interface LeadAnalysis {
  category: LeadCategory;
  score: number;                // 0–100
  reasoning: string;
  strengths: string[];
  concerns: string[];
  recommendedServices: string[];
  estimatedProjectValue: string;
  urgency: "high" | "medium" | "low";
  followUpStrategy: string;
}

export interface Lead extends LeadFormInput {
  id: string;
  status: LeadStatus;
  analysis?: LeadAnalysis;
  pdfUrl?: string;
  emailSentAt?: string;
  createdAt: string;
  updatedAt: string;
  ipAddress?: string;
  userAgent?: string;
}

// n8n webhook payload shape
export interface LeadWebhookPayload {
  leadId: string;
  lead: LeadFormInput;
  timestamp: string;
  source: string;
}

// PDF offer generation input
export interface OfferData {
  lead: Lead;
  analysis: LeadAnalysis;
  services: ServiceItem[];
  totalEstimate: string;
  validUntil: string;
  offerNumber: string;
}

export interface ServiceItem {
  name: string;
  description: string;
  price: string;
  timeline: string;
}

// API response shapes
export interface ApiSuccess<T = unknown> {
  success: true;
  data: T;
  message?: string;
}

export interface ApiError {
  success: false;
  error: string;
  code?: string;
}

export type ApiResponse<T = unknown> = ApiSuccess<T> | ApiError;
