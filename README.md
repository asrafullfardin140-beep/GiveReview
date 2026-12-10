# GiveReview

Review pages for:

- Bambu Indian & Thai Restaurant: https://give-review.vercel.app/r?biz=bambu (also the default when `?biz=` is missing)
- Spice Villa Raheen Limerick: https://give-review.vercel.app/r?biz=spicevilla

Printable QR codes are in `public/qr/` (`bambu` and `spicevilla`, PNG and SVG).

## Adding a business

Add an entry to `businesses.json` with `name`, `google_review_url`, `hosts` (custom domains only, never the shared vercel.app host), an optional `notify_email`, and a `brand` block (`logo`, `logo_size`, `theme_color`, `footer`, `signature`, `signature_em`). Put the logo in `public/assets/`, add a `:root[data-theme=<id>]` colour block in `public/style.css`, and generate QR codes for `https://give-review.vercel.app/r?biz=<id>`.

One static page and a Vercel Node API function. `npm run build` creates a public configuration containing only business names, Google links, hostnames and branding. Notification addresses remain in server configuration.

## Email setup

Set RESEND_API_KEY and FROM_EMAIL in Vercel Production, using a sender domain verified in Resend, then redeploy. Bambu feedback goes to bamburestaurant2012@gmail.com. Spice Villa has no `notify_email` yet, so its private feedback form returns 503 until one is added. Missing configuration returns HTTP 503; feedback is not stored elsewhere. Successful responses mean Resend accepted the message, not guaranteed inbox delivery.

## Domains

The current URL works. give-review.bambuvercel.app requires ownership and DNS configuration of bambuvercel.app; it is not a Vercel-owned domain. Add confirmed domains in Vercel and the business hosts array. QR files currently point to the working vercel.app URL.

## Verification

Run npm test and npm run build. Tests mock Resend; actual inbox delivery must be tested after credentials are configured.

## Before broad rollout

Configure durable rate limiting or Vercel firewall rate limits before activating email publicly. Current defenses include a honeypot, same-origin browser checks, server-side input validation and Resend idempotency keys; these are not a distributed rate limiter. Add retention/delivery monitoring if an inbox alone is insufficient. Use a Vercel plan suitable for commercial use.

Ratings 3–5 redirect directly to the configured Google review URL. Ratings 1–2 navigate to /feedback with the selected rating. The API rejects ratings 3–5. This is review gating and should not be described as compliant with Google review policies. Ratings are not submitted to Google automatically.

Brand logo extracted unchanged from page 7 of the supplied Bambu Brand Guideline PDF. Palette: #113725, #8DB23C, #B62025, #EFE1BD, #EFEFEC.
