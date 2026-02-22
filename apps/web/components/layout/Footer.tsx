import Link from "next/link";

const LINKS = {
  Leistungen: [
    { href: "/leistungen#workflow", label: "Workflow-Automatisierung" },
    { href: "/leistungen#dokumente", label: "Dokumentenverarbeitung" },
    { href: "/leistungen#crm", label: "CRM-Integration" },
    { href: "/leistungen#kundenservice", label: "Kundenservice-KI" },
    { href: "/leistungen#reporting", label: "Reporting & Analytics" },
  ],
  Unternehmen: [
    { href: "/ueber-uns", label: "Über uns" },
    { href: "/case-studies", label: "Case Studies" },
    { href: "/kontakt", label: "Kontakt" },
    { href: "/kontakt", label: "Termin buchen" },
  ],
  Branchen: [
    { href: "/#handwerk", label: "Handwerk & Bau" },
    { href: "/#dienstleister", label: "Dienstleister" },
    { href: "/#immobilien", label: "Immobilien" },
  ],
};

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-surface-dark border-t border-slate-800 dark:border-surface-border text-slate-400">
      {/* Main footer */}
      <div className="container py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4 group w-fit">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="font-bold text-lg text-white">
                Automate<span className="text-brand-500">Pro</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6 max-w-xs">
              KI-Automatisierungslösungen für Handwerker, Dienstleister und
              Immobilienunternehmen in Deutschland.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3">
              {SOCIALS.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-brand-600 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map(({ href, label }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm hover:text-brand-400 transition-colors duration-150"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800 dark:border-surface-border">
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>© {new Date().getFullYear()} AutomatePro. Alle Rechte vorbehalten.</p>
          <div className="flex items-center gap-5">
            <Link href="/datenschutz" className="hover:text-brand-400 transition-colors">
              Datenschutz
            </Link>
            <Link href="/impressum" className="hover:text-brand-400 transition-colors">
              Impressum
            </Link>
            <Link href="/agb" className="hover:text-brand-400 transition-colors">
              AGB
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
