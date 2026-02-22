import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { CalendlyInline } from "@/components/CalendlyEmbed";
import { FAQS } from "@/lib/data/site-data";

export const metadata: Metadata = {
  title: "Kontakt — Kostenloses Erstgespräch buchen",
  description:
    "Buchen Sie ein kostenloses 30-Minuten-Erstgespräch oder schreiben Sie uns direkt. Wir melden uns innerhalb eines Werktags.",
};

const CONTACT_INFO = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    label: "E-Mail",
    value: "hallo@automatepro.de",
    href: "mailto:hallo@automatepro.de",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: "Antwortzeit",
    value: "Innerhalb 1 Werktag",
    href: null,
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    label: "Standort",
    value: "Deutschland (Remote & vor Ort)",
    href: null,
  },
];

export default function KontaktPage() {
  return (
    <>
      {/* ── Header ── */}
      <section className="relative overflow-hidden bg-hero-gradient py-20 lg:py-28">
        <div className="absolute inset-0 bg-blue-glow pointer-events-none" />
        <div className="absolute inset-0 grid-dots opacity-20 pointer-events-none" />
        <div className="container relative z-10 text-center max-w-3xl">
          <span className="section-label">Kontakt</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-5">
            Lassen Sie uns sprechen
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed">
            Kostenloses 30-Minuten-Erstgespräch — keine Verpflichtung, keine
            versteckten Kosten. Finden Sie heraus, was Automatisierung für Ihren
            Betrieb bedeuten kann.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
      </section>

      {/* ── Main content ── */}
      <section className="section bg-slate-950">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">

            {/* Left — Calendly */}
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">
                  Termin direkt buchen
                </h2>
                <p className="text-slate-400 text-sm">
                  Wählen Sie einen Zeitslot, der Ihnen passt. Das Gespräch findet
                  per Video-Call (Google Meet) statt.
                </p>
              </div>

              <div className="card p-0 overflow-hidden min-h-[600px]">
                <CalendlyInline />
              </div>

              {/* Contact info */}
              <div className="mt-6 space-y-3">
                {CONTACT_INFO.map((c) => (
                  <div key={c.label} className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-brand-600/20 border border-brand-500/30 flex items-center justify-center text-brand-400 shrink-0">
                      {c.icon}
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">{c.label}</p>
                      {c.href ? (
                        <a href={c.href} className="text-sm text-slate-300 hover:text-brand-300 transition-colors">
                          {c.value}
                        </a>
                      ) : (
                        <p className="text-sm text-slate-300">{c.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Contact form */}
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">
                  Oder schreiben Sie uns
                </h2>
                <p className="text-slate-400 text-sm">
                  Bevorzugen Sie E-Mail? Füllen Sie das Formular aus — wir melden
                  uns innerhalb eines Werktags mit einem personalisierten Angebot.
                </p>
              </div>

              <div className="card">
                <ContactForm />
              </div>

              {/* Trust signals */}
              <div className="mt-5 grid grid-cols-3 gap-3">
                {[
                  { label: "DSGVO-konform", icon: "🔒" },
                  { label: "Keine Verpflichtung", icon: "✅" },
                  { label: "Made in 🇩🇪", icon: "" },
                ].map((t) => (
                  <div key={t.label} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-3 text-center">
                    {t.icon && <div className="text-lg mb-1">{t.icon}</div>}
                    <p className="text-xs text-slate-400">{t.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── What to expect ── */}
      <section className="section bg-slate-900/50">
        <div className="container max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-white mb-2">
              Was Sie im Erstgespräch erwartet
            </h2>
            <p className="text-slate-400 text-sm">30 Minuten, strukturiert, kein Verkaufsgespräch.</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-5">
            {[
              {
                step: "1",
                title: "Prozessanalyse (10 Min.)",
                desc: "Wir lernen Ihren Betrieb kennen: Branche, Größe, aktuelle Herausforderungen.",
              },
              {
                step: "2",
                title: "Automatisierungspotenziale (15 Min.)",
                desc: "Wir zeigen konkret, welche Prozesse in Ihrem Fall automatisiert werden können.",
              },
              {
                step: "3",
                title: "Nächste Schritte (5 Min.)",
                desc: "Klare Empfehlung: ob und wie wir zusammenarbeiten können.",
              },
            ].map((item) => (
              <div key={item.step} className="card text-center">
                <div className="w-10 h-10 rounded-full bg-brand-600/20 border border-brand-500/30 flex items-center justify-center mx-auto mb-3 text-sm font-bold text-brand-400">
                  {item.step}
                </div>
                <h3 className="text-sm font-bold text-white mb-2">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section bg-slate-950">
        <div className="container max-w-2xl">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-white mb-2">
              Häufige Fragen vor dem Gespräch
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.slice(0, 4).map((faq, i) => (
              <details key={i} className="card cursor-pointer group">
                <summary className="flex items-center justify-between font-semibold text-slate-100 text-sm cursor-pointer list-none select-none">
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
    </>
  );
}
