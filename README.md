# GiveReview — Bambu Restaurant

Live page: https://give-review.vercel.app/r?biz=bambu

One static page and a Vercel Node API function. `npm run build` creates a public configuration containing only business names, Google links and hostnames. Notification addresses remain in server configuration.

## Email setup

Set RESEND_API_KEY and FROM_EMAIL in Vercel Production, using a sender domain verified in Resend, then redeploy. Bambu feedback goes to bamburestaurant2012@gmail.com. Missing configuration returns HTTP 503; feedback is not stored elsewhere. Successful responses mean Resend accepted the message, not guaranteed inbox delivery.

## Domains

The current URL works. give-review.bambuvercel.app requires ownership and DNS configuration of bambuvercel.app; it is not a Vercel-owned domain. Add confirmed domains in Vercel and the business hosts array. QR files currently point to the working vercel.app URL.

## Verification

Run npm test and npm run build. Tests mock Resend; actual inbox delivery must be tested after credentials are configured.

## Before broad rollout

Configure durable rate limiting or Vercel firewall rate limits before activating email publicly. Current defenses include a honeypot, same-origin browser checks, server-side input validation and Resend idempotency keys; these are not a distributed rate limiter. Add retention/delivery monitoring if an inbox alone is insufficient. Use a Vercel plan suitable for commercial use.

Ratings 4–5 redirect directly to the configured Google review URL. Ratings 1–3 navigate to /feedback with the selected rating. The API rejects ratings 4–5. This is review gating and should not be described as compliant with Google review policies. Ratings are not submitted to Google automatically.

Brand logo extracted unchanged from page 7 of the supplied Bambu Brand Guideline PDF. Palette: #113725, #8DB23C, #B62025, #EFE1BD, #EFEFEC.
