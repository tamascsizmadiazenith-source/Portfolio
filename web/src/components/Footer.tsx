"use client";

import Link from "next/link";
import { useTranslation } from "@/i18n/dictionary";

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="border-t border-white/10 bg-transparent">
      <div className="mx-auto max-w-7xl px-6 py-8 text-center text-xs uppercase tracking-[0.35em] text-white/40 sm:px-10 lg:px-16">
        <nav className="mb-4 flex flex-wrap justify-center gap-6">
          <Link href="/imprint" className="transition hover:text-[#D4AF37]">{t("footer.imprint")}</Link>
          <Link href="/privacy" className="transition hover:text-[#D4AF37]">{t("footer.privacy")}</Link>
          <Link href="/terms" className="transition hover:text-[#D4AF37]">{t("footer.terms")}</Link>
          <Link href="/withdrawal" className="transition hover:text-[#D4AF37]">{t("footer.withdrawal")}</Link>
        </nav>
        {t("footer.rights")}
      </div>
    </footer>
  );
}
