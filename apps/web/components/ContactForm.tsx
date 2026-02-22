"use client";

import { useState } from "react";

type FormData = {
  name: string;
  company: string;
  email: string;
  phone: string;
  industry: string;
  message: string;
};

const INDUSTRIES = [
  "Handwerk & Bau",
  "Immobilienverwaltung",
  "Beratung & Dienstleistungen",
  "Gastronomie & Hotellerie",
  "Handel & E-Commerce",
  "Sonstige",
];

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    company: "",
    email: "",
    phone: "",
    industry: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  function set(field: keyof FormData, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validate(): boolean {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = "Pflichtfeld";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Gültige E-Mail erforderlich";
    if (!form.industry) e.industry = "Bitte wählen";
    if (!form.message.trim() || form.message.length < 10)
      e.message = "Bitte beschreiben Sie Ihr Anliegen (min. 10 Zeichen)";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    try {
      // Route through the lead API with a simplified mapping
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: form.name.split(" ")[0] ?? form.name,
          lastName: form.name.split(" ").slice(1).join(" ") || "-",
          email: form.email,
          phone: form.phone || undefined,
          company: form.company || "Nicht angegeben",
          industry: form.industry,
          companySize: "1-10",
          automationGoal: form.message,
          currentPainPoints: form.message,
        }),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", company: "", email: "", phone: "", industry: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="card text-center py-12 animate-fade-in">
        <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/40 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
          Nachricht gesendet!
        </h3>
        <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-sm mx-auto">
          Wir melden uns in der Regel innerhalb von 1 Werktag bei Ihnen.
        </p>
        <button onClick={() => setStatus("idle")} className="btn-secondary text-sm">
          Neue Nachricht
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">Name *</label>
          <input
            className="form-input"
            type="text"
            placeholder="Max Mustermann"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            autoComplete="name"
          />
          {errors.name && <p className="form-error">{errors.name}</p>}
        </div>
        <div>
          <label className="form-label">Unternehmen</label>
          <input
            className="form-input"
            type="text"
            placeholder="Musterfirma GmbH"
            value={form.company}
            onChange={(e) => set("company", e.target.value)}
            autoComplete="organization"
          />
        </div>
      </div>

      <div>
        <label className="form-label">E-Mail *</label>
        <input
          className="form-input"
          type="email"
          placeholder="max@muster.de"
          value={form.email}
          onChange={(e) => set("email", e.target.value)}
          autoComplete="email"
        />
        {errors.email && <p className="form-error">{errors.email}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">Telefon</label>
          <input
            className="form-input"
            type="tel"
            placeholder="+49 30 1234567"
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            autoComplete="tel"
          />
        </div>
        <div>
          <label className="form-label">Branche *</label>
          <select
            className="form-select"
            value={form.industry}
            onChange={(e) => set("industry", e.target.value)}
          >
            <option value="">Bitte wählen...</option>
            {INDUSTRIES.map((i) => (
              <option key={i} value={i}>{i}</option>
            ))}
          </select>
          {errors.industry && <p className="form-error">{errors.industry}</p>}
        </div>
      </div>

      <div>
        <label className="form-label">Ihre Anfrage *</label>
        <textarea
          className="form-input resize-none"
          rows={4}
          placeholder="Beschreiben Sie kurz, was Sie automatisieren möchten oder welche Herausforderungen Sie haben..."
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
        />
        {errors.message && <p className="form-error">{errors.message}</p>}
      </div>

      {status === "error" && (
        <p className="text-sm text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-950/20 rounded-xl px-4 py-3">
          Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt eine E-Mail.
        </p>
      )}

      <button type="submit" disabled={status === "loading"} className="btn-primary w-full justify-center">
        {status === "loading" ? (
          <>
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Wird gesendet...
          </>
        ) : (
          <>
            Nachricht senden
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </>
        )}
      </button>

      <p className="text-xs text-slate-500 dark:text-slate-500 text-center">
        Mit dem Absenden stimmen Sie unserer{" "}
        <a href="/datenschutz" className="underline hover:text-brand-600">Datenschutzerklärung</a>{" "}
        zu. Keine Weitergabe an Dritte.
      </p>
    </form>
  );
}
