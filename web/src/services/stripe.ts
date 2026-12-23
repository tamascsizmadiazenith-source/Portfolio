import Stripe from "stripe";
import type { ShopifyCartItem } from "@/hooks/use-shopify-cart";
import { describeCrop } from "@/lib/crop";
import { getUnitPrice } from "@/lib/print-pricing";

export type CheckoutItem = ShopifyCartItem;

// Countries Checkout offers as shipping destinations, configured in Checkout Studio.
// RU and BY are left out on purpose (export sanctions).
const SHIPPING_ALLOWED_COUNTRIES: Stripe.Checkout.SessionCreateParams.ShippingAddressCollection.AllowedCountry[] = [
  "CA", "MX", "US", "AG", "AI", "AW", "BB", "BL", "BM", "BQ", "BS", "BZ", "CR", "CW", "DM",
  "DO", "GD", "GL", "GP", "GT", "HN", "HT", "JM", "KN", "KY", "LC", "MF", "MQ", "MS", "NI",
  "PA", "PM", "PR", "SV", "SX", "TC", "TT", "VC", "VG", "AR", "BO", "BR", "BV", "CL", "CO",
  "EC", "FK", "GF", "GS", "GY", "PE", "PY", "SR", "UY", "VE", "AD", "AL", "AT", "AX", "BA",
  "BE", "BG", "CH", "CZ", "DE", "DK", "EE", "ES", "FI", "FO", "FR", "GB", "GG", "GI",
  "GR", "HR", "HU", "IE", "IM", "IS", "IT", "JE", "LI", "LT", "LU", "LV", "MC", "MD", "ME",
  "MK", "MT", "NL", "NO", "PL", "PT", "RO", "RS", "SE", "SI", "SJ", "SK", "SM", "UA",
  "VA", "AO", "BF", "BI", "BJ", "BW", "CD", "CF", "CG", "CI", "CM", "CV", "DJ", "DZ", "EG",
  "ER", "ET", "GA", "GH", "GM", "GN", "GQ", "GW", "IO", "KE", "KM", "LR", "LS", "LY", "MA",
  "MG", "ML", "MR", "MU", "MW", "MZ", "NA", "NE", "NG", "RE", "RW", "SC", "SH", "SL", "SN",
  "SO", "SS", "ST", "SZ", "TD", "TF", "TG", "TN", "TZ", "UG", "YT", "ZA", "ZM", "ZW", "AE",
  "AF", "AM", "AZ", "BD", "BH", "BN", "BT", "CN", "CY", "GE", "HK", "ID", "IL", "IN", "IQ",
  "JO", "JP", "KG", "KH", "KR", "KW", "KZ", "LA", "LB", "LK", "MM", "MN", "MO", "MV", "MY",
  "NP", "OM", "PH", "PK", "QA", "SA", "SG", "TH", "TJ", "TL", "TM", "TR", "TW", "UZ", "VN",
  "YE", "AU", "CK", "FJ", "GU", "KI", "NC", "NR", "NU", "NZ", "PF", "PG", "PN", "SB", "TK",
  "TO", "TV", "VU", "WF", "WS",
];

export function getStripeClient() {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error("Missing STRIPE_SECRET_KEY environment variable.");
  }

  return new Stripe(secretKey);
}

function trimTrailingSlash(value: string) {
  return value.endsWith("/") ? value.slice(0, -1) : value;
}

function getBaseUrl(origin?: string) {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) return trimTrailingSlash(configured);
  if (origin) return trimTrailingSlash(origin);
  return "http://localhost:3000";
}

// One metadata entry per item: Stripe allows 50 keys of 500 characters each.
function buildOrderMetadata(items: CheckoutItem[]) {
  return Object.fromEntries(
    items.slice(0, 45).map((item, index) => {
      const category = item.category ? ` [${item.category}]` : "";
      const summary = `${item.quantity}x ${item.title}${category} - ${item.media} / ${item.size} - ${describeCrop(item.crop)}`;
      return [`item_${index + 1}`, summary.slice(0, 500)];
    }),
  );
}

const EDITION_NOTE = {
  en: "Limited edition of 100 per size and material. Certificate of Authenticity included.",
  de: "Limitierte Auflage von 100 Exemplaren je Format und Material. Mit Echtheitszertifikat.",
  hu: "Méretenként és anyagonként 100 példányos limitált kiadás, eredetiségigazolással.",
};

export async function createCheckout(items: CheckoutItem[], origin?: string, locale: "en" | "de" | "hu" = "en") {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Cannot create checkout without items.");
  }

  const stripe = getStripeClient();
  const baseUrl = getBaseUrl(origin);
  const artworkIds = items.map((item) => item.artworkId).join(",").slice(0, 500);
  const orderMetadata = buildOrderMetadata(items);

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    locale,
    success_url: `${baseUrl}/thank-you?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${baseUrl}/?checkout=cancel`,
    ui_mode: "hosted_page",
    billing_address_collection: "required",
    phone_number_collection: { enabled: false },
    automatic_tax: { enabled: false },
    allow_promotion_codes: true,
    submit_type: "auto",
    tax_id_collection: { enabled: true, required: "if_supported" },
    consent_collection: { terms_of_service: "required" },
    custom_text: {
      submit: { message: EDITION_NOTE[locale] },
      terms_of_service_acceptance: {
        message: locale === "de"
          ? `Sie akzeptieren die [Allgemeinen Geschäftsbedingungen](${baseUrl}/terms). Der Druck kann nicht zurückgegeben werden; bei nachgewiesenem Transportschaden haben Sie Anspruch auf Ersatz. Aufgrund von Exportsanktionen liefern wir derzeit nicht nach Belarus und Russland.`
          : `You accept the [Terms and Conditions](${baseUrl}/terms) of purchase. The print cannot be sent back, in case of damage during shipping can be claimed for replacement if proven. Currently we are not shipping to Belarus or Russia due to exports sanctions.`,
      },
    },
    // Saving a payment method needs a Customer to attach it to.
    customer_creation: "always",
    saved_payment_method_options: { payment_method_save: "enabled" },
    shipping_options: [
      {
        shipping_rate_data: {
          type: "fixed_amount",
          fixed_amount: { amount: 0, currency: "eur" },
          display_name: locale === "de" ? "Kostenloser Versand" : "Free shipping",
        },
      },
    ],
    name_collection: { individual: { enabled: true, optional: true } },
    integration_identifier: "hosted_mobile_app_0001",
    origin_context: "web",
    shipping_address_collection: { allowed_countries: SHIPPING_ALLOWED_COUNTRIES },
    line_items: items.map((item) => {
      // Never trust the price sent by the browser.
      const unitPrice = getUnitPrice(item.media, item.size);
      if (unitPrice === undefined) {
        throw new Error(`Unknown print option: ${item.media} / ${item.size}`);
      }

      return {
        quantity: item.quantity,
        price_data: {
          currency: "eur",
          unit_amount: unitPrice * 100,
          tax_behavior: "inclusive",
          product_data: {
            name: item.title,
            description: [item.media, item.size, describeCrop(item.crop)].join(" • "),
            metadata: {
              artworkId: item.artworkId,
              artworkCategory: item.category,
              crop: describeCrop(item.crop),
            },
          },
        },
      };
    }),
    metadata: {
      source: "portfolio-site",
      artwork_ids: artworkIds,
      item_count: String(items.length),
      // The order alert email is built from these.
      ...orderMetadata,
    },
    payment_intent_data: {
      metadata: {
        source: "portfolio-site",
        ...orderMetadata,
      },
    },
  });

  if (!session.url) {
    throw new Error("Stripe checkout session did not return a URL.");
  }

  return session.url;
}