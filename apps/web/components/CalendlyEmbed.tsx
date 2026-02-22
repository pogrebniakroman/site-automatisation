"use client";

import { useEffect, useRef } from "react";

interface CalendlyInlineProps {
  url?: string;
  className?: string;
}

// ─── Inline Widget ──────────────────────────────────────────

export function CalendlyInline({ url, className }: CalendlyInlineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scriptLoaded = useRef(false);

  const calendlyUrl =
    url ??
    process.env.NEXT_PUBLIC_CALENDLY_URL ??
    "https://calendly.com/your-username/30min";

  useEffect(() => {
    if (scriptLoaded.current) return;
    scriptLoaded.current = true;

    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) document.head.removeChild(script);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`calendly-inline-widget w-full rounded-2xl overflow-hidden border border-slate-100 dark:border-surface-border ${className ?? ""}`}
      data-url={`${calendlyUrl}?hide_gdpr_banner=1&background_color=0C1526&text_color=f1f5f9&primary_color=2563eb`}
      style={{ minWidth: "320px", height: "700px" }}
    />
  );
}

// ─── Popup Trigger ──────────────────────────────────────────

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
    };
  }
}

interface CalendlyButtonProps {
  url?: string;
  label?: string;
  className?: string;
}

export function CalendlyButton({
  url,
  label = "Termin buchen",
  className,
}: CalendlyButtonProps) {
  const scriptRef = useRef(false);

  const calendlyUrl =
    url ??
    process.env.NEXT_PUBLIC_CALENDLY_URL ??
    "https://calendly.com/your-username/30min";

  useEffect(() => {
    if (scriptRef.current) return;
    scriptRef.current = true;

    // Load Calendly widget script
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.head.appendChild(script);

    // Load Calendly widget CSS
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://assets.calendly.com/assets/external/widget.css";
    document.head.appendChild(link);
  }, []);

  function openCalendly() {
    if (window.Calendly) {
      window.Calendly.initPopupWidget({ url: calendlyUrl });
    } else {
      window.open(calendlyUrl, "_blank", "noopener noreferrer");
    }
  }

  return (
    <button onClick={openCalendly} className={className ?? "btn-primary"}>
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      {label}
    </button>
  );
}
