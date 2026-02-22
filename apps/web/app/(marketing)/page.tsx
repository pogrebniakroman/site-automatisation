import type { Metadata } from "next";
import Link from "next/link";
import {
  STATS,
  SERVICES,
  INDUSTRIES,
  TESTIMONIALS,
  PROCESS_STEPS,
  FAQS,
  TRUST_ITEMS,
  CASE_STUDIES,
} from "@/lib/data/site-data";

export const metadata: Metadata = {
  title: "KI-Automatisierung für Handwerker & Dienstleister",
  description:
    "Maßgeschneiderte KI-Automatisierungslösungen für kleine und mittelständische Unternehmen in Deutschland. Sparen Sie 20+ Stunden pro Woche.",
};

// ─── Sub-components ─────────────────────────────────────────

function StarIcon() {
  return (
    <svg className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function CheckIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}

function ArrowRight({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}

// ─── Page Component ─────────────────────────────────────────

export default function HomePage() {
  const featuredCases = CASE_STUDIES.slice(0, 2);

  return (
    <>
      {/* ═══════════════════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-hero-gradient min-h-[92vh] flex items-center">
        {/* Background glow */}
        <div className="absolute inset-0 bg-blue-glow pointer-events-none" />
        {/* Grid dots */}
        <div className="absolute inset-0 grid-dots opacity-30 pointer-events-none" />

        <div className="container relative z-10 py-24 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 border border-brand-500/30 bg-brand-500/10 text-brand-300 rounded-full px-4 py-1.5 text-sm font-medium mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500" />
              </span>
              KI-Automatisierung für den deutschen Mittelstand
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Sparen Sie{" "}
              <span className="gradient-text">20+ Stunden</span>{" "}
              pro Woche durch<br />
              <span className="gradient-text">KI-Automatisierung</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              Wir automatisieren die repetitiven Prozesse in Ihrem Betrieb — von der
              Angebotserstellung bis zur Rechnungsstellung. Maßgeschneidert für Handwerker,
              Dienstleister und Immobilienunternehmen.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/kontakt" className="btn-primary text-base px-7 py-3.5">
                Kostenlos beraten lassen
                <ArrowRight />
              </Link>
              <Link href="/case-studies" className="btn-secondary text-base px-7 py-3.5">
                Erfolgsgeschichten ansehen
              </Link>
            </div>

            {/* Trust signals */}
            <p className="text-slate-400 text-sm mb-6">
              Keine Verpflichtung · DSGVO-konform · Made in Deutschland
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm"
                >
                  <div className="text-2xl sm:text-3xl font-bold text-white">{s.value}</div>
                  <div className="text-xs text-slate-400 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
      </section>

      {/* ═══════════════════════════════════════════════════════
          TRUST BAR
      ═══════════════════════════════════════════════════════ */}
      <section className="bg-slate-950 border-b border-slate-800/50 py-6">
        <div className="container">
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            <span className="text-slate-500 text-sm">Technologie-Stack:</span>
            {TRUST_ITEMS.map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-0.5">
                <span className="text-sm font-semibold text-slate-300">{item.label}</span>
                <span className="text-xs text-slate-500">{item.description}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          INDUSTRIES (Für wen)
      ═══════════════════════════════════════════════════════ */}
      <section className="section bg-slate-950">
        <div className="container">
          <div className="text-center mb-14">
            <span className="section-label">Zielgruppen</span>
            <h2 className="section-title">Für welche Branchen wir arbeiten</h2>
            <p className="section-subtitle">
              Wir kennen die spezifischen Herausforderungen Ihrer Branche und haben
              bereits passende Lösungen entwickelt.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {INDUSTRIES.map((industry) => (
              <div
                key={industry.id}
                className="card-hover rounded-2xl p-6 group"
              >
                <div className="text-4xl mb-4">{industry.emoji}</div>
                <h3 className="text-xl font-bold text-white mb-1">{industry.title}</h3>
                <p className="text-sm text-slate-400 mb-5">{industry.description}</p>

                {/* Pain points */}
                <div className="mb-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Ihre Herausforderungen
                  </p>
                  <ul className="space-y-1.5">
                    {industry.painPoints.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm text-slate-400">
                        <span className="text-red-400 mt-0.5 shrink-0">✗</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Solutions */}
                <div className="mb-5">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Unsere Lösung
                  </p>
                  <ul className="space-y-1.5">
                    {industry.solutions.map((s) => (
                      <li key={s} className="flex items-start gap-2 text-sm text-slate-300">
                        <CheckIcon className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Result */}
                <div className="flex items-center justify-between border-t border-slate-700/50 pt-4">
                  <span className="text-emerald-400 text-sm font-semibold">
                    ⌀ {industry.results}
                  </span>
                  <Link
                    href={`/case-studies/${industry.caseStudySlug}`}
                    className="text-brand-400 hover:text-brand-300 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all"
                  >
                    Case Study
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SERVICES OVERVIEW
      ═══════════════════════════════════════════════════════ */}
      <section className="section bg-slate-900/50">
        <div className="container">
          <div className="text-center mb-14">
            <span className="section-label">Leistungen</span>
            <h2 className="section-title">Was wir automatisieren</h2>
            <p className="section-subtitle">
              Von einfachen Datentransfers bis zu komplexen KI-gestützten Workflows —
              wir entwickeln die passende Lösung für Ihren Betrieb.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((service, i) => (
              <div
                key={service.id}
                className="card group hover:border-brand-500/40 transition-colors"
                style={{ animationDelay: `${i * 75}ms` }}
              >
                <div className="text-3xl mb-3">{service.icon}</div>
                <h3 className="text-base font-bold text-slate-100 mb-2 group-hover:text-brand-300 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">
                  {service.shortDesc}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {service.tools.map((tool) => (
                    <span key={tool} className="badge-blue text-xs">
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-700/50 pt-3">
                  <span>⏱ {service.timeline}</span>
                  <span>ROI in {service.roiEstimate}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/leistungen" className="btn-secondary">
              Alle Leistungen ansehen
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          HOW IT WORKS (Process)
      ═══════════════════════════════════════════════════════ */}
      <section className="section bg-slate-950">
        <div className="container">
          <div className="text-center mb-14">
            <span className="section-label">Ablauf</span>
            <h2 className="section-title">So läuft Ihr Projekt ab</h2>
            <p className="section-subtitle">
              Von der ersten Anfrage bis zur laufenden Automatisierung — transparent,
              schnell und ohne Überraschungen.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Connector line (desktop) */}
            <div className="hidden lg:block absolute top-10 left-[calc(12.5%+1rem)] right-[calc(12.5%+1rem)] h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />

            {PROCESS_STEPS.map((step, i) => (
              <div key={step.step} className="relative text-center">
                {/* Step number */}
                <div className="w-20 h-20 rounded-2xl bg-brand-600/20 border border-brand-500/30 flex flex-col items-center justify-center mx-auto mb-5 relative z-10">
                  <span className="text-2xl">{step.icon}</span>
                  <span className="text-xs font-bold text-brand-400 mt-0.5">{step.step}</span>
                </div>
                <h3 className="font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/kontakt" className="btn-primary">
              Erstgespräch vereinbaren
              <ArrowRight />
            </Link>
            <p className="text-slate-500 text-sm mt-3">Kostenlos · Unverbindlich · 30 Minuten</p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          CASE STUDIES (Preview)
      ═══════════════════════════════════════════════════════ */}
      <section className="section bg-slate-900/50">
        <div className="container">
          <div className="text-center mb-14">
            <span className="section-label">Erfolgsgeschichten</span>
            <h2 className="section-title">Echte Ergebnisse, echte Kunden</h2>
            <p className="section-subtitle">
              Sehen Sie, wie Unternehmen wie Ihres durch Automatisierung gewachsen sind.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {featuredCases.map((cs) => (
              <Link
                key={cs.slug}
                href={`/case-studies/${cs.slug}`}
                className="card group hover:border-brand-500/40 transition-all hover:-translate-y-1"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{cs.iconEmoji}</span>
                  <div>
                    <span className="badge-blue text-xs mb-1 block w-fit">{cs.industry}</span>
                    <p className="text-xs text-slate-400">{cs.client} · {cs.location}</p>
                  </div>
                </div>

                <h3 className="text-base font-bold text-slate-100 mb-3 group-hover:text-brand-300 transition-colors">
                  {cs.title}
                </h3>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  {cs.results.slice(0, 2).map((r) => (
                    <div key={r.label} className="bg-slate-800/50 rounded-xl p-3 text-center">
                      <div className="text-xl font-bold text-white">{r.value}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{r.label}</div>
                    </div>
                  ))}
                </div>

                <p className="text-sm text-slate-400 italic leading-relaxed line-clamp-2">
                  „{cs.testimonial.text}"
                </p>
                <p className="text-xs text-slate-500 mt-2">— {cs.testimonial.author}</p>

                <div className="flex items-center gap-1 text-brand-400 text-sm font-medium mt-4 group-hover:gap-2 transition-all">
                  Case Study lesen <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link href="/case-studies" className="btn-secondary">
              Alle Erfolgsgeschichten
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════════════════════════ */}
      <section className="section bg-slate-950">
        <div className="container">
          <div className="text-center mb-14">
            <span className="section-label">Kundenstimmen</span>
            <h2 className="section-title">Das sagen unsere Kunden</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.author} className="card flex flex-col">
                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>

                <p className="text-slate-300 leading-relaxed flex-1 mb-5">
                  „{t.text}"
                </p>

                <div className="flex items-center gap-3 border-t border-slate-700/50 pt-4">
                  {/* Avatar placeholder */}
                  <div className="w-10 h-10 rounded-full bg-brand-600/20 border border-brand-500/30 flex items-center justify-center text-sm font-bold text-brand-300">
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.author}</p>
                    <p className="text-xs text-slate-400">{t.role}, {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          FAQ
      ═══════════════════════════════════════════════════════ */}
      <section className="section bg-slate-900/50">
        <div className="container max-w-3xl">
          <div className="text-center mb-14">
            <span className="section-label">FAQ</span>
            <h2 className="section-title">Häufige Fragen</h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <details
                key={i}
                className="card group cursor-pointer"
              >
                <summary className="flex items-center justify-between font-semibold text-slate-100 cursor-pointer list-none select-none">
                  {faq.question}
                  <span className="ml-4 shrink-0 text-brand-400 group-open:rotate-45 transition-transform duration-200 text-xl leading-none">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed pt-3 border-t border-slate-700/50">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          FINAL CTA
      ═══════════════════════════════════════════════════════ */}
      <section className="section relative overflow-hidden bg-hero-gradient">
        <div className="absolute inset-0 bg-blue-glow pointer-events-none" />
        <div className="container relative z-10 text-center max-w-2xl">
          <span className="section-label">Jetzt starten</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Bereit, Stunden pro Woche zu sparen?
          </h2>
          <p className="text-slate-300 text-lg mb-8">
            Buchen Sie ein kostenloses 30-Minuten-Gespräch und erfahren Sie, welche
            Prozesse in Ihrem Betrieb automatisiert werden können.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/kontakt" className="btn-primary text-base px-7 py-3.5">
              Kostenlos beraten lassen
              <ArrowRight />
            </Link>
            <Link href="/leistungen" className="btn-ghost text-base px-7 py-3.5">
              Leistungen ansehen
            </Link>
          </div>
          <p className="text-slate-500 text-sm mt-5">
            Kein Risiko · Keine Verpflichtung · Sofort Termin buchen
          </p>
        </div>
      </section>
    </>
  );
}
