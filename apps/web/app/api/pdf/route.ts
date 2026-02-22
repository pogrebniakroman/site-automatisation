// ============================================================
// POST /api/pdf
// PDF offer generation endpoint.
// Called by n8n after lead analysis to generate and store offer PDF.
// Protected by internal API key.
// ============================================================

import { type NextRequest, NextResponse } from "next/server";
import { verifyInternalApiKey } from "@/lib/security";
import { getLeadById, saveLeadPdfUrl } from "@/lib/supabase";
import { generateOfferContent, analyzeLead } from "@/lib/claude";
import { buildOfferData, buildOfferHtml, renderOfferPdf, uploadPdfToStorage } from "@/lib/pdf";
import type { ApiResponse } from "@/types/lead";

export const runtime = "nodejs";
export const maxDuration = 60; // Puppeteer can take a while

export async function POST(req: NextRequest): Promise<NextResponse> {
  // 1. Authenticate
  if (!verifyInternalApiKey(req)) {
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Unauthorized", code: "UNAUTHORIZED" },
      { status: 401 }
    );
  }

  try {
    const { leadId, analysis: existingAnalysis } = await req.json() as {
      leadId: string;
      analysis?: ReturnType<typeof analyzeLead extends Promise<infer T> ? () => T : never>;
    };

    if (!leadId) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "leadId required", code: "BAD_REQUEST" },
        { status: 400 }
      );
    }

    // 2. Fetch lead from DB
    const lead = await getLeadById(leadId);
    if (!lead) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Lead not found", code: "NOT_FOUND" },
        { status: 404 }
      );
    }

    // 3. Use provided analysis or re-fetch from DB
    const analysis = existingAnalysis ?? lead.analysis;
    if (!analysis) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Lead has no analysis yet", code: "NO_ANALYSIS" },
        { status: 422 }
      );
    }

    // 4. Generate offer content with Claude
    const { serviceDescriptions } = await generateOfferContent(lead, analysis);

    // 5. Build offer data structure
    const offerData = buildOfferData(lead, analysis, serviceDescriptions);

    // 6. Render HTML to PDF
    const html = buildOfferHtml(offerData);
    const pdfBuffer = await renderOfferPdf(html);

    // 7. Upload to Supabase Storage
    const pdfUrl = await uploadPdfToStorage(leadId, pdfBuffer);

    // 8. Persist URL to DB
    await saveLeadPdfUrl(leadId, pdfUrl);

    return NextResponse.json<ApiResponse>({
      success: true,
      data: {
        leadId,
        pdfUrl,
        offerNumber: offerData.offerNumber,
        validUntil: offerData.validUntil,
      },
    });
  } catch (err) {
    console.error("[POST /api/pdf] Error:", err);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "PDF generation failed", code: "INTERNAL_ERROR" },
      { status: 500 }
    );
  }
}
