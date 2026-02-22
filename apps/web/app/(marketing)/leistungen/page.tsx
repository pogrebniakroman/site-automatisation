import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES, PROCESS_STEPS, TRUST_ITEMS } from "@/lib/data/site-data";

export const metadata: Metadata = {
  title: "Leistungen — KI-Automatisierung für KMU",
  description:
    "Unsere Automatisierungsleistungen: Workflow-Automatisierung, KI-Dokumentenverarbeitung, CRM-Integration, Kundenservice-KI und mehr.",
};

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

const METHODOLOGY = [
  {
    icon: "🧩",
    title: "n8n Workflow Engine",
    desc: "Alle Automatisierungen basieren auf n8n — dem führenden Open-Source-Tool für Workflow-Automatisierung. Kein Vendor-Lock-in, volle Kontrolle.",
  },
  {
    icon: "🤖",
    title: "Claude AI von Anthropic",
    desc: "Für alle KI-gestützten Aufgaben setzen wir auf Claude — das leistungsstärkste und sicherste KI-Modell für Geschäftsanwendungen.",
  },
  {
    icon: "🔒",
    title: "DSGVO & Datenschutz",
    desc: "Alle Systeme laufen in Deutschland oder der EU. Auftragsverarbeitungsverträge auf Anfrage. Ihre Daten gehören Ihnen.",
  },
  {
    icon: "📐",
    title: "Maßgeschneiderte Lösungen",
    desc: "Keine Standardlösung von der Stange. Jede Automatisierung wird für Ihre spezifischen Prozesse und Systeme entwickelt.",
  },
];

export default function LeistungenPage() {
  return (
    <>
      {/* ── Header ── */}
      <section className="relative overflow-hidden bg-hero-gradient py-24 lg:py-32">
        <div className="absolute inset-0 bg-blue-glow pointer-events-none" />
        <div className="absolute inset-0 grid-dots opacity-20 pointer-events-none" />
        <div className="container relative z-10 text-center max-w-3xl">
          <span className="section-label">Leistungen</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6">
            Alles, was Ihr Betrieb zur{" "}
            <span className="gradient-text">Automatisierung</span>{" "}
            braucht
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed">
            Von einfachen Workflow-Automatisierungen bis zu komplexen KI-Systemen —
            wir entwickeln Lösungen, die in Ihren Betrieb passen und sofort Ergebnisse liefern.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
      </section>

      {/* ── Services Detail ── */}
      <section className="section bg-slate-950">
        <div className="container">
          <div className="space-y-16">
            {SERVICES.map((service, i) => (
              <div
                key={service.id}
                id={service.id}
                className={`grid lg:grid-cols-2 gap-10 items-start ${
                  i % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h2 className="text-2xl font-bold text-white mb-3">{service.title}</h2>
                  <p className="text-slate-300 leading-relaxed mb-6">{service.fullDesc}</p>

                  {/* Target audience */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.targetAudience.map((a) => (
                      <span key={a} className="badge-blue text-xs">{a}</span>
                    ))}
                  </div>

                  {/* Benefits */}
                  <ul className="space-y-2.5 mb-6">
                    {service.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <CheckIcon />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <Link href="/kontakt" className="btn-primary">
                    Diesen Service anfragen
                    <ArrowRight />
                  </Link>
                </div>

                {/* Info card */}
                <div className={`card space-y-5 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                      Eingesetzte Technologien
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {service.tools.map((tool) => (
                        <span key={tool} className="badge-blue">{tool}</span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t border-slate-700/50 pt-5">
                    <div className="text-center bg-slate-800/50 rounded-xl p-4">
                      <div className="text-lg font-bold text-white">{service.timeline}</div>
                      <div className="text-xs text-slate-400 mt-1">Implementierungszeit</div>
                    </div>
                    <div className="text-center bg-slate-800/50 rounded-xl p-4">
                      <div className="text-lg font-bold text-emerald-400">{service.roiEstimate}</div>
                      <div className="text-xs text-slate-400 mt-1">Ø ROI erreicht</div>
                    </div>
                  </div>

                  <div className="border-t border-slate-700/50 pt-5">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                      Geeignet für
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {service.targetAudience.map((a) => (
                        <span key={a} className="text-sm text-slate-300">✓ {a}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Methodology ── */}
      <section className="section bg-slate-900/50">
        <div className="container">
          <div className="text-center mb-14">
            <span className="section-label">Unsere Methode</span>
            <h2 className="section-title">Warum unsere Lösungen funktionieren</h2>
            <p className="section-subtitle">
              Wir setzen auf bewährte, professionelle Technologien und entwickeln
              keine Experimente — nur getestete Lösungen.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {METHODOLOGY.map((m) => (
              <div key={m.title} className="card text-center">
                <div className="text-4xl mb-4">{m.icon}</div>
                <h3 className="font-bold text-white mb-2">{m.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="section bg-slate-950">
        <div className="container">
          <div className="text-center mb-14">
            <span className="section-label">Ablauf</span>
            <h2 className="section-title">Von der Anfrage zur Automatisierung</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div key={step.step} className="card text-center">
                <div className="w-16 h-16 rounded-2xl bg-brand-600/20 border border-brand-500/30 flex flex-col items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">{step.icon}</span>
                  <span className="text-xs font-bold text-brand-400">{step.step}</span>
                </div>
                <h3 className="font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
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
            Welche Leistung passt zu Ihnen?
          </h2>
          <p className="text-slate-300 mb-8">
            Im kostenlosen Erstgespräch analysieren wir Ihre Prozesse und empfehlen
            die passenden Automatisierungen für Ihren Betrieb.
          </p>
          <Link href="/kontakt" className="btn-primary text-base px-8 py-3.5">
            Kostenloses Erstgespräch buchen
            <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
