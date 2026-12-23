"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import type { LegalLang } from "@/lib/business";

const LANGUAGES: { code: LegalLang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "de", label: "Deutsch" },
  { code: "hu", label: "Magyar" },
];

const subscribe = () => () => {};

export default function LegalPage({ versions }: { versions: Record<LegalLang, { title: string; body: ReactNode }> }) {
  const { locale } = useLanguage();
  // The site itself has no German locale, so German is picked from the browser.
  const germanBrowser = useSyncExternalStore(
    subscribe,
    () => navigator.language.toLowerCase().startsWith("de"),
    () => false
  );
  // A tab choice holds until the site language is switched in the header.
  const [choice, setChoice] = useState<{ lang: LegalLang; locale: string } | null>(null);
  const lang = choice?.locale === locale ? choice.lang : locale === "hu" ? "hu" : germanBrowser ? "de" : "en";

  return (
    <div className="min-h-screen bg-[#0A0C10] text-white">
      <Header />
      <main className="py-24">
        <article
          lang={lang}
          className="mx-auto max-w-3xl break-words px-6 text-sm leading-7 text-white/72 sm:px-10 [&_a]:text-[#D4AF37] [&_h2]:mt-10 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-white [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-5"
        >
          <div className="mb-8 flex gap-2">
            {LANGUAGES.map(({ code, label }) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-pressed={lang === code}
                onClick={() => setChoice({ lang: code, locale })}
                className={`rounded-full border px-3 py-1 text-xs transition ${
                  lang === code ? "border-[#D4AF37] text-[#D4AF37]" : "border-white/15 text-white/60 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">{versions[lang].title}</h1>
          {versions[lang].body}
        </article>
      </main>
      <Footer />
    </div>
  );
}
