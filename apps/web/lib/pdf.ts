// ============================================================
// PDF GENERATION SERVICE
// Uses Puppeteer to render an HTML template to PDF.
// Server-side only — never import on the client.
// ============================================================

import type { Lead, LeadAnalysis, OfferData, ServiceItem } from "@/types/lead";

// ─── Build Offer Data ──────────────────────────────────────

export function buildOfferData(
  lead: Lead,
  analysis: LeadAnalysis,
  serviceDescriptions: string[]
): OfferData {
  const services: ServiceItem[] = analysis.recommendedServices.map(
    (name, i) => ({
      name,
      description: serviceDescriptions[i] ?? "Individuell abgestimmt auf Ihre Anforderungen.",
      price: "Auf Anfrage",
      timeline: i === 0 ? "Woche 1–4" : i === 1 ? "Woche 4–8" : "Woche 8–12",
    })
  );

  const validUntil = new Date();
  validUntil.setDate(validUntil.getDate() + 14);

  const offerNumber = `ANG-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

  return {
    lead,
    analysis,
    services,
    totalEstimate: analysis.estimatedProjectValue,
    validUntil: validUntil.toLocaleDateString("de-DE"),
    offerNumber,
  };
}

// ─── HTML Template ─────────────────────────────────────────

export function buildOfferHtml(offer: OfferData): string {
  const { lead, analysis, services, totalEstimate, validUntil, offerNumber } = offer;

  const categoryColors: Record<"A" | "B" | "C", string> = {
    A: "#0284c7",
    B: "#16a34a",
    C: "#9333ea",
  };
  const accentColor = categoryColors[analysis.category];

  const servicesHtml = services
    .map(
      (s, i) => `
    <tr style="border-bottom: 1px solid #e5e7eb;">
      <td style="padding: 16px 8px; width: 40px; color: ${accentColor}; font-weight: bold;">${i + 1}.</td>
      <td style="padding: 16px 8px;">
        <strong style="font-size: 15px;">${s.name}</strong><br>
        <span style="color: #6b7280; font-size: 13px;">${s.description}</span>
      </td>
      <td style="padding: 16px 8px; text-align: right; white-space: nowrap; color: #374151;">${s.timeline}</td>
      <td style="padding: 16px 8px; text-align: right; white-space: nowrap; font-weight: 600;">${s.price}</td>
    </tr>`
    )
    .join("");

  const strengthsHtml = analysis.strengths
    .map((s) => `<li style="margin-bottom: 4px;">${s}</li>`)
    .join("");

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      color: #1a1a1a;
      font-size: 14px;
      line-height: 1.6;
    }
    .page { max-width: 800px; margin: 0 auto; padding: 48px; }
    .header { border-bottom: 3px solid ${accentColor}; padding-bottom: 24px; margin-bottom: 32px; display: flex; justify-content: space-between; align-items: flex-start; }
    .company-name { font-size: 22px; font-weight: 700; color: ${accentColor}; }
    .offer-meta { text-align: right; color: #6b7280; font-size: 13px; }
    .offer-number { font-size: 18px; font-weight: 600; color: #1a1a1a; }
    .section { margin-bottom: 32px; }
    .section-title { font-size: 16px; font-weight: 600; color: ${accentColor}; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 12px; padding-bottom: 4px; border-bottom: 1px solid #e5e7eb; }
    .recipient-block { background: #f9fafb; border-left: 4px solid ${accentColor}; padding: 16px 20px; border-radius: 0 6px 6px 0; }
    table { width: 100%; border-collapse: collapse; }
    .total-row { background: #f0f9ff; font-weight: 700; font-size: 15px; }
    .badge { display: inline-block; background: ${accentColor}; color: white; padding: 2px 10px; border-radius: 12px; font-size: 12px; font-weight: 600; }
    .footer { margin-top: 48px; padding-top: 16px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #9ca3af; text-align: center; }
    .validity { background: #fef3c7; border: 1px solid #f59e0b; border-radius: 6px; padding: 12px 16px; margin-top: 16px; font-size: 13px; }
  </style>
</head>
<body>
<div class="page">

  <!-- Header -->
  <div class="header">
    <div>
      <div class="company-name">AI Automation Agency</div>
      <div style="color: #6b7280; font-size: 13px; margin-top: 4px;">KI-gestützte Prozessautomatisierung</div>
    </div>
    <div class="offer-meta">
      <div class="offer-number">${offerNumber}</div>
      <div>Angebotsdatum: ${new Date().toLocaleDateString("de-DE")}</div>
      <div>Kategorie: <span class="badge">${analysis.category}-Lead</span></div>
    </div>
  </div>

  <!-- Recipient -->
  <div class="section">
    <div class="section-title">Angebot für</div>
    <div class="recipient-block">
      <strong>${lead.firstName} ${lead.lastName}</strong><br>
      ${lead.company}<br>
      ${lead.industry} · ${lead.companySize} Mitarbeiter<br>
      ${lead.email}${lead.phone ? ` · ${lead.phone}` : ""}
    </div>
  </div>

  <!-- Executive Summary -->
  <div class="section">
    <div class="section-title">Zusammenfassung</div>
    <p style="color: #374151;">
      Basierend auf Ihrer Anfrage empfehlen wir folgende KI-Automatisierungslösungen,
      die speziell auf die Bedürfnisse von <strong>${lead.company}</strong>
      in der Branche <strong>${lead.industry}</strong> abgestimmt sind.
    </p>
    <p style="margin-top: 12px; color: #374151;">
      <strong>Ihr Ziel:</strong> ${lead.automationGoal}
    </p>
  </div>

  <!-- Services -->
  <div class="section">
    <div class="section-title">Empfohlene Leistungen</div>
    <table>
      <thead>
        <tr style="background: #f9fafb; border-bottom: 2px solid #e5e7eb;">
          <th style="padding: 10px 8px; text-align: left;" colspan="2">Leistung</th>
          <th style="padding: 10px 8px; text-align: right;">Zeitplan</th>
          <th style="padding: 10px 8px; text-align: right;">Preis</th>
        </tr>
      </thead>
      <tbody>
        ${servicesHtml}
        <tr class="total-row">
          <td colspan="3" style="padding: 16px 8px; text-align: right;">Gesamtvolumen (geschätzt)</td>
          <td style="padding: 16px 8px; text-align: right; color: ${accentColor};">${totalEstimate}</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Strengths -->
  <div class="section">
    <div class="section-title">Warum dieses Projekt Sinn ergibt</div>
    <ul style="padding-left: 20px; color: #374151;">
      ${strengthsHtml}
    </ul>
  </div>

  <!-- Next Steps -->
  <div class="section">
    <div class="section-title">Nächste Schritte</div>
    <ol style="padding-left: 20px; color: #374151;">
      <li style="margin-bottom: 8px;">Angebot prüfen und Rückfragen klären</li>
      <li style="margin-bottom: 8px;">Kostenloses Strategiegespräch (30 Min.) vereinbaren</li>
      <li style="margin-bottom: 8px;">Projektstart und Kick-off planen</li>
    </ol>
  </div>

  <!-- Validity -->
  <div class="validity">
    ⏰ <strong>Angebot gültig bis: ${validUntil}</strong> — Sichern Sie sich jetzt Ihren Starttermin.
  </div>

  <!-- Footer -->
  <div class="footer">
    <p>AI Automation Agency · Dieses Angebot ist vertraulich und ausschließlich für den genannten Empfänger bestimmt.</p>
    <p>Bei Fragen: ${process.env.EMAIL_REPLY_TO ?? "hello@yourdomain.de"}</p>
  </div>

</div>
</body>
</html>`;
}

// ─── PDF Render ─────────────────────────────────────────────

export async function renderOfferPdf(html: string): Promise<Buffer> {
  // Dynamic import to avoid loading Puppeteer in client bundles
  const puppeteer = await import("puppeteer");

  const browser = await puppeteer.default.launch({
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
    ],
    executablePath: process.env.PUPPETEER_EXECUTABLE_PATH,
  });

  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0" });

    const pdf = await page.pdf({
      format: "A4",
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
      printBackground: true,
    });

    return Buffer.from(pdf);
  } finally {
    await browser.close();
  }
}

// ─── Storage Helper ─────────────────────────────────────────
// Upload PDF to Supabase Storage and return a signed URL.

export async function uploadPdfToStorage(
  leadId: string,
  pdfBuffer: Buffer
): Promise<string> {
  const { getAdminClient } = await import("@/lib/supabase");
  const db = getAdminClient();

  const fileName = `offers/${leadId}.pdf`;

  const { error } = await db.storage
    .from("offers")
    .upload(fileName, pdfBuffer, {
      contentType: "application/pdf",
      upsert: true,
    });

  if (error) throw new Error(`uploadPdf: ${error.message}`);

  // Return a signed URL valid for 7 days
  const { data: signedUrl } = await db.storage
    .from("offers")
    .createSignedUrl(fileName, 60 * 60 * 24 * 7);

  if (!signedUrl?.signedUrl) throw new Error("Failed to create signed URL");

  return signedUrl.signedUrl;
}
