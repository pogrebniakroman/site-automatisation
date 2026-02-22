import type { Metadata } from "next";
import Link from "next/link";
import { TEAM, STATS } from "@/lib/data/site-data";

export const metadata: Metadata = {
  title: "Über uns — Das Team hinter AutomatePro",
  description:
    "Lernen Sie das Team kennen, das KI-Automatisierungen für den deutschen Mittelstand entwickelt. Erfahrung in Handwerk, Dienstleistungen und Immobilien.",
};

function ArrowRight({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}

const VALUES = [
  {
    icon: "🎯",
    title: "Ergebnisorientiert",
    desc: "Wir messen unseren Erfolg an Ihrem Erfolg. Jedes Projekt hat klare, messbare Ziele — und wir gehen erst, wenn diese erreicht sind.",
  },
  {
    icon: "🤝",
    title: "Transparent",
    desc: "Keine Überraschungen. Keine versteckten Kosten. Wir kommunizieren offen über Fortschritt, Herausforderungen und Möglichkeiten.",
  },
  {
    icon: "⚡",
    title: "Schnell & Pragmatisch",
    desc: "KMU brauchen Lösungen, die schnell funktionieren. Wir liefern in Wochen, nicht Monaten — und priorisieren den größten Impact.",
  },
  {
    icon: "🇩🇪",
    title: "Made in Deutschland",
    desc: "Alle Systeme werden DSGVO-konform in Deutschland oder der EU betrieben. Wir sprechen Ihre Sprache — auch bei technischen Themen.",
  },
  {
    icon: "🔬",
    title: "Technologieführerschaft",
    desc: "Wir setzen nur auf die besten Tools: n8n für Workflows, Claude AI für Intelligenz, Supabase für Daten. Kein Vendor-Lock-in.",
  },
  {
    icon: "📈",
    title: "Langfristige Partnerschaft",
    desc: "Automatisierung ist kein einmaliges Projekt. Wir begleiten Sie langfristig, wenn Ihr Betrieb wächst und neue Anforderungen entstehen.",
  },
];

const MILESTONES = [
  { year: "2022", event: "Gründung von AutomatePro mit Fokus auf n8n-Automatisierungen" },
  { year: "2023", event: "Integration von Claude AI in alle Automatisierungslösungen" },
  { year: "2024", event: "50+ erfolgreich umgesetzte Projekte, Expansion auf Immobiliensektor" },
  { year: "2025", event: "Launch der vollständigen KI-Plattform für KMU-Automatisierung" },
];

const DIFFERENTIATORS = [
  {
    title: "Branchen-Expertise",
    desc: "Wir kennen die spezifischen Prozesse in Handwerk, Dienstleistungen und Immobilien — keine generischen Lösungen.",
    icon: "🏆",
  },
  {
    title: "Kein Vendor-Lock-in",
    desc: "Alle Automatisierungen gehören Ihnen. Wir nutzen Open-Source-Tools, sodass Sie nie abhängig von uns sind.",
    icon: "🔓",
  },
  {
    title: "Deutsche Qualitätsstandards",
    desc: "DSGVO, EU-Hosting, professionelle Dokumentation — alles entspricht deutschen Unternehmensstandards.",
    icon: "✅",
  },
];

export default function UeberUnsPage() {
  return (
    <>
      {/* ── Header ── */}
      <section className="relative overflow-hidden bg-hero-gradient py-24 lg:py-32">
        <div className="absolute inset-0 bg-blue-glow pointer-events-none" />
        <div className="absolute inset-0 grid-dots opacity-20 pointer-events-none" />
        <div className="container relative z-10 text-center max-w-3xl">
          <span className="section-label">Über uns</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6">
            Das Team hinter{" "}
            <span className="gradient-text">AutomatePro</span>
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed">
            Wir sind ein Team aus KI-Experten, Entwicklern und Branchenspezialisten mit
            einer gemeinsamen Mission: KI-Automatisierung für den deutschen Mittelstand
            zugänglich und bezahlbar zu machen.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
      </section>

      {/* ── Stats ── */}
      <section className="bg-slate-950 py-12">
        <div className="container">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">
                  {s.value}
                </div>
                <div className="text-sm text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className="section bg-slate-900/50">
        <div className="container max-w-4xl">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="section-label text-left block mb-3">Unsere Mission</span>
              <h2 className="text-3xl font-extrabold text-white mb-5">
                KI-Automatisierung für den Mittelstand
              </h2>
              <p className="text-slate-300 leading-relaxed mb-5">
                Große Unternehmen investieren Millionen in Automatisierung und KI. Kleine
                und mittelständische Betriebe bleiben dabei oft zurück — nicht weil die
                Technologie fehlt, sondern weil Zugang und Know-how fehlen.
              </p>
              <p className="text-slate-300 leading-relaxed mb-6">
                AutomatePro schließt diese Lücke. Wir bringen professionelle KI-Automatisierung
                zu Handwerksbetrieben, Dienstleistern und Immobilienunternehmen — zu einem
                fairen Preis, schnell implementiert und mit messbaren Ergebnissen.
              </p>
              <Link href="/kontakt" className="btn-primary">
                Gespräch vereinbaren
                <ArrowRight />
              </Link>
            </div>

            {/* Timeline */}
            <div className="card space-y-0">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-5">
                Unsere Geschichte
              </p>
              {MILESTONES.map((m, i) => (
                <div key={m.year} className="flex gap-4 relative">
                  {/* Line */}
                  {i < MILESTONES.length - 1 && (
                    <div className="absolute left-[1.1875rem] top-8 bottom-0 w-px bg-slate-700/50" />
                  )}
                  {/* Dot */}
                  <div className="w-9 h-9 rounded-full bg-brand-600/20 border border-brand-500/30 flex items-center justify-center shrink-0 relative z-10">
                    <div className="w-2 h-2 rounded-full bg-brand-400" />
                  </div>
                  <div className="pb-6">
                    <span className="text-xs font-bold text-brand-400 block mb-0.5">{m.year}</span>
                    <p className="text-sm text-slate-300">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="section bg-slate-950">
        <div className="container">
          <div className="text-center mb-14">
            <span className="section-label">Das Team</span>
            <h2 className="section-title">Experten für Ihren Erfolg</h2>
            <p className="section-subtitle">
              Hinter jeder Automatisierung steckt ein engagiertes Team, das Ihre
              Branche und die Technologie gleichermaßen kennt.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {TEAM.map((member) => (
              <div key={member.name} className="card text-center">
                {/* Avatar */}
                <div className="w-20 h-20 rounded-2xl bg-brand-600/20 border border-brand-500/30 flex items-center justify-center text-4xl mx-auto mb-4">
                  {member.emoji}
                </div>
                <h3 className="text-lg font-bold text-white mb-0.5">{member.name}</h3>
                <p className="text-sm text-brand-400 font-medium mb-3">{member.role}</p>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">{member.bio}</p>
                {/* Skills */}
                <div className="flex flex-wrap gap-1.5 justify-center">
                  {member.skills.map((skill) => (
                    <span key={skill} className="badge-blue text-xs">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="section bg-slate-900/50">
        <div className="container">
          <div className="text-center mb-14">
            <span className="section-label">Unsere Werte</span>
            <h2 className="section-title">Was uns antreibt</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {VALUES.map((v) => (
              <div key={v.title} className="card">
                <div className="text-3xl mb-3">{v.icon}</div>
                <h3 className="font-bold text-white mb-2">{v.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why us ── */}
      <section className="section bg-slate-950">
        <div className="container max-w-4xl">
          <div className="text-center mb-14">
            <span className="section-label">Warum AutomatePro</span>
            <h2 className="section-title">Was uns unterscheidet</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {DIFFERENTIATORS.map((d) => (
              <div key={d.title} className="card text-center">
                <div className="text-4xl mb-4">{d.icon}</div>
                <h3 className="font-bold text-white mb-2">{d.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-glow pointer-events-none" />
        <div className="container relative z-10 text-center max-w-2xl">
          <h2 className="text-3xl font-extrabold text-white mb-4">
            Lernen Sie uns persönlich kennen
          </h2>
          <p className="text-slate-300 mb-8">
            Im kostenlosen 30-Minuten-Gespräch analysieren wir Ihren Betrieb und
            zeigen Ihnen konkret, was Automatisierung für Sie bedeuten kann.
          </p>
          <Link href="/kontakt" className="btn-primary text-base px-8 py-3.5">
            Kostenlos beraten lassen
            <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
