"use client";

import { useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { useLocalized } from "@/context/LanguageContext";

export default function ThankYouPage() {
  const l = useLocalized();
  const { clearCart } = useCart();

  // Stripe adds session_id after a payment; a direct visit keeps the cart.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("session_id")) clearCart();
  }, [clearCart]);

  return (
    <div className="flex min-h-screen flex-col bg-[#0A0C10] text-white">
      <Header />
      <main className="flex flex-1 items-center py-24">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h1 className="text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            {l({ en: "Thank you for your order!", de: "Danke für Ihre Bestellung!", hu: "Köszönöm a rendelést!" })}
          </h1>
          <p className="mt-6 text-lg leading-8 text-white/72">
            {l({ en: "Your payment was received. I will be in touch about the production and delivery of your print.", de: "Ihre Zahlung ist angekommen. Ich melde mich bei Ihnen, sobald es um die Fertigung und den Versand Ihres Drucks geht.", hu: "A fizetés beérkezett. Hamarosan jelentkezem a nyomat elkészítésével és szállításával kapcsolatban." })}
          </p>
          <p className="mt-4 text-base leading-7 text-[#D4AF37]">
            {l({ en: "Your limited edition print comes with a Certificate of Authenticity.", de: "Ihrem Druck aus limitierter Auflage liegt ein Echtheitszertifikat bei.", hu: "A limitált kiadású nyomathoz eredetiségigazolás jár." })}
          </p>
          <Link
            href="/"
            className="mt-10 inline-block rounded-full bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#0A0C10] transition hover:bg-[#c5992f]"
          >
            {l({ en: "Back to the gallery", de: "Zurück zur Galerie", hu: "Vissza a galériához" })}
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
