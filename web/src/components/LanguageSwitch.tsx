"use client";

import { useLanguage } from "@/context/LanguageContext";

const LOCALES = ["en", "de", "hu"] as const;

export default function LanguageSwitch({ className = "" }: { className?: string }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div className={`inline-flex items-center rounded-full border border-white/15 bg-white/5 p-0.5 text-xs font-semibold uppercase tracking-[0.1em] sm:tracking-[0.2em] ${className}`}>
      {LOCALES.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          aria-pressed={locale === code}
          className={`rounded-full px-2 py-1 transition sm:px-2.5 ${locale === code ? "bg-[#D4AF37] text-[#0A0C10]" : "text-white/60 hover:text-white"}`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
