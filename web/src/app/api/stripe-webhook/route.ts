import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { sendMail } from "@/lib/mailer";
import { getStripeClient } from "@/services/stripe";

function buildOrderText(session: Stripe.Checkout.Session, livemode: boolean) {
  const customer = session.customer_details;
  const shipping = session.collected_information?.shipping_details;
  const address = shipping?.address;
  const items = Object.entries(session.metadata ?? {})
    .filter(([key]) => key.startsWith("item_") && key !== "item_count")
    .sort(([a], [b]) => Number(a.slice(5)) - Number(b.slice(5)))
    .map(([, value]) => value);
  const payment = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id;

  return [
    "New print order",
    "",
    ...items,
    "",
    "Include the Certificate of Authenticity (limited edition: 100 per photo, size and material).",
    "",
    `Total: ${((session.amount_total ?? 0) / 100).toFixed(2)} ${(session.currency ?? "eur").toUpperCase()}`,
    "",
    `Customer: ${customer?.name ?? "-"}`,
    `Email: ${customer?.email ?? "-"}`,
    "",
    "Ship to:",
    shipping?.name,
    address?.line1,
    address?.line2,
    [address?.postal_code, address?.city].filter(Boolean).join(" "),
    address?.state,
    address?.country,
    "",
    payment ? `https://dashboard.stripe.com/${livemode ? "" : "test/"}payments/${payment}` : `Session: ${session.id}`,
  ]
    .filter((line) => typeof line === "string")
    .join("\n");
}

export async function POST(request: Request) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    console.error("Stripe webhook: STRIPE_WEBHOOK_SECRET is not set.");
    return NextResponse.json({ error: "Webhook not configured" }, { status: 500 });
  }

  // The signature is computed over the raw body, so it must not be parsed first.
  const payload = await request.text();
  let event: Stripe.Event;
  try {
    event = getStripeClient().webhooks.constructEvent(
      payload,
      request.headers.get("stripe-signature") ?? "",
      webhookSecret
    );
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const session = event.data.object;

    // Delayed payment methods complete as "unpaid" and are reported again once the money arrives.
    if (session.metadata?.source === "portfolio-site" && session.payment_status !== "unpaid") {
      const sent = await sendMail({
        subject: `[Order] New print order${event.livemode ? "" : " (test)"}`,
        text: buildOrderText(session, event.livemode),
        replyTo: session.customer_details?.email ?? undefined,
      });
      // A failure status makes Stripe deliver the event again later.
      if (!sent) return NextResponse.json({ error: "Alert not sent" }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true });
}
