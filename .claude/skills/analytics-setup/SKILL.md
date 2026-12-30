---
name: analytics-setup
description: Sets up the full analytics and search-visibility stack on any web project in one run - Google Analytics 4 with conversion events, Google Search Console, Bing Webmaster Tools, Microsoft Clarity (heatmaps/recordings), IndexNow (faster Bing indexing) and Vercel Speed Insights. Use when the user says "set up analytics", "add Google Analytics", "add Bing", "connect Search Console", "/analytics-setup", or launches a new public site. For on-page SEO/keywords/schema use the seo-analytics skill.
---

# Analytics + search-visibility setup

Run per project. Do all code work; ask only for IDs that exist in the user's accounts; end with an exact checklist.

## Stack

| Tool | Why | Needs from user |
|---|---|---|
| Google Analytics 4 | traffic, sources, conversions | Measurement ID `G-…` |
| Google Search Console | Google indexing, queries, CTR | verification (DNS preferred, or meta token) |
| Bing Webmaster Tools | Bing + Copilot indexing, and one source for ChatGPT search | import from GSC, or `msvalidate.01` token |
| Microsoft Clarity | heatmaps, session recordings, rage clicks | Clarity project ID |
| IndexNow | push new/changed URLs to Bing/Yandex instantly | nothing (key generated) |
| Vercel Speed Insights | real-user Core Web Vitals | nothing (Vercel only) |

Skip what doesn't apply (no Speed Insights off Vercel). Add a tool beyond this list only when the project clearly needs it (e.g. PostHog for product/app funnels, Stripe revenue in GA4 for e-commerce); say why.

## 1. Inspect

- Framework, router (SPA vs SSR/static), deploy target, canonical domain (`curl -sI https://<domain>/`; use the final non-redirecting host).
- Existing analytics: grep for `gtag`, `googletagmanager`, `clarity`, `msvalidate`, `google-site-verification`, `@vercel/analytics`, `@vercel/speed-insights`. Never add a second copy.
- Conversion actions: booking/contact links, forms, signups, checkout, downloads, thank-you page.

## 2. Ask once for IDs

One question listing everything still missing: GA4 Measurement ID, Clarity project ID, and whether Search Console is verified by DNS (preferred, nothing in code) or needs a meta token. Explain where each lives:

- GA4: analytics.google.com → Admin → Create property → Web stream → Measurement ID.
- Clarity: clarity.microsoft.com → New project → Settings → Overview → Project ID.
- GSC: search.google.com/search-console → Domain property → DNS TXT record. URL-prefix property if DNS isn't possible → HTML tag → copy `content` value.

If an ID is missing, wire the code with an env var and keep going; list it in the final checklist.

## 3. Implement

All IDs here are public by design. Use a build-time public env var (`VITE_`, `NEXT_PUBLIC_`, `PUBLIC_`) with the real ID as fallback. On Vercel, mark it "Config", not sensitive.

**Loader:** one module, loaded once, client only, after first render (not in the critical path).

- **GA4:** async `gtag.js`; `gtag('config', ID)`. SPAs: rely on Enhanced Measurement "page changes based on browser history events"; never also send manual `page_view`. Next.js: `@next/third-parties/google` `<GoogleAnalytics gaId>`.
- **Clarity:** official snippet (`https://www.clarity.ms/tag/<ID>`), async. Mask inputs on forms with personal data (`data-clarity-mask="true"`).
- **Events:** helper `track(name, params)` that no-ops if gtag is absent. Wire:
  - every primary CTA → `booking_click` / `contact_click` / `sign_up_click` with `{ source: "<location>" }`
  - successful form submit or thank-you page → `generate_lead`
  - signup → `sign_up`; purchase → `purchase` with `value`, `currency`
  - outbound profile/GitHub links → `outbound_click` (GA4 auto-tracks outbound if Enhanced Measurement is on; then skip)
- **Verification tags** (only if not using DNS): `<meta name="google-site-verification" content="…">`, `<meta name="msvalidate.01" content="…">` in the static `<head>` so they're in the prerendered HTML.
- **IndexNow:**
  1. Generate a key: `node -e "console.log(crypto.randomUUID().replace(/-/g,''))"`.
  2. Write `public/<key>.txt` containing only the key.
  3. Copy `scripts/indexnow.mjs` from this skill into the repo; add `"indexnow": "node scripts/indexnow.mjs https://<domain> <key>"` to package.json.
  4. Run it after each production deploy (manual, or a post-deploy CI step). Never run from the build itself: URLs must be live first.
- **Speed Insights (Vercel):** `npm i @vercel/speed-insights`; mount `<SpeedInsights />` (`@vercel/speed-insights/react` or `/next`) once at the root. Enable in Vercel → project → Speed Insights.
- **Privacy page:** name GA4, Clarity, hosting and any other processor; say what's collected and why; link it in the footer. EU/UK-targeted sites setting non-essential cookies: add a consent banner gating GA4/Clarity (GA4 Consent Mode v2 defaults to denied until accepted).

## 4. Verify

- Build; confirm tags appear once in output HTML/JS (`grep -r "G-XXXX" dist`).
- Run locally or on preview: Network shows `collect?v=2` (GA4) and `clarity.ms/collect`; no console errors.
- After deploy: `curl -s https://<domain>/<key>.txt` returns the key; run `npm run indexnow` and expect HTTP 200/202.
- No duplicate page_view: in GA4 DebugView, one `page_view` per navigation.

## 5. Checklist for the user

Give exact URLs and values; only steps they must do:

1. **Search Console:** add Domain property → add DNS TXT → verify → Sitemaps → submit `sitemap.xml` → URL Inspection → Request indexing on key pages.
2. **Bing Webmaster Tools:** bing.com/webmasters → Import from Google Search Console (verifies and imports sitemap in one step).
3. **GA4:**
   - Admin → Data streams → Enhanced measurement ON (incl. browser-history page changes).
   - After first real click: Admin → Events → mark `booking_click` / `generate_lead` / `sign_up` / `purchase` as key events.
   - Admin → Product links → Search Console → link the property (search queries inside GA4).
   - Admin → Data retention → 14 months.
   - Exclude own traffic: Data streams → Configure tag settings → Define internal traffic.
4. **Clarity:** Settings → Setup → connect Google Analytics; check masking settings.
5. **Vercel:** env vars as Config; enable Speed Insights; primary domain set and other hosts 308 to it.
6. **After every deploy with new/changed pages:** `npm run indexnow`.
7. **Monthly:** GSC Performance (high impressions + low CTR → rewrite title/description), GA4 conversions by source, Clarity recordings on the top landing page.
