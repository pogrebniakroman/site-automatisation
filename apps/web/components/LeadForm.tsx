"use client";

// ============================================================
// LEAD CAPTURE FORM
// Multi-step form with validation, progress indicator,
// honeypot spam protection, and UTM tracking.
// ============================================================

import { useState, useEffect } from "react";
import type { LeadFormInput, ApiResponse } from "@/types/lead";

type FormStep = 1 | 2 | 3;

interface FormState extends Partial<LeadFormInput> {
  website_url?: string; // Honeypot
}

const INDUSTRIES = [
  "E-Commerce / Einzelhandel",
  "Handwerk / Bau",
  "Gastronomie / Hotellerie",
  "Gesundheit / Pflege",
  "Beratung / Dienstleistungen",
  "IT / Software",
  "Finanzen / Versicherungen",
  "Immobilien",
  "Marketing / Werbung",
  "Logistik / Transport",
  "Bildung / Coaching",
  "Sonstige",
];

const COMPANY_SIZES: LeadFormInput["companySize"][] = [
  "1-10",
  "11-50",
  "51-200",
  "201-500",
  "500+",
];

const BUDGETS = [
  "Noch unklar",
  "Unter €3.000",
  "€3.000 – €10.000",
  "€10.000 – €25.000",
  "Über €25.000",
];

const TIMELINES = [
  "So schnell wie möglich",
  "Innerhalb von 1 Monat",
  "1–3 Monate",
  "3–6 Monate",
  "Kein festes Datum",
];

export default function LeadForm() {
  const [step, setStep] = useState<FormStep>(1);
  const [form, setForm] = useState<FormState>({});
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // UTM tracking
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setForm((f) => ({
      ...f,
      utmSource: params.get("utm_source") ?? undefined,
      utmMedium: params.get("utm_medium") ?? undefined,
      utmCampaign: params.get("utm_campaign") ?? undefined,
    }));
  }, []);

  function set(field: keyof FormState, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validateStep(s: FormStep): boolean {
    const newErrors: typeof errors = {};
    if (s === 1) {
      if (!form.firstName?.trim()) newErrors.firstName = "Pflichtfeld";
      if (!form.lastName?.trim()) newErrors.lastName = "Pflichtfeld";
      if (!form.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
        newErrors.email = "Gültige E-Mail-Adresse erforderlich";
      if (!form.company?.trim()) newErrors.company = "Pflichtfeld";
    }
    if (s === 2) {
      if (!form.industry) newErrors.industry = "Pflichtfeld";
      if (!form.companySize) newErrors.companySize = "Pflichtfeld";
    }
    if (s === 3) {
      if (!form.automationGoal?.trim() || form.automationGoal.length < 10)
        newErrors.automationGoal = "Bitte beschreiben Sie Ihr Ziel (min. 10 Zeichen)";
      if (!form.currentPainPoints?.trim() || form.currentPainPoints.length < 10)
        newErrors.currentPainPoints = "Bitte beschreiben Sie Ihre Herausforderungen (min. 10 Zeichen)";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function nextStep() {
    if (validateStep(step)) setStep((s) => Math.min(3, s + 1) as FormStep);
  }

  function prevStep() {
    setStep((s) => Math.max(1, s - 1) as FormStep);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateStep(3)) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data: ApiResponse = await res.json();

      if (!data.success) {
        setSubmitError(data.error);
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError("Verbindungsfehler. Bitte überprüfen Sie Ihre Internetverbindung.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    return <SuccessMessage firstName={form.firstName ?? ""} />;
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Progress bar */}
      <div className="bg-gray-50 px-8 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2 mb-3">
          {([1, 2, 3] as FormStep[]).map((s) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                  s < step
                    ? "bg-green-500 text-white"
                    : s === step
                    ? "bg-brand-600 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {s < step ? "✓" : s}
              </div>
              {s < 3 && (
                <div
                  className={`flex-1 h-1 rounded-full transition-colors ${
                    s < step ? "bg-green-500" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500">
          Schritt {step} von 3 —{" "}
          {step === 1
            ? "Kontaktdaten"
            : step === 2
            ? "Unternehmen"
            : "Ihr Automatisierungsprojekt"}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        {/* Honeypot */}
        <div style={{ display: "none" }} aria-hidden="true">
          <input
            type="text"
            name="website_url"
            tabIndex={-1}
            autoComplete="off"
            value={form.website_url ?? ""}
            onChange={(e) => set("website_url", e.target.value)}
          />
        </div>

        <div className="p-8">
          {/* STEP 1: Contact */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Ihre Kontaktdaten
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Vorname *</label>
                  <input
                    className="form-input"
                    type="text"
                    autoComplete="given-name"
                    value={form.firstName ?? ""}
                    onChange={(e) => set("firstName", e.target.value)}
                    placeholder="Max"
                  />
                  {errors.firstName && <p className="form-error">{errors.firstName}</p>}
                </div>
                <div>
                  <label className="form-label">Nachname *</label>
                  <input
                    className="form-input"
                    type="text"
                    autoComplete="family-name"
                    value={form.lastName ?? ""}
                    onChange={(e) => set("lastName", e.target.value)}
                    placeholder="Mustermann"
                  />
                  {errors.lastName && <p className="form-error">{errors.lastName}</p>}
                </div>
              </div>
              <div>
                <label className="form-label">E-Mail-Adresse *</label>
                <input
                  className="form-input"
                  type="email"
                  autoComplete="email"
                  value={form.email ?? ""}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder="max@muster.de"
                />
                {errors.email && <p className="form-error">{errors.email}</p>}
              </div>
              <div>
                <label className="form-label">Telefon (optional)</label>
                <input
                  className="form-input"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone ?? ""}
                  onChange={(e) => set("phone", e.target.value)}
                  placeholder="+49 30 123456"
                />
              </div>
              <div>
                <label className="form-label">Unternehmen *</label>
                <input
                  className="form-input"
                  type="text"
                  autoComplete="organization"
                  value={form.company ?? ""}
                  onChange={(e) => set("company", e.target.value)}
                  placeholder="Musterfirma GmbH"
                />
                {errors.company && <p className="form-error">{errors.company}</p>}
              </div>
              <div>
                <label className="form-label">Website (optional)</label>
                <input
                  className="form-input"
                  type="url"
                  autoComplete="url"
                  value={form.website ?? ""}
                  onChange={(e) => set("website", e.target.value)}
                  placeholder="https://www.muster.de"
                />
              </div>
            </div>
          )}

          {/* STEP 2: Company */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Ihr Unternehmen
              </h3>
              <div>
                <label className="form-label">Branche *</label>
                <select
                  className="form-input"
                  value={form.industry ?? ""}
                  onChange={(e) => set("industry", e.target.value)}
                >
                  <option value="">Branche wählen...</option>
                  {INDUSTRIES.map((ind) => (
                    <option key={ind} value={ind}>{ind}</option>
                  ))}
                </select>
                {errors.industry && <p className="form-error">{errors.industry}</p>}
              </div>
              <div>
                <label className="form-label">Unternehmensgröße *</label>
                <div className="grid grid-cols-5 gap-2">
                  {COMPANY_SIZES.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => set("companySize", size)}
                      className={`py-2 px-3 rounded-lg border text-sm font-medium transition-colors ${
                        form.companySize === size
                          ? "bg-brand-600 border-brand-600 text-white"
                          : "border-gray-300 text-gray-700 hover:border-brand-400"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                {errors.companySize && <p className="form-error">{errors.companySize}</p>}
              </div>
              <div>
                <label className="form-label">Jahresumsatz (optional)</label>
                <select
                  className="form-input"
                  value={form.annualRevenue ?? ""}
                  onChange={(e) => set("annualRevenue", e.target.value)}
                >
                  <option value="">Keine Angabe</option>
                  <option>Unter €100.000</option>
                  <option>€100.000 – €500.000</option>
                  <option>€500.000 – €2 Mio.</option>
                  <option>€2 Mio. – €10 Mio.</option>
                  <option>Über €10 Mio.</option>
                </select>
              </div>
              <div>
                <label className="form-label">Budget für dieses Projekt (optional)</label>
                <div className="grid grid-cols-1 gap-2">
                  {BUDGETS.map((b) => (
                    <label key={b} className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border border-gray-200 hover:border-brand-400 transition-colors">
                      <input
                        type="radio"
                        name="budget"
                        value={b}
                        checked={form.budget === b}
                        onChange={(e) => set("budget", e.target.value)}
                        className="accent-brand-600"
                      />
                      <span className="text-sm text-gray-700">{b}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Project */}
          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Ihr Automatisierungsprojekt
              </h3>
              <div>
                <label className="form-label">
                  Was möchten Sie automatisieren? *
                </label>
                <textarea
                  className="form-input resize-none"
                  rows={4}
                  value={form.automationGoal ?? ""}
                  onChange={(e) => set("automationGoal", e.target.value)}
                  placeholder="z.B. Ich möchte unsere Rechnungsverarbeitung automatisieren und die Dateneingabe in unser ERP-System..."
                />
                <p className="text-xs text-gray-400 mt-1">
                  {(form.automationGoal ?? "").length}/2000 Zeichen
                </p>
                {errors.automationGoal && <p className="form-error">{errors.automationGoal}</p>}
              </div>
              <div>
                <label className="form-label">
                  Welche Herausforderungen haben Sie aktuell? *
                </label>
                <textarea
                  className="form-input resize-none"
                  rows={4}
                  value={form.currentPainPoints ?? ""}
                  onChange={(e) => set("currentPainPoints", e.target.value)}
                  placeholder="z.B. Wir verbringen täglich 3 Stunden mit manueller Dateneingabe, machen dabei Fehler und haben keine Zeit für wichtigere Aufgaben..."
                />
                {errors.currentPainPoints && <p className="form-error">{errors.currentPainPoints}</p>}
              </div>
              <div>
                <label className="form-label">Wann möchten Sie starten?</label>
                <select
                  className="form-input"
                  value={form.timeline ?? ""}
                  onChange={(e) => set("timeline", e.target.value)}
                >
                  <option value="">Keine Angabe</option>
                  {TIMELINES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="bg-blue-50 rounded-lg p-4 text-sm text-blue-800">
                <strong>Was passiert nach dem Absenden?</strong><br />
                Unser KI-System analysiert Ihre Anfrage und erstellt innerhalb weniger
                Minuten ein personalisiertes Angebot, das wir Ihnen per E-Mail zusenden.
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="px-8 pb-8 flex gap-3 justify-between">
          {step > 1 && (
            <button type="button" onClick={prevStep} className="btn-secondary">
              ← Zurück
            </button>
          )}
          <div className="flex-1" />
          {step < 3 ? (
            <button type="button" onClick={nextStep} className="btn-primary">
              Weiter →
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary gap-2"
            >
              {isSubmitting ? (
                <>
                  <span className="animate-spin">⏳</span>
                  Wird gesendet...
                </>
              ) : (
                "Kostenloses Angebot anfordern →"
              )}
            </button>
          )}
        </div>

        {submitError && (
          <div className="px-8 pb-6">
            <p className="text-sm text-red-600 bg-red-50 rounded-lg p-3">
              {submitError}
            </p>
          </div>
        )}
      </form>
    </div>
  );
}

function SuccessMessage({ firstName }: { firstName: string }) {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-10 text-center">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <span className="text-4xl">✅</span>
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-3">
        Vielen Dank, {firstName}!
      </h3>
      <p className="text-gray-600 mb-6 max-w-sm mx-auto">
        Wir haben Ihre Anfrage erhalten. Unser KI-System analysiert Ihre
        Anforderungen und Sie erhalten in wenigen Minuten ein personalisiertes
        Angebot per E-Mail.
      </p>
      <div className="bg-brand-50 rounded-xl p-6 text-left max-w-sm mx-auto">
        <h4 className="font-semibold text-brand-800 mb-3">Was als nächstes passiert:</h4>
        <ol className="space-y-2 text-sm text-brand-700">
          <li>1. KI-Analyse Ihrer Anfrage (2–5 Min.)</li>
          <li>2. Personalisiertes Angebot per E-Mail</li>
          <li>3. Kostenloses Erstgespräch (30 Min.)</li>
        </ol>
      </div>
    </div>
  );
}
