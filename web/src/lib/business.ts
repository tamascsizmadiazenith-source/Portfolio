export type LegalLang = "en" | "de" | "hu";

type Translated = Record<LegalLang, string>;

// Shown on the legal pages. Replace every value in [brackets] before going live.
export const business = {
  name: "Tamás Csizmadia",
  email: "tamas@csizmadia.net",
  street: "Sattelecke 29",
  city: "78713 Schramberg",
  country: { en: "Germany", de: "Deutschland", hu: "Németország" } as Translated,
  phone: "+49 173 658 7220",
  // Replace with the VAT ID once issued.
  vatId: { en: "In progress", de: "In Bearbeitung", hu: "Folyamatban" } as Translated,
  hostingProvider: "[Hosting provider name and address]",
  deliveryTime: {
    en: "[Delivery time, e.g. 2-3 weeks]",
    de: "[Lieferzeit, z. B. 2–3 Wochen]",
    hu: "[Szállítási idő, pl. 2–3 hét]",
  } as Translated,
};
