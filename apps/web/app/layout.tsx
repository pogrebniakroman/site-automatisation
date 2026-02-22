import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "https://your-domain.de"),
  title: {
    default: "AutomatePro — KI-Automatisierung für Handwerker & Dienstleister",
    template: "%s | AutomatePro",
  },
  description:
    "Maßgeschneiderte KI-Automatisierungslösungen für kleine und mittelständische Unternehmen in Deutschland. Sparen Sie 20+ Stunden pro Woche.",
  keywords: [
    "KI Automatisierung",
    "Prozessautomatisierung",
    "Handwerker Digitalisierung",
    "n8n Automatisierung",
    "KI für KMU",
    "AI Automation Deutschland",
    "Workflow Automatisierung",
  ],
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "AutomatePro",
    title: "AutomatePro — KI-Automatisierung für den Mittelstand",
    description:
      "Wir automatisieren Ihre Geschäftsprozesse mit modernster KI. Für Handwerker, Dienstleister und Immobilienunternehmen in Deutschland.",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        {/* Prevent flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='dark'||(!t&&d)){document.documentElement.classList.add('dark')}}catch(e){}})()`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
