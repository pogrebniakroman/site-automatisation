import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CASE_STUDIES } from "@/lib/data/site-data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  if (!cs) return {};
  return {
    title: cs.title,
    description: cs.challenge.slice(0, 155),
  };
}

function CheckIcon() {
  return (
    <svg className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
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

function StarIcon() {
  return (
    <svg className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

const INDUSTRY_BADGE: Record<string, string> = {
  Handwerk: "badge-blue",
  Dienstleister: "badge-green",
  Immobilien: "badge-purple",
};

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  if (!cs) notFound();

  const otherCases = CASE_STUDIES.filter((c) => c.slug !== slug).slice(0, 2);

  return (
    <>
      {/* ── Header ── */}
      <section className="relative overflow-hidden bg-hero-gradient py-20 lg:py-28">
        <div className="absolute inset-0 bg-blue-glow pointer-events-none" />
        <div className="absolute inset-0 grid-dots opacity-20 pointer-events-none" />
        <div className="container relative z-10 max-w-4xl">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-slate-400 mb-8">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/case-studies" className="hover:text-white transition-colors">Erfolgsgeschichten</Link>
            <span>/</span>
            <span className="text-slate-300">{cs.client}</span>
          </nav>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-5xl">{cs.iconEmoji}</span>
            <div>
              <span className={`${INDUSTRY_BADGE[cs.industry] ?? "badge-blue"} text-xs mb-1.5 block w-fit`}>
                {cs.industry}
              </span>
              <p className="text-slate-400 text-sm">{cs.client} · {cs.location}</p>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-6 leading-tight">
            {cs.title}
          </h1>

          <p className="text-slate-300 text-sm">⏱ {cs.duration}</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
      </section>

      {/* ── Results highlight ── */}
      <section className="bg-slate-950 py-10 border-b border-slate-800/50">
        <div className="container max-w-4xl">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {cs.results.map((r) => (
              <div key={r.label} className="card text-center py-5">
                <div className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
                  {r.value}
                </div>
                <div className="text-xs text-slate-400 leading-tight">{r.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Content ── */}
      <section className="section bg-slate-950">
        <div className="container max-w-4xl">
          <div className="grid lg:grid-cols-3 gap-10">

            {/* Main content */}
            <div className="lg:col-span-2 space-y-10">
              {/* Challenge */}
              <div>
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-2xl">🔴</span> Die Herausforderung
                </h2>
                <p className="text-slate-300 leading-relaxed">{cs.challenge}</p>
              </div>

              {/* Solution */}
              <div>
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-2xl">💡</span> Unsere Lösung
                </h2>
                <p className="text-slate-300 leading-relaxed mb-5">{cs.solution}</p>
                <ul className="space-y-3">
                  {cs.solutionDetails.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckIcon />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Testimonial */}
              <div className="card border-l-4 border-brand-500">
                <div className="flex gap-0.5 mb-4">
                  {[1, 2, 3, 4, 5].map((i) => <StarIcon key={i} />)}
                </div>
                <blockquote className="text-slate-200 leading-relaxed text-base italic mb-5">
                  „{cs.testimonial.text}"
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-600/20 border border-brand-500/30 flex items-center justify-center text-sm font-bold text-brand-300">
                    {cs.testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{cs.testimonial.author}</p>
                    <p className="text-xs text-slate-400">{cs.testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Project info */}
              <div className="card">
                <h3 className="text-sm font-semibold text-slate-300 mb-4">Projektdetails</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Branche</span>
                    <span className="text-slate-300 font-medium">{cs.industry}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Standort</span>
                    <span className="text-slate-300 font-medium">{cs.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Dauer</span>
                    <span className="text-slate-300 font-medium">{cs.duration}</span>
                  </div>
                </div>
              </div>

              {/* Services used */}
              <div className="card">
                <h3 className="text-sm font-semibold text-slate-300 mb-4">
                  Eingesetzte Leistungen
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cs.services.map((s) => (
                    <span key={s} className="badge-blue text-xs">{s}</span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="card bg-brand-600/10 border-brand-500/30">
                <p className="text-sm font-semibold text-white mb-2">
                  Ähnliche Ergebnisse für Ihren Betrieb?
                </p>
                <p className="text-xs text-slate-400 mb-4">
                  Vereinbaren Sie ein kostenloses Erstgespräch und erfahren Sie,
                  was Automatisierung für Sie bedeuten kann.
                </p>
                <Link href="/kontakt" className="btn-primary text-sm w-full justify-center">
                  Jetzt beraten lassen
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── More case studies ── */}
      {otherCases.length > 0 && (
        <section className="section bg-slate-900/50">
          <div className="container max-w-4xl">
            <h2 className="text-xl font-bold text-white mb-6">
              Weitere Erfolgsgeschichten
            </h2>
            <div className="grid md:grid-cols-2 gap-5">
              {otherCases.map((c) => (
                <Link
                  key={c.slug}
                  href={`/case-studies/${c.slug}`}
                  className="card group hover:border-brand-500/40 transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{c.iconEmoji}</span>
                    <div>
                      <span className={`${INDUSTRY_BADGE[c.industry] ?? "badge-blue"} text-xs mb-0.5 block w-fit`}>
                        {c.industry}
                      </span>
                      <p className="text-xs text-slate-500">{c.client}</p>
                    </div>
                  </div>
                  <h3 className="text-sm font-bold text-slate-200 group-hover:text-brand-300 transition-colors mb-3">
                    {c.title}
                  </h3>
                  <span className="text-brand-400 text-xs font-medium flex items-center gap-1">
                    Lesen <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
