import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { business, type LegalLang } from "@/lib/business";

export const metadata: Metadata = { title: "Privacy Policy | Tamás Csizmadia" };

const email = <a href={`mailto:${business.email}`}>{business.email}</a>;
const stripeLink = (label: string) => (
  <a href="https://stripe.com/privacy" target="_blank" rel="noreferrer">
    {label}
  </a>
);

function controller(lang: LegalLang) {
  return (
    <p>
      {business.name}, {business.street}, {business.city}, {business.country[lang]}, {email}
    </p>
  );
}

export default function PrivacyPage() {
  return (
    <LegalPage
      versions={{
        en: {
          title: "Privacy Policy",
          body: (
            <>
              <h2>Controller</h2>
              {controller("en")}

              <h2>Visiting the website</h2>
              <p>
                The website is hosted by {business.hostingProvider}. The host processes technical data such as your IP
                address, browser and time of access in order to deliver the site and keep it secure (Art. 6(1)(f) GDPR).
              </p>

              <h2>Cookies and local storage</h2>
              <p>
                This website uses no analytics, advertising or tracking cookies. Your language choice and shopping cart
                are kept in your browser&apos;s local storage. This is strictly necessary to provide the functions you
                ask for (§ 25(2) no. 2 TDDDG, Art. 6(1)(f) GDPR), so no consent is required. You can delete this data in
                your browser at any time. A cookie is set only when the site owner signs in to the administration area.
                Stripe uses its own cookies on its payment page.
              </p>

              <h2>Contact form and email</h2>
              <p>
                If you write to me, I process your name, email address, subject and message to answer you (Art. 6(1)(b)
                or (f) GDPR).
              </p>

              <h2>Newsletter</h2>
              <p>
                If you subscribe, I process your email address and the time of your consent in order to send you news
                about prints and workshops (Art. 6(1)(a) GDPR). You can withdraw your consent at any time by emailing{" "}
                {email}.
              </p>

              <h2>Orders and payment</h2>
              <p>
                Payments are handled by Stripe Payments Europe, Ltd., Ireland. Stripe collects your name, email address,
                billing and shipping address, payment details and, if you enter one, your tax ID. I receive your order,
                contact and address details, including by email, but not your full card number. If you choose to save
                your payment method, Stripe stores it for later purchases. The processing is necessary to fulfil the
                contract (Art. 6(1)(b) GDPR) and to meet accounting and tax obligations (Art. 6(1)(c) GDPR). See the{" "}
                {stripeLink("Stripe Privacy Policy")}.
              </p>

              <h2>Recipients</h2>
              <p>
                Data is shared only as far as needed with the hosting provider, the email service provider, Stripe, and
                the printing and delivery companies that produce and send your order. If data is transferred outside the
                EU, this is based on an adequacy decision or EU standard contractual clauses.
              </p>

              <h2>Storage period</h2>
              <p>
                Messages are deleted once your request has been dealt with, newsletter addresses once you unsubscribe.
                Order and payment records are kept for the periods required by tax and commercial law.
              </p>

              <h2>Your rights</h2>
              <p>
                You have the right of access, rectification, erasure, restriction and data portability, and to withdraw
                consent with effect for the future. You may complain to a data protection supervisory authority.
              </p>
              <p>
                <strong>Right to object:</strong> where processing is based on Art. 6(1)(f) GDPR, you may object to it at
                any time on grounds relating to your particular situation.
              </p>
              <p>
                You are not obliged to provide data, but without it I cannot answer messages or deliver orders. No
                automated decision-making or profiling takes place.
              </p>
            </>
          ),
        },
        de: {
          title: "Datenschutzerklärung",
          body: (
            <>
              <h2>Verantwortlicher</h2>
              {controller("de")}

              <h2>Besuch der Website</h2>
              <p>
                Die Website wird von {business.hostingProvider} gehostet. Der Hoster verarbeitet technische Daten wie
                IP-Adresse, Browser und Zugriffszeit, um die Website auszuliefern und abzusichern (Art. 6 Abs. 1 lit. f
                DSGVO).
              </p>

              <h2>Cookies und lokaler Speicher</h2>
              <p>
                Diese Website verwendet keine Analyse-, Werbe- oder Tracking-Cookies. Ihre Spracheinstellung und Ihr
                Warenkorb werden im lokalen Speicher Ihres Browsers abgelegt. Dies ist unbedingt erforderlich, um die
                von Ihnen gewünschten Funktionen bereitzustellen (§ 25 Abs. 2 Nr. 2 TDDDG, Art. 6 Abs. 1 lit. f DSGVO),
                eine Einwilligung ist daher nicht nötig. Sie können diese Daten jederzeit in Ihrem Browser löschen. Ein
                Cookie wird nur gesetzt, wenn sich der Betreiber im Verwaltungsbereich anmeldet. Stripe setzt auf seiner
                Bezahlseite eigene Cookies ein.
              </p>

              <h2>Kontaktformular und E-Mail</h2>
              <p>
                Wenn Sie mir schreiben, verarbeite ich Name, E-Mail-Adresse, Betreff und Nachricht, um Ihnen zu
                antworten (Art. 6 Abs. 1 lit. b oder f DSGVO).
              </p>

              <h2>Newsletter</h2>
              <p>
                Wenn Sie den Newsletter abonnieren, verarbeite ich Ihre E-Mail-Adresse und den Zeitpunkt Ihrer
                Einwilligung, um Ihnen Neuigkeiten zu Drucken und Workshops zu senden (Art. 6 Abs. 1 lit. a DSGVO). Sie
                können Ihre Einwilligung jederzeit per E-Mail an {email} widerrufen.
              </p>

              <h2>Bestellung und Zahlung</h2>
              <p>
                Zahlungen werden von Stripe Payments Europe, Ltd., Irland, abgewickelt. Stripe erhebt Name,
                E-Mail-Adresse, Rechnungs- und Lieferanschrift, Zahlungsdaten und, falls angegeben, Ihre
                Steuernummer. Ich erhalte Ihre Bestell-, Kontakt- und Adressdaten, auch per E-Mail, jedoch nicht Ihre
                vollständige Kartennummer. Wenn Sie Ihre Zahlungsart speichern, bewahrt Stripe sie für spätere Käufe
                auf. Die Verarbeitung ist zur Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO) und zur Erfüllung
                steuerlicher Pflichten (Art. 6 Abs. 1 lit. c DSGVO) erforderlich. Siehe die{" "}
                {stripeLink("Datenschutzerklärung von Stripe")}.
              </p>

              <h2>Empfänger</h2>
              <p>
                Daten werden nur im erforderlichen Umfang an den Hoster, den E-Mail-Dienstleister, Stripe sowie an die
                Druck- und Versandunternehmen weitergegeben, die Ihre Bestellung herstellen und liefern. Erfolgt eine
                Übermittlung außerhalb der EU, so auf Grundlage eines Angemessenheitsbeschlusses oder der
                EU-Standardvertragsklauseln.
              </p>

              <h2>Speicherdauer</h2>
              <p>
                Nachrichten werden gelöscht, sobald Ihr Anliegen erledigt ist, Newsletter-Adressen nach der Abmeldung.
                Bestell- und Zahlungsunterlagen werden für die steuer- und handelsrechtlich vorgeschriebenen Fristen
                aufbewahrt.
              </p>

              <h2>Ihre Rechte</h2>
              <p>
                Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und
                Datenübertragbarkeit sowie das Recht, eine Einwilligung mit Wirkung für die Zukunft zu widerrufen. Sie
                können sich bei einer Datenschutzaufsichtsbehörde beschweren.
              </p>
              <p>
                <strong>Widerspruchsrecht:</strong> Soweit die Verarbeitung auf Art. 6 Abs. 1 lit. f DSGVO beruht,
                können Sie ihr jederzeit aus Gründen widersprechen, die sich aus Ihrer besonderen Situation ergeben.
              </p>
              <p>
                Sie sind nicht verpflichtet, Daten anzugeben, ohne sie kann ich jedoch keine Nachrichten beantworten und
                keine Bestellungen liefern. Eine automatisierte Entscheidungsfindung oder Profiling findet nicht statt.
              </p>
            </>
          ),
        },
        hu: {
          title: "Adatkezelési tájékoztató",
          body: (
            <>
              <h2>Adatkezelő</h2>
              {controller("hu")}

              <h2>A weboldal látogatása</h2>
              <p>
                A weboldal tárhelyszolgáltatója: {business.hostingProvider}. A szolgáltató technikai adatokat (például
                IP-cím, böngésző, a látogatás időpontja) kezel az oldal kiszolgálása és biztonsága érdekében (GDPR 6.
                cikk (1) bekezdés f) pont).
              </p>

              <h2>Sütik és helyi tárhely</h2>
              <p>
                A weboldal nem használ elemző, hirdetési vagy nyomkövető sütiket. A nyelvbeállítást és a kosár tartalmát
                a böngésző helyi tárhelye őrzi. Ez feltétlenül szükséges az Ön által kért funkciókhoz (TDDDG 25. § (2)
                bekezdés 2. pont, GDPR 6. cikk (1) bekezdés f) pont), ezért hozzájárulás nem szükséges. Ezeket az
                adatokat a böngészőjében bármikor törölheti. Süti csak akkor jön létre, ha az oldal tulajdonosa
                bejelentkezik az adminisztrációs felületre. A Stripe a saját fizetési oldalán saját sütiket használ.
              </p>

              <h2>Kapcsolatfelvételi űrlap és e-mail</h2>
              <p>
                Ha ír nekem, a nevét, e-mail címét, az üzenet tárgyát és szövegét kezelem, hogy válaszolni tudjak (GDPR
                6. cikk (1) bekezdés b) vagy f) pont).
              </p>

              <h2>Hírlevél</h2>
              <p>
                Ha feliratkozik, az e-mail címét és a hozzájárulás időpontját kezelem, hogy a nyomatokról és
                workshopokról híreket küldhessek (GDPR 6. cikk (1) bekezdés a) pont). A hozzájárulását bármikor
                visszavonhatja a(z) {email} címre küldött e-maillel.
              </p>

              <h2>Rendelés és fizetés</h2>
              <p>
                A fizetéseket a Stripe Payments Europe, Ltd. (Írország) kezeli. A Stripe a nevét, e-mail címét,
                számlázási és szállítási címét, fizetési adatait és – ha megadja – adószámát gyűjti. A rendelés, a
                kapcsolattartási és címadatokat megkapom, e-mailben is, a teljes bankkártyaszámot azonban nem. Ha elmenti
                a fizetési módot, azt a Stripe tárolja a későbbi vásárlásokhoz. Az adatkezelés a szerződés teljesítéséhez
                (GDPR 6. cikk (1) bekezdés b) pont) és az adózási kötelezettségekhez (6. cikk (1) bekezdés c) pont)
                szükséges. Lásd a {stripeLink("Stripe adatvédelmi tájékoztatóját")}.
              </p>

              <h2>Címzettek</h2>
              <p>
                Az adatokat csak a szükséges mértékben kapja meg a tárhelyszolgáltató, az e-mail szolgáltató, a Stripe,
                valamint a rendelést elkészítő nyomda és a szállító. Az EU-n kívülre történő továbbítás megfelelőségi
                határozat vagy az EU általános szerződési feltételei alapján történik.
              </p>

              <h2>Az adatkezelés időtartama</h2>
              <p>
                Az üzeneteket az ügy lezárása után, a hírlevélcímeket a leiratkozás után törlöm. A rendelési és fizetési
                bizonylatokat az adó- és számviteli jogszabályokban előírt ideig őrzöm meg.
              </p>

              <h2>Az Ön jogai</h2>
              <p>
                Ön jogosult hozzáférést, helyesbítést, törlést, az adatkezelés korlátozását és adathordozhatóságot
                kérni, valamint a hozzájárulását a jövőre nézve visszavonni. Panasszal fordulhat adatvédelmi felügyeleti
                hatósághoz.
              </p>
              <p>
                <strong>Tiltakozáshoz való jog:</strong> a GDPR 6. cikk (1) bekezdés f) pontján alapuló adatkezelés ellen
                a saját helyzetével kapcsolatos okokból bármikor tiltakozhat.
              </p>
              <p>
                Az adatok megadása nem kötelező, de nélkülük nem tudok üzenetekre válaszolni és rendeléseket
                teljesíteni. Automatizált döntéshozatal és profilalkotás nem történik.
              </p>
            </>
          ),
        },
      }}
    />
  );
}
