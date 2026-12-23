"use client";

import { useTranslation } from "@/i18n/dictionary";

export default function EditionNotice({ className = "" }: { className?: string }) {
  const { t } = useTranslation();

  return (
    <div className={`rounded-2xl border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-4 py-3 text-left ${className}`}>
      <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#D4AF37]">{t("edition.title")}</p>
      <p className="mt-1 text-sm leading-6 text-white/80">{t("edition.text")}</p>
    </div>
  );
}
