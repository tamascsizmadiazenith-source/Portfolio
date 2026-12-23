import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { business, type LegalLang } from "@/lib/business";

export const metadata: Metadata = { title: "Imprint | Tamás Csizmadia" };

function body(lang: LegalLang, t: { info: string; contact: string; email: string; phone: string; vat: string; copyright: string; notice: string }) {
  return (
    <>
      <h2>{t.info}</h2>
      <p>
        {business.name}
        <br />
        {business.street}
        <br />
        {business.city}
        <br />
        {business.country[lang]}
      </p>
      <h2>{t.contact}</h2>
      <p>
        {t.email}: <a href={`mailto:${business.email}`}>{business.email}</a>
        <br />
        {t.phone}: {business.phone}
      </p>
      <h2>{t.vat}</h2>
      <p>{business.vatId[lang]}</p>
      <h2>{t.copyright}</h2>
      <p>{t.notice}</p>
    </>
  );
}

export default function ImprintPage() {
  return (
    <LegalPage
      versions={{
        en: {
          title: "Imprint",
          body: body("en", {
            info: "Information pursuant to § 5 DDG",
            contact: "Contact",
            email: "Email",
            phone: "Phone",
            vat: "VAT identification number",
            copyright: "Copyright",
            notice: "All photographs and texts on this website are protected by copyright. Any use requires written permission.",
          }),
        },
        de: {
          title: "Impressum",
          body: body("de", {
            info: "Angaben gemäß § 5 DDG",
            contact: "Kontakt",
            email: "E-Mail",
            phone: "Telefon",
            vat: "Umsatzsteuer-Identifikationsnummer",
            copyright: "Urheberrecht",
            notice: "Alle Fotografien und Texte auf dieser Website sind urheberrechtlich geschützt. Jede Nutzung bedarf der schriftlichen Zustimmung.",
          }),
        },
        hu: {
          title: "Impresszum",
          body: body("hu", {
            info: "A szolgáltató adatai (§ 5 DDG)",
            contact: "Kapcsolat",
            email: "E-mail",
            phone: "Telefon",
            vat: "Közösségi adószám",
            copyright: "Szerzői jog",
            notice: "A weboldalon található valamennyi fénykép és szöveg szerzői jogi védelem alatt áll. Bármilyen felhasználásuk csak írásos engedéllyel lehetséges.",
          }),
        },
      }}
    />
  );
}
