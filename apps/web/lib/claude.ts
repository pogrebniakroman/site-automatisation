// ============================================================
// CLAUDE AI CLIENT
// Lead quality analysis using Claude Opus 4.6 with
// adaptive thinking for nuanced A/B/C categorization.
// ============================================================

import Anthropic from "@anthropic-ai/sdk";
import type { LeadFormInput, LeadAnalysis } from "@/types/lead";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// ─── System Prompt ─────────────────────────────────────────

const LEAD_ANALYSIS_SYSTEM_PROMPT = `You are a senior business development analyst at an AI automation agency in Germany.
Your task is to analyze inbound leads and categorize them into A, B, or C quality tiers.

CATEGORIZATION CRITERIA:

**A-Lead (High Priority):**
- Budget: €10,000+ project value or clear ROI expectation
- Decision-making authority (CEO, CTO, COO, or stated decision maker)
- Specific automation goals with measurable outcomes
- Company size 11+ employees or revenue-generating business
- Timeline: within 3 months
- Pain points that AI automation directly addresses

**B-Lead (Medium Priority):**
- Budget: €3,000–€10,000 range
- Mixed signals on authority (manager-level or unclear)
- General interest with some specific goals
- Small business or startup with growth trajectory
- Timeline: 3–6 months
- Some automation potential

**C-Lead (Low Priority / Nurture):**
- No clear budget or very small (< €3,000)
- Early research stage / not ready to buy
- Too early-stage or no revenue yet
- Timeline: 6+ months or unknown
- Pain points not well-matched to AI automation

You must respond with a valid JSON object matching the specified schema.
Be direct, data-driven, and practical. Avoid generic advice.
Write all reasoning in German-business-friendly language (but use English for JSON keys).`;

// ─── Prompt Template ───────────────────────────────────────

function buildLeadAnalysisPrompt(lead: LeadFormInput): string {
  return `Analyze this inbound lead and provide a detailed quality assessment:

**Contact:** ${lead.firstName} ${lead.lastName}
**Company:** ${lead.company}${lead.website ? ` (${lead.website})` : ""}
**Industry:** ${lead.industry}
**Company Size:** ${lead.companySize} employees
**Annual Revenue:** ${lead.annualRevenue ?? "Not specified"}

**Automation Goal:**
${lead.automationGoal}

**Current Pain Points:**
${lead.currentPainPoints}

**Budget Indication:** ${lead.budget ?? "Not specified"}
**Timeline:** ${lead.timeline ?? "Not specified"}

---

Provide your analysis as a JSON object with this exact structure:
{
  "category": "A" | "B" | "C",
  "score": <integer 0-100>,
  "reasoning": "<2-3 sentence explanation of category decision in English>",
  "strengths": ["<strength 1>", "<strength 2>", "<strength 3>"],
  "concerns": ["<concern 1>", "<concern 2>"],
  "recommendedServices": ["<service 1>", "<service 2>", "<service 3>"],
  "estimatedProjectValue": "<e.g. '€8,000 – €15,000'>",
  "urgency": "high" | "medium" | "low",
  "followUpStrategy": "<concrete next step to take within 24h>"
}

Respond with ONLY the JSON object, no markdown, no explanation outside the JSON.`;
}

// ─── Main Analysis Function ─────────────────────────────────

export async function analyzeLead(lead: LeadFormInput): Promise<LeadAnalysis> {
  const stream = client.messages.stream({
    model: "claude-opus-4-6",
    max_tokens: 2048,
    thinking: { type: "adaptive" },
    output_config: { effort: "medium" },
    system: LEAD_ANALYSIS_SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: buildLeadAnalysisPrompt(lead),
      },
    ],
  });

  const response = await stream.finalMessage();

  // Extract the text content block (skip thinking blocks)
  const textBlock = response.content.find((b) => b.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("Claude returned no text content");
  }

  let analysis: LeadAnalysis;
  try {
    // Strip any accidental markdown fences
    const cleaned = textBlock.text
      .replace(/^```json\s*/i, "")
      .replace(/```\s*$/, "")
      .trim();
    analysis = JSON.parse(cleaned) as LeadAnalysis;
  } catch {
    throw new Error(
      `Failed to parse Claude response as JSON: ${textBlock.text.slice(0, 200)}`
    );
  }

  // Basic validation
  if (!["A", "B", "C"].includes(analysis.category)) {
    throw new Error(`Invalid category from Claude: ${analysis.category}`);
  }

  return analysis;
}

// ─── Offer Content Generator ───────────────────────────────

const OFFER_SYSTEM_PROMPT = `You are a senior consultant at an AI automation agency in Germany.
Write compelling, professional offer descriptions for small businesses.
Use clear, benefit-focused language. Be specific and concrete.
Write in professional German (Deutsch) unless specified otherwise.`;

export async function generateOfferContent(
  lead: LeadFormInput,
  analysis: LeadAnalysis
): Promise<{ executiveSummary: string; serviceDescriptions: string[] }> {
  const prompt = `
Create offer content for this client:

Company: ${lead.company} (${lead.industry}, ${lead.companySize} employees)
Their Goal: ${lead.automationGoal}
Pain Points: ${lead.currentPainPoints}
Recommended Services: ${analysis.recommendedServices.join(", ")}
Estimated Value: ${analysis.estimatedProjectValue}

Generate:
1. An executive summary (2-3 sentences, in German, highlighting the main benefit)
2. A brief description for each recommended service (1-2 sentences each, in German)

Respond with JSON:
{
  "executiveSummary": "<German text>",
  "serviceDescriptions": ["<service 1 description>", "<service 2 description>", ...]
}`;

  const stream = client.messages.stream({
    model: "claude-opus-4-6",
    max_tokens: 1024,
    thinking: { type: "adaptive" },
    system: OFFER_SYSTEM_PROMPT,
    messages: [{ role: "user", content: prompt }],
  });

  const response = await stream.finalMessage();
  const textBlock = response.content.find((b) => b.type === "text");

  if (!textBlock || textBlock.type !== "text") {
    throw new Error("No text in offer content response");
  }

  const cleaned = textBlock.text
    .replace(/^```json\s*/i, "")
    .replace(/```\s*$/, "")
    .trim();

  return JSON.parse(cleaned) as {
    executiveSummary: string;
    serviceDescriptions: string[];
  };
}
