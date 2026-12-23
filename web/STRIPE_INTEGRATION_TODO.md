# Stripe Integration — Status

Stripe Checkout is set up in [src/services/stripe.ts](src/services/stripe.ts).

## Values to Replace

No Stripe placeholders. The legal pages do have placeholders in [src/lib/business.ts](src/lib/business.ts).

## Configured Parameters

| Parameter | Value |
|-----------|-------|
| ui_mode | hosted_page |
| billing_address_collection | required |
| phone_number_collection | `{ enabled: false }` |
| automatic_tax | `{ enabled: false }` |
| allow_promotion_codes | true |
| submit_type | auto |
| tax_id_collection | `{ enabled: true, required: "if_supported" }` |
| consent_collection | `{ terms_of_service: "required" }` |
| custom_text | terms of service message, with a link to `/terms` |
| name_collection | `{ individual: { enabled: true, optional: true } }` |
| saved_payment_method_options | `{ payment_method_save: "enabled" }` |
| integration_identifier | hosted_mobile_app_0001 |
| origin_context | web |
| shipping_address_collection | allowed countries, without RU and BY |

Differences from Checkout Studio (change them there too):

- `origin_context` is `web`, not `mobile_app`.
- `RU` and `BY` are removed from the shipping countries.
- `payment_method_collection` is omitted: it only applies to subscriptions.
- Added outside Studio: `customer_creation: "always"`, a free shipping option and `tax_behavior: "inclusive"` on each price.

## Before going live

- [ ] Run `npm run build` in `web/`.
- [ ] Fill in the bracketed values in [src/lib/business.ts](src/lib/business.ts).
- [ ] Have the imprint, privacy, terms and withdrawal pages checked by a lawyer.
- [ ] Stripe Dashboard, Settings, Public details: set the terms of service URL to `https://<your-domain>/terms`. Checkout needs it.
- [ ] Decide on VAT with a tax advisor. `automatic_tax` is off, so Stripe does not calculate or itemise VAT.
- [ ] Turn on customer receipts and your own payment notifications in the Dashboard.
- [ ] Make a test purchase with card `4242 4242 4242 4242` (any future date and CVC).
- [ ] Set `STRIPE_SECRET_KEY` (live key) and `NEXT_PUBLIC_SITE_URL` on the hosting server.

## How it works

The browser posts the cart to `/api/create-checkout`. The server takes prices from [src/lib/print-pricing.ts](src/lib/print-pricing.ts). Each item's crop settings appear in the checkout line description and in the payment metadata (`item_1`, `item_2`, ...). After payment, Stripe returns the customer to `/thank-you`.

## Order alert email

After a paid order, Stripe calls [src/app/api/stripe-webhook/route.ts](src/app/api/stripe-webhook/route.ts), which emails the order to `tamas@csizmadia.net` (or `ALERT_TO`). It needs setting up once:

1. Stripe Dashboard, Developers, Webhooks: add the endpoint `https://<your-domain>/api/stripe-webhook` with the events `checkout.session.completed` and `checkout.session.async_payment_succeeded`.
2. Copy its signing secret (`whsec_...`) to `STRIPE_WEBHOOK_SECRET` on the hosting server.
3. Set `SMTP_HOST`, `SMTP_PORT` (587 or 465), `SMTP_USER` and `SMTP_PASS` from your mail provider. These also make the contact and newsletter forms work. `SENDGRID_API_KEY` with a verified `SMTP_FROM` works instead.

If the email cannot be sent, the endpoint returns an error and Stripe retries. Test and live mode need separate endpoints and secrets.

Resources: https://support.stripe.com and https://docs.stripe.com/mcp
