import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { business } from "@/lib/business";

export const metadata: Metadata = { title: "Withdrawal Notice | Tamás Csizmadia" };

const email = <a href={`mailto:${business.email}`}>{business.email}</a>;

export default function WithdrawalPage() {
  return (
    <LegalPage
      versions={{
        en: {
          title: "Withdrawal Notice",
          body: (
            <>
              <h2>No right of withdrawal for made-to-order prints</h2>
              <p>
                Every print is produced to your individual specification (material, size and crop). Under § 312g (2) no.
                1 BGB and Art. 16(c) of Directive 2011/83/EU, the right of withdrawal does not apply to such goods, so
                they cannot be returned because you changed your mind.
              </p>
              <h2>Damaged or defective prints</h2>
              <p>
                Your statutory rights for damaged or defective goods are not affected. Please email {email} with your
                order details and photos.
              </p>
            </>
          ),
        },
        de: {
          title: "Hinweis zum Widerrufsrecht",
          body: (
            <>
              <h2>Kein Widerrufsrecht bei Anfertigung auf Bestellung</h2>
              <p>
                Jeder Druck wird nach Ihren individuellen Vorgaben (Material, Format und Bildausschnitt) angefertigt.
                Nach § 312g Abs. 2 Nr. 1 BGB und Art. 16 Buchst. c der Richtlinie 2011/83/EU besteht für solche Waren
                kein Widerrufsrecht. Eine Rückgabe wegen Nichtgefallens ist daher ausgeschlossen.
              </p>
              <h2>Beschädigte oder mangelhafte Drucke</h2>
              <p>
                Ihre gesetzlichen Rechte bei beschädigter oder mangelhafter Ware bleiben unberührt. Bitte senden Sie
                Ihre Bestelldaten und Fotos an {email}.
              </p>
            </>
          ),
        },
        hu: {
          title: "Elállási tájékoztató",
          body: (
            <>
              <h2>Megrendelésre készült nyomatoknál nincs elállási jog</h2>
              <p>
                Minden nyomat az Ön egyedi előírásai (anyag, méret és képkivágás) alapján készül. A német polgári
                törvénykönyv (BGB) 312g. § (2) bekezdés 1. pontja és a 2011/83/EU irányelv 16. cikk c) pontja szerint az
                ilyen termékeknél az elállási jog nem gyakorolható, ezért nem küldhetők vissza pusztán azért, mert
                meggondolta magát.
              </p>
              <h2>Sérült vagy hibás nyomatok</h2>
              <p>
                A sérült vagy hibás termékre vonatkozó törvényes jogai változatlanul érvényesek. Kérjük, küldje el a
                rendelés adatait és fényképeket a(z) {email} címre.
              </p>
            </>
          ),
        },
      }}
    />
  );
}
