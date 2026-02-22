// ============================================================
// EMAIL SERVICE (Resend)
// Sends offer emails, follow-ups, and internal notifications.
// ============================================================

import { Resend } from "resend";
import type { Lead, LeadAnalysis } from "@/types/lead";

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM = process.env.EMAIL_FROM ?? "noreply@yourdomain.de";
const REPLY_TO = process.env.EMAIL_REPLY_TO ?? "hello@yourdomain.de";
const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

// ─── Category-specific subject lines ───────────────────────

const SUBJECT_BY_CATEGORY: Record<"A" | "B" | "C", string> = {
  A: "Ihr individuelles KI-Automatisierungsangebot – {company}",
  B: "Unsere Lösungsvorschläge für {company}",
  C: "Erste Schritte zur Automatisierung – {company}",
};

function formatSubject(
  template: string,
  vars: Record<string, string>
): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => vars[key] ?? "");
}

// ─── Offer Email ───────────────────────────────────────────

export async function sendOfferEmail(params: {
  lead: Lead;
  analysis: LeadAnalysis;
  pdfUrl: string;
}): Promise<string | undefined> {
  const { lead, analysis, pdfUrl } = params;

  const subject = formatSubject(
    SUBJECT_BY_CATEGORY[analysis.category],
    { company: lead.company }
  );

  const html = buildOfferEmailHtml({ lead, analysis, pdfUrl });

  const { data, error } = await resend.emails.send({
    from: FROM,
    replyTo: REPLY_TO,
    to: lead.email,
    subject,
    html,
  });

  if (error) {
    throw new Error(`sendOfferEmail failed: ${error.message}`);
  }

  return data?.id;
}

// ─── Follow-up Emails ──────────────────────────────────────

export async function sendFollowUpEmail(params: {
  lead: Lead;
  step: 1 | 2 | 3;
}): Promise<string | undefined> {
  const { lead, step } = params;

  const templates: Record<number, { subject: string; html: string }> = {
    1: {
      subject: `Kurze Rückfrage: Haben Sie unser Angebot erhalten? – ${lead.company}`,
      html: buildFollowUp1Html(lead),
    },
    2: {
      subject: `Letzte Chance: Ihr personalisiertes KI-Angebot – ${lead.company}`,
      html: buildFollowUp2Html(lead),
    },
    3: {
      subject: `Ressourcen zur KI-Automatisierung für ${lead.industry}`,
      html: buildFollowUp3Html(lead),
    },
  };

  const template = templates[step];
  if (!template) throw new Error(`Unknown follow-up step: ${step}`);

  const { data, error } = await resend.emails.send({
    from: FROM,
    replyTo: REPLY_TO,
    to: lead.email,
    subject: template.subject,
    html: template.html,
  });

  if (error) throw new Error(`sendFollowUpEmail step ${step}: ${error.message}`);
  return data?.id;
}

// ─── Internal Notification ─────────────────────────────────

export async function sendInternalNotification(params: {
  lead: Lead;
  analysis: LeadAnalysis;
}): Promise<void> {
  const { lead, analysis } = params;

  const categoryEmoji = { A: "🔥", B: "✅", C: "📋" }[analysis.category];

  await resend.emails.send({
    from: FROM,
    to: REPLY_TO,
    subject: `${categoryEmoji} Neuer ${analysis.category}-Lead: ${lead.firstName} ${lead.lastName} (${lead.company})`,
    html: `
      <h2>Neuer Lead eingegangen</h2>
      <table>
        <tr><td><strong>Name:</strong></td><td>${lead.firstName} ${lead.lastName}</td></tr>
        <tr><td><strong>Unternehmen:</strong></td><td>${lead.company}</td></tr>
        <tr><td><strong>E-Mail:</strong></td><td>${lead.email}</td></tr>
        <tr><td><strong>Kategorie:</strong></td><td>${analysis.category} (Score: ${analysis.score}/100)</td></tr>
        <tr><td><strong>Dringlichkeit:</strong></td><td>${analysis.urgency}</td></tr>
        <tr><td><strong>Geschätzter Wert:</strong></td><td>${analysis.estimatedProjectValue}</td></tr>
        <tr><td><strong>Nächster Schritt:</strong></td><td>${analysis.followUpStrategy}</td></tr>
      </table>
      <p><a href="${APP_URL}/admin/leads/${lead.id}">Lead im CRM öffnen →</a></p>
    `,
  });
}

// ─── HTML Templates ────────────────────────────────────────

function buildOfferEmailHtml(params: {
  lead: Lead;
  analysis: LeadAnalysis;
  pdfUrl: string;
}): string {
  const { lead, analysis, pdfUrl } = params;

  const greetings: Record<"A" | "B" | "C", string> = {
    A: `Vielen Dank für Ihr Interesse. Wir haben Ihre Anfrage sorgfältig geprüft und ein maßgeschneidertes Angebot für <strong>${lead.company}</strong> entwickelt.`,
    B: `Vielen Dank für Ihre Anfrage. Basierend auf Ihren Angaben haben wir erste Lösungsvorschläge für <strong>${lead.company}</strong> zusammengestellt.`,
    C: `Vielen Dank für Ihre Anfrage. Wir haben einige erste Ideen zusammengestellt, wie KI-Automatisierung <strong>${lead.company}</strong> unterstützen kann.`,
  };

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ihr KI-Automatisierungsangebot</title>
  <style>
    body { font-family: Inter, Arial, sans-serif; color: #1a1a1a; margin: 0; padding: 0; background: #f5f5f5; }
    .container { max-width: 600px; margin: 40px auto; background: #ffffff; border-radius: 8px; overflow: hidden; }
    .header { background: linear-gradient(135deg, #0369a1, #0284c7); padding: 32px; text-align: center; }
    .header h1 { color: #ffffff; margin: 0; font-size: 24px; }
    .body { padding: 32px; }
    .cta { display: inline-block; background: #0284c7; color: #ffffff; text-decoration: none; padding: 14px 28px; border-radius: 6px; font-weight: 600; margin: 24px 0; }
    .services { background: #f0f9ff; border-radius: 6px; padding: 16px; margin: 16px 0; }
    .footer { padding: 24px 32px; background: #f9fafb; text-align: center; color: #6b7280; font-size: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Ihr persönliches KI-Angebot</h1>
    </div>
    <div class="body">
      <p>Sehr geehrte/r ${lead.firstName} ${lead.lastName},</p>
      <p>${greetings[analysis.category]}</p>

      <div class="services">
        <strong>Empfohlene Leistungen:</strong>
        <ul>
          ${analysis.recommendedServices.map((s) => `<li>${s}</li>`).join("")}
        </ul>
        <p><strong>Geschätztes Investitionsvolumen:</strong> ${analysis.estimatedProjectValue}</p>
      </div>

      <p>Das vollständige Angebot mit Details, Zeitplan und Preisen finden Sie im beigefügten PDF.</p>

      <a href="${pdfUrl}" class="cta">Angebot als PDF öffnen →</a>

      <p>Bei Fragen stehen wir Ihnen gerne zur Verfügung. Wir freuen uns auf ein persönliches Gespräch.</p>

      <p>Mit freundlichen Grüßen,<br>
      <strong>Ihr AI Automation Agency Team</strong></p>
    </div>
    <div class="footer">
      <p>AI Automation Agency · Deutschland</p>
      <p>Sie erhalten diese E-Mail, weil Sie unser Kontaktformular ausgefüllt haben.</p>
    </div>
  </div>
</body>
</html>`;
}

function buildFollowUp1Html(lead: Lead): string {
  return `<!DOCTYPE html>
<html lang="de"><body style="font-family: Arial, sans-serif; max-width: 600px; margin: 40px auto; padding: 20px;">
  <p>Sehr geehrte/r ${lead.firstName} ${lead.lastName},</p>
  <p>wir wollten kurz nachfragen, ob Sie unser Angebot erhalten haben und ob es Fragen gibt, die wir beantworten können.</p>
  <p>Falls Sie gerne einen kurzen Kennenlern-Call vereinbaren möchten, antworten Sie einfach auf diese E-Mail.</p>
  <p>Mit freundlichen Grüßen,<br>AI Automation Agency Team</p>
</body></html>`;
}

function buildFollowUp2Html(lead: Lead): string {
  return `<!DOCTYPE html>
<html lang="de"><body style="font-family: Arial, sans-serif; max-width: 600px; margin: 40px auto; padding: 20px;">
  <p>Sehr geehrte/r ${lead.firstName} ${lead.lastName},</p>
  <p>unser Angebot ist noch für kurze Zeit gültig. Ich würde mich freuen, gemeinsam mit Ihnen zu besprechen, welche konkreten Ergebnisse wir für <strong>${lead.company}</strong> erzielen können.</p>
  <p>Können wir in dieser Woche 20 Minuten sprechen?</p>
  <p>Mit freundlichen Grüßen,<br>AI Automation Agency Team</p>
</body></html>`;
}

function buildFollowUp3Html(lead: Lead): string {
  return `<!DOCTYPE html>
<html lang="de"><body style="font-family: Arial, sans-serif; max-width: 600px; margin: 40px auto; padding: 20px;">
  <p>Sehr geehrte/r ${lead.firstName} ${lead.lastName},</p>
  <p>auch wenn der Zeitpunkt gerade nicht passt – wir haben einige Ressourcen zusammengestellt, die Ihnen helfen können, KI-Automatisierung in <strong>${lead.industry}</strong> besser zu verstehen:</p>
  <ul>
    <li>Kostenloser Leitfaden: KI-Automatisierung für KMU</li>
    <li>Fallstudien aus Ihrer Branche</li>
    <li>ROI-Rechner für Automatisierungsprojekte</li>
  </ul>
  <p>Melden Sie sich gerne, wenn das Timing passt.</p>
  <p>Mit freundlichen Grüßen,<br>AI Automation Agency Team</p>
</body></html>`;
}
