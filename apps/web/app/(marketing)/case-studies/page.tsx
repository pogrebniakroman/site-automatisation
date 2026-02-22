import type { Metadata } from "next";
import Link from "next/link";
import { CASE_STUDIES, STATS } from "@/lib/data/site-data";

export const metadata: Metadata = {
  title: "Erfolgsgeschichten — Echte Ergebnisse mit KI-Automatisierung",
  description:
    "Wie Handwerker, Dienstleister und Immobilienunternehmen mit AutomatePro 15+ Stunden pro Woche sparen und ihre Prozesse automatisieren.",
};

function ArrowRight({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}

const INDUSTRY_COLORS: Record<string, string> = {
  Handwerk: "badge-blue",
  Dienstleister: "badge-green",
  Immobilien: "badge-purple",
};

export default function CaseStudiesPage() {
  return (
    <>
      {/* ── Header ── */}
      <section className="relative overflow-hidden bg-hero-gradient py-24 lg:py-32">
        <div className="absolute inset-0 bg-blue-glow pointer-events-none" />
        <div className="absolute inset-0 grid-dots opacity-20 pointer-events-none" />
        <div className="container relative z-10 text-center max-w-3xl">
          <span className="section-label">Erfolgsgeschichten</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6">
            Echte Ergebnisse,{" "}
            <span className="gradient-text">echte Kunden</span>
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed">
            Sehen Sie, wie Unternehmen wie Ihres durch KI-Automatisierung Zeit sparen,
            Fehler eliminieren und profitabler werden.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-slate-950 py-10 border-b border-slate-800/50">
        <div className="container">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-extrabold text-white">{s.value}</div>
                <div className="text-sm text-slate-400 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Case Studies Grid ── */}
      <section className="section bg-slate-950">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8">
            {CASE_STUDIES.map((cs) => (
              <Link
                key={cs.slug}
                href={`/case-studies/${cs.slug}`}
                className="card group hover:border-brand-500/40 transition-all hover:-translate-y-1 flex flex-col"
              >
                {/* Header */}
                <div className="flex items-start gap-4 mb-5">
                  <div className="text-4xl shrink-0">{cs.iconEmoji}</div>
                  <div>
                    <span className={`${INDUSTRY_COLORS[cs.industry] ?? "badge-blue"} text-xs mb-1.5 block w-fit`}>
                      {cs.industry}
                    </span>
                    <h2 className="text-base font-bold text-slate-100 group-hover:text-brand-300 transition-colors leading-snug">
                      {cs.title}
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      {cs.client} · {cs.location}
                    </p>
                  </div>
                </div>

                {/* Results */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
                  {cs.results.map((r) => (
                    <div
                      key={r.label}
                      className="bg-slate-800/60 rounded-xl p-2.5 text-center"
                    >
                      <div className="text-lg font-bold text-white">{r.value}</div>
                      <div className="text-xs text-slate-400 mt-0.5 leading-tight">{r.label}</div>
                    </div>
                  ))}
                </div>

                {/* Challenge summary */}
                <p className="text-sm text-slate-400 leading-relaxed line-clamp-2 mb-4">
                  {cs.challenge}
                </p>

                {/* Services used */}
                <div className="flex flex-wrap gap-1.5 mb-5 flex-1">
                  {cs.services.map((s) => (
                    <span key={s} className="badge-blue text-xs">{s}</span>
                  ))}
                </div>

                {/* Testimonial */}
                <blockquote className="border-l-2 border-brand-500/40 pl-3 italic text-sm text-slate-400 line-clamp-2 mb-4">
                  „{cs.testimonial.text}"
                </blockquote>
                <p className="text-xs text-slate-500 mb-5">
                  — {cs.testimonial.author}, {cs.testimonial.role}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-slate-700/50 pt-4">
                  <span className="text-xs text-slate-500">⏱ {cs.duration}</span>
                  <span className="text-brand-400 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                    Case Study lesen <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-glow pointer-events-none" />
        <div className="container relative z-10 text-center max-w-2xl">
          <h2 className="text-3xl font-extrabold text-white mb-4">
            Werden Sie unsere nächste Erfolgsgeschichte
          </h2>
          <p className="text-slate-300 mb-8">
            Buchen Sie ein kostenloses Erstgespräch und erfahren Sie, welche
            Ergebnisse in Ihrem Betrieb möglich sind.
          </p>
          <Link href="/kontakt" className="btn-primary text-base px-8 py-3.5">
            Jetzt beraten lassen
            <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
