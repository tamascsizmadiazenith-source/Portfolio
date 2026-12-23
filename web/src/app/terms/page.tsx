import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { business } from "@/lib/business";

export const metadata: Metadata = { title: "Terms and Conditions | Tamás Csizmadia" };

const email = <a href={`mailto:${business.email}`}>{business.email}</a>;

export default function TermsPage() {
  return (
    <LegalPage
      versions={{
        en: {
          title: "Terms and Conditions",
          body: (
            <>
              <h2>Seller</h2>
              <p>
                These terms apply to all print orders placed on this website with {business.name}. Address and contact
                details are in the <Link href="/imprint">imprint</Link>.
              </p>
              <h2>Contract</h2>
              <p>
                The website presents the prints on offer. By completing payment in the checkout you place a binding
                order. The contract is concluded when the order is confirmed by email.
              </p>
              <h2>Products</h2>
              <p>
                Each print is produced individually in the material, size and crop you choose. Colours on screen may
                differ slightly from the printed work.
              </p>
              <h2>Limited edition and certificate</h2>
              <p>
                Each photograph is sold as a limited edition of no more than 100 prints for each size and material. Every order is delivered with a Certificate of Authenticity (COA).
              </p>
              <h2>Prices and payment</h2>
              <p>All prices are in euros and include any applicable VAT. Payment is made through Stripe.</p>
              <h2>Shipping</h2>
              <p>
                Shipping is free. Expected delivery time: {business.deliveryTime.en}. Orders cannot currently be shipped
                to Russia or Belarus because of export sanctions. Customs duties or import taxes outside the EU are paid
                by the customer.
              </p>
              <h2>Returns and damage</h2>
              <p>
                Prints are made to order and cannot be returned, see the{" "}
                <Link href="/withdrawal">withdrawal notice</Link>. If a print arrives damaged, please email {email} with
                photos of the print and packaging, ideally within 14 days, so it can be replaced. This does not limit
                your statutory warranty rights.
              </p>
              <h2>Copyright</h2>
              <p>Buying a print does not transfer any copyright or right to reproduce the photograph.</p>
              <h2>Applicable law</h2>
              <p>
                The law of {business.country.en} applies. Mandatory consumer protection rules of your country of
                residence remain unaffected.
              </p>
            </>
          ),
        },
        de: {
          title: "Allgemeine Geschäftsbedingungen",
          body: (
            <>
              <h2>Anbieter</h2>
              <p>
                Diese Bedingungen gelten für alle Bestellungen von Drucken, die über diese Website bei {business.name}{" "}
                aufgegeben werden. Anschrift und Kontaktdaten finden Sie im <Link href="/imprint">Impressum</Link>.
              </p>
              <h2>Vertragsschluss</h2>
              <p>
                Die Website stellt die angebotenen Drucke vor. Mit Abschluss der Zahlung im Bezahlvorgang geben Sie eine
                verbindliche Bestellung ab. Der Vertrag kommt zustande, wenn die Bestellung per E-Mail bestätigt wird.
              </p>
              <h2>Produkte</h2>
              <p>
                Jeder Druck wird einzeln in dem von Ihnen gewählten Material, Format und Bildausschnitt angefertigt.
                Die Farben am Bildschirm können leicht vom gedruckten Werk abweichen.
              </p>
              <h2>Limitierte Auflage und Echtheitszertifikat</h2>
              <p>
                Jedes Motiv erscheint in einer limitierten Auflage von höchstens 100 Exemplaren je Format und Material. Jeder Bestellung liegt ein Echtheitszertifikat (Certificate of Authenticity, COA) bei.
              </p>
              <h2>Preise und Zahlung</h2>
              <p>
                Alle Preise sind in Euro angegeben und enthalten die gegebenenfalls anfallende Umsatzsteuer. Die Zahlung
                erfolgt über Stripe.
              </p>
              <h2>Versand</h2>
              <p>
                Der Versand ist kostenlos. Voraussichtliche Lieferzeit: {business.deliveryTime.de}. Lieferungen nach
                Russland und Belarus sind derzeit aufgrund von Exportsanktionen nicht möglich. Zölle und
                Einfuhrabgaben außerhalb der EU trägt der Kunde.
              </p>
              <h2>Rückgabe und Transportschäden</h2>
              <p>
                Die Drucke werden auf Bestellung gefertigt und können nicht zurückgegeben werden, siehe den{" "}
                <Link href="/withdrawal">Hinweis zum Widerrufsrecht</Link>. Kommt ein Druck beschädigt an, senden Sie
                bitte möglichst innerhalb von 14 Tagen Fotos des Drucks und der Verpackung an {email}, damit er ersetzt
                werden kann. Ihre gesetzlichen Gewährleistungsrechte bleiben davon unberührt.
              </p>
              <h2>Urheberrecht</h2>
              <p>Mit dem Kauf eines Drucks werden keine Urheber- oder Vervielfältigungsrechte am Foto übertragen.</p>
              <h2>Anwendbares Recht</h2>
              <p>
                Es gilt das Recht von {business.country.de}. Zwingende Verbraucherschutzvorschriften des Staates, in dem
                Sie Ihren gewöhnlichen Aufenthalt haben, bleiben unberührt.
              </p>
            </>
          ),
        },
        hu: {
          title: "Általános Szerződési Feltételek",
          body: (
            <>
              <h2>Eladó</h2>
              <p>
                Ezek a feltételek a weboldalon {business.name} részére leadott valamennyi nyomatrendelésre érvényesek. A
                cím és az elérhetőségek az <Link href="/imprint">impresszumban</Link> találhatók.
              </p>
              <h2>A szerződés létrejötte</h2>
              <p>
                A weboldal bemutatja a megvásárolható nyomatokat. A fizetés teljesítésével Ön kötelező érvényű rendelést
                ad le. A szerződés a rendelés e-mailben történő visszaigazolásával jön létre.
              </p>
              <h2>Termékek</h2>
              <p>
                Minden nyomat egyedileg, az Ön által választott anyagban, méretben és képkivágással készül. A képernyőn
                látható színek kis mértékben eltérhetnek a nyomtatott műtől.
              </p>
              <h2>Limitált kiadás és eredetiségigazolás</h2>
              <p>
                Minden fotó méretenként és anyagonként legfeljebb 100 példányos limitált kiadásban kapható. Minden rendeléshez eredetiségigazolás (Certificate of Authenticity, COA) jár.
              </p>
              <h2>Árak és fizetés</h2>
              <p>Minden ár euróban értendő, és tartalmazza az esetlegesen felszámítandó áfát. A fizetés a Stripe rendszerén keresztül történik.</p>
              <h2>Szállítás</h2>
              <p>
                A szállítás ingyenes. Várható szállítási idő: {business.deliveryTime.hu}. Oroszországba és
                Fehéroroszországba az exportszankciók miatt jelenleg nem tudok szállítani. Az EU-n kívüli vámot és
                importadót a vásárló fizeti.
              </p>
              <h2>Visszaküldés és sérülés</h2>
              <p>
                A nyomatok megrendelésre készülnek, ezért nem küldhetők vissza, lásd az{" "}
                <Link href="/withdrawal">elállási tájékoztatót</Link>. Ha a nyomat sérülten érkezik, lehetőleg 14 napon
                belül küldje el a nyomatról és a csomagolásról készült fényképeket a {email} címre, hogy pótolni
                tudjam. Ez nem érinti a törvényes szavatossági jogait.
              </p>
              <h2>Szerzői jog</h2>
              <p>A nyomat megvásárlásával nem száll át a fénykép szerzői vagy sokszorosítási joga.</p>
              <h2>Alkalmazandó jog</h2>
              <p>
                Az alkalmazandó jog: {business.country.hu} joga. A lakóhelye szerinti ország kötelező fogyasztóvédelmi
                szabályai továbbra is érvényesek.
              </p>
            </>
          ),
        },
      }}
    />
  );
}
