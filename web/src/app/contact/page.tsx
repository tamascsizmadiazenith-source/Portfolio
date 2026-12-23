"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage, useLocalized } from "@/context/LanguageContext";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactPage() {
  const { locale } = useLanguage();
  const hu = locale === "hu";
  const l = useLocalized();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<Status>("idle");
  const [newsletterError, setNewsletterError] = useState("");
  const [consent, setConsent] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [contactStatus, setContactStatus] = useState<Status>("idle");
  const [contactError, setContactError] = useState("");

  const somethingWrong = l({ en: "Something went wrong.", de: "Da ist leider etwas schiefgelaufen.", hu: "Valami hiba történt." });

  async function handleNewsletterSubmit(e: React.FormEvent) {
    e.preventDefault();
    setNewsletterStatus("loading");
    setNewsletterError("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail, consent }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error((locale === "en" && data.error) || somethingWrong);
      setNewsletterStatus("success");
      setNewsletterEmail("");
      setConsent(false);
    } catch (err) {
      setNewsletterStatus("error");
      setNewsletterError(err instanceof Error ? err.message : somethingWrong);
    }
  }

  async function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    setContactStatus("loading");
    setContactError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error((locale === "en" && data.error) || somethingWrong);
      setContactStatus("success");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setContactStatus("error");
      setContactError(err instanceof Error ? err.message : somethingWrong);
    }
  }

  const inputClasses =
    "w-full rounded-2xl border border-white/10 bg-[#0A0C10] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition focus:border-[#D4AF37]/60 focus:ring-1 focus:ring-[#D4AF37]/40";

  return (
    <div className="min-h-screen bg-[#0A0C10] text-white">
      <Header />
      <main className="py-24">
        <div className="mx-auto max-w-3xl px-6 sm:px-10 lg:px-16">
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-white/60">{l({ en: "Contact", de: "Kontakt", hu: "Kapcsolat" })}</p>
          <h1 className="text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            {l({ en: "Get in touch.", de: "Schreiben Sie mir.", hu: "Vedd fel velem a kapcsolatot." })}
          </h1>

          {/* Newsletter */}
          <section className="mt-14 rounded-[36px] border border-white/10 bg-[#11131A] px-6 py-8 shadow-[0_30px_70px_rgba(0,0,0,0.32)] sm:px-8 lg:px-10">
            <div className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]/80">{l({ en: "Newsletter", de: "Newsletter", hu: "Hírlevél" })}</div>
            <p className="mt-4 text-lg leading-8 text-white/72">
              {l({ en: "Subscribe for news on workshops as well as updates on new print collections. All email addresses will be kept private and never passed onto third parties.", de: "Erfahren Sie als Erste von neuen Workshops und Druckkollektionen. Ihre E-Mail-Adresse bleibt bei mir und wird niemals an Dritte weitergegeben.", hu: "Iratkozz fel a workshopokról és az új nyomatgyűjteményekről szóló hírekre. Minden e-mail-címet bizalmasan kezelek, harmadik félnek soha nem adom tovább." })}
            </p>
            <form onSubmit={handleNewsletterSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder={l({ en: "Your email address", de: "Ihre E-Mail-Adresse", hu: "E-mail-címed" })}
                className={`${inputClasses} sm:flex-1`}
              />
              <button
                type="submit"
                disabled={newsletterStatus === "loading"}
                className="rounded-2xl bg-[#D4AF37] px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#0A0C10] transition hover:bg-[#e2c15a] disabled:opacity-60"
              >
                {newsletterStatus === "loading" ? (l({ en: "Sending…", de: "Wird gesendet…", hu: "Küldés…" })) : (l({ en: "Subscribe", de: "Abonnieren", hu: "Feliratkozás" }))}
              </button>
              <label className="flex w-full items-start gap-3 text-xs leading-5 text-white/60">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 accent-[#D4AF37]"
                />
                <span>
                  {l({ en: "I agree to receive the newsletter by email. I can withdraw this consent at any time. ", de: "Ich möchte den Newsletter per E-Mail erhalten. Diese Einwilligung kann ich jederzeit widerrufen. ", hu: "Hozzájárulok, hogy e-mailben hírlevelet kapjak. A hozzájárulásomat bármikor visszavonhatom. " })}
                  <Link href="/privacy" className="text-[#D4AF37] hover:underline">
                    {l({ en: "Privacy policy", de: "Datenschutzerklärung", hu: "Adatkezelési tájékoztató" })}
                  </Link>
                </span>
              </label>
            </form>
            {newsletterStatus === "success" && (
              <p className="mt-3 text-sm text-[#D4AF37]">{l({ en: "Thanks for subscribing!", de: "Schön, dass Sie dabei sind!", hu: "Köszönöm a feliratkozást!" })}</p>
            )}
            {newsletterStatus === "error" && (
              <p className="mt-3 text-sm text-red-400">{newsletterError}</p>
            )}
          </section>

          {/* Contact form */}
          <section className="mt-10 rounded-[36px] border border-white/10 bg-[#11131A] px-6 py-8 shadow-[0_30px_70px_rgba(0,0,0,0.32)] sm:px-8 lg:px-10">
            <div className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]/80">{l({ en: "Direct contact", de: "Direkter Draht", hu: "Közvetlen kapcsolat" })}</div>
            <p className="mt-4 text-lg leading-8 text-white/72">
              {locale === "de" ? (
                <>
                  Sie haben Fragen zu Workshops, Drucken, Lizenzen oder etwas ganz anderem? Nutzen Sie das
                  Formular oder schreiben Sie mir direkt an{" "}
                  <a href="mailto:tamas@csizmadia.net" className="text-[#D4AF37] hover:underline">
                    tamas@csizmadia.net
                  </a>{" "}
                  – ich melde mich, so schnell ich kann.
                </>
              ) : hu ? (
                <>
                  Workshopokkal, nyomatokkal, licenszeléssel vagy bármi mással kapcsolatban töltsd
                  ki az alábbi űrlapot, vagy írj közvetlenül a{" "}
                  <a href="mailto:tamas@csizmadia.net" className="text-[#D4AF37] hover:underline">
                    tamas@csizmadia.net
                  </a>{" "}
                  címre, és amint tudok, válaszolok.
                </>
              ) : (
                <>
                  For information on workshops, prints, licensing or anything else, complete the form
                  below or just write me directly to{" "}
                  <a href="mailto:tamas@csizmadia.net" className="text-[#D4AF37] hover:underline">
                    tamas@csizmadia.net
                  </a>{" "}
                  and I&apos;ll get back to you as soon as I can.
                </>
              )}
            </p>
            <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={l({ en: "Name", de: "Name", hu: "Név" })}
                  className={inputClasses}
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={l({ en: "E-mail address", de: "E-Mail-Adresse", hu: "E-mail-cím" })}
                  className={inputClasses}
                />
              </div>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={l({ en: "Subject", de: "Betreff", hu: "Tárgy" })}
                className={inputClasses}
              />
              <textarea
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={l({ en: "Message", de: "Nachricht", hu: "Üzenet" })}
                rows={6}
                className={inputClasses}
              />
              <button
                type="submit"
                disabled={contactStatus === "loading"}
                className="rounded-2xl bg-[#D4AF37] px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#0A0C10] transition hover:bg-[#e2c15a] disabled:opacity-60"
              >
                {contactStatus === "loading" ? (l({ en: "Sending…", de: "Wird gesendet…", hu: "Küldés…" })) : (l({ en: "Submit", de: "Senden", hu: "Küldés" }))}
              </button>
              <p className="text-xs leading-5 text-white/60">
                {l({ en: "Your details are used to answer your message. ", de: "Ihre Angaben nutze ich, um Ihnen zu antworten. ", hu: "Az adataidat az üzeneted megválaszolásához használom. " })}
                <Link href="/privacy" className="text-[#D4AF37] hover:underline">
                  {l({ en: "Privacy policy", de: "Datenschutzerklärung", hu: "Adatkezelési tájékoztató" })}
                </Link>
              </p>
            </form>
            {contactStatus === "success" && (
              <p className="mt-3 text-sm text-[#D4AF37]">{l({ en: "Thanks — your message has been sent!", de: "Danke – Ihre Nachricht ist unterwegs!", hu: "Köszönöm — az üzeneted elküldve!" })}</p>
            )}
            {contactStatus === "error" && (
              <p className="mt-3 text-sm text-red-400">{contactError}</p>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
