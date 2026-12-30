---
name: seo-analytics
description: 'Production SEO, AEO (AI answer engines: ChatGPT, Claude, Perplexity, Google AI Overviews) and analytics setup for any web project Harsh builds. Use when the user asks to make a site rank, be found, be "production level", add SEO/AEO, meta tags, schema, sitemap, robots.txt, Google Analytics/GA4, Search Console, conversion tracking, keywords, or fix Bing/Google/Lighthouse SEO warnings. Also use before launching or deploying any public site.'
---

# SEO + AEO + Analytics

Goal: every public project is crawlable, understood, ranks for keywords its buyers actually type, gets cited by AI answer engines, and measures conversions. Do the code work yourself; end with a short, exact to-do list for things only the user can do.

## 1. Understand before touching code

- Read the project: framework, routes, rendering mode, existing `<head>`, deploy target, domain.
- Establish the **use case**: who is the buyer, what they want, what action counts as a conversion (booking, signup, purchase, download). Ask only if the code and copy don't say.
- Confirm the **canonical domain**: `curl -sI https://<domain>/` and check apex vs `www` redirect. Every canonical, sitemap and schema URL must use the final, non-redirecting host. Ask the user if the domain is unknown; never guess it.

## 2. Keywords from real demand

Pick keywords per page, never one keyword for the whole site.

1. List the buyer's problems in their words, not the builder's (e.g. "hire AI developer", not "agentic orchestration").
2. Expand with real queries: Google autocomplete (`https://suggestqueries.google.com/complete/search?client=firefox&q=<seed>`), "People also ask", related searches, and WebSearch for who currently ranks.
3. Judge each phrase:
   - **Intent**: hiring/buying beats learning/jobs. Skip phrases dominated by job boards, Wikipedia, or marketplaces.
   - **Winnability**: if page 1 is all huge domains, go longer-tail.
   - **Fit**: the site must genuinely deliver what the phrase promises.
4. Map one primary phrase per page (title, H1, first paragraph, URL slug) plus 2–4 secondary phrases in H2s and FAQs. No stuffing.
5. If Search Console data exists, prefer phrases with high impressions and low CTR or position 5–20.
6. Tell the user honestly what is winnable. Head terms like "AI developer" are not winnable for a new site; long-tail buyer phrases are.

## 3. Technical SEO (must pass)

- **Crawlable HTML**: content must be in the server HTML. SPAs (Vite/CRA) need prerendering or SSR; AI crawlers mostly don't run JS. Next.js/Astro/Nuxt: use their static/SSR output. Verify with `curl -s <url> | grep <body text>`.
- **Per page**: unique `<title>` ≤60 chars (keyword first, brand last), meta description 120–158 chars, exactly one `<h1>`, self-referencing canonical, `og:title/description/url/image`, `twitter:card=summary_large_image`.
- **Social image**: 1200×630 PNG that actually exists at its URL.
- **robots.txt**: allow all, explicitly allow `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-SearchBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`; disallow thank-you/admin; `Sitemap:` line.
- **sitemap.xml**: generated at build from the route list; indexable pages only.
- **Real 404**: unknown URLs return HTTP 404 (not a 200 SPA fallback) with links back into the site. Thank-you and 404 are `noindex`.
- **Internal links**: every page reachable via plain `<a href>`; related pages link to each other; footer links to key pages.
- **Images**: descriptive `alt`, explicit dimensions, lazy below the fold.
- **Performance**: lazy-load heavy libraries; no render-blocking scripts in `<head>`.
- **Redirects**: one canonical host; others 308 to it.

## 4. AEO (getting cited by AI answers)

- **JSON-LD** in the HTML: `Person` and/or `Organization` with `sameAs` (LinkedIn, GitHub, X, Substack…), `WebSite`, and per-page `Service`, `Article`, `FAQPage`, `BreadcrumbList`, `Product`/`SoftwareApplication` as fits. Only mark up content visible on the page.
- **Answer-first content**: FAQ and service copy phrased as the questions people ask, each answered in 2–3 direct sentences with concrete numbers.
- **Entity consistency**: same name, role wording and description on the site, LinkedIn, GitHub, Substack and directories.
- Case studies with problem → approach → measurable result; these get cited.
- Never fabricate reviews, metrics, clients or claims. Ask before publishing any claim not already in the project.

## 5. Analytics

Full setup (GA4, Search Console, Bing, Clarity, IndexNow, Speed Insights) lives in the `analytics-setup` skill; run it. Minimum rules:


- **GA4**: the Measurement ID is public; it may be hardcoded or set through a build-time public env var (`VITE_`, `NEXT_PUBLIC_`). Load gtag async, once.
- **SPAs**: rely on GA4 Enhanced Measurement ("page changes based on browser history") for page views; never also send manual `page_view` events (double counting).
- **Conversions**: fire named events on real actions (`booking_click`, `generate_lead`, `sign_up`, `purchase`) with a `source` param for which CTA was used. Thank-you page fires `generate_lead`.
- **Privacy page** that names analytics, hosting and third parties, linked in the footer. EU visitors: mention rights; add a consent banner if the project sets non-essential cookies for EU-targeted traffic.

## 6. Verify

Build, then run the audit (fails on errors):

```bash
node ~/.claude/skills/seo-analytics/scripts/audit.mjs <build-dir> --site https://<canonical-domain>
```

After deploy: `curl` live pages, robots.txt, sitemap.xml and a fake URL (expect 404); confirm the canonical host doesn't redirect.

Wire the audit into the build script (`&& node .../audit.mjs dist --site ...`) or copy it into the repo's `scripts/` so CI fails on SEO regressions.

## 7. Hand the user an exact to-do list

Only what they must do themselves, with exact URLs and values:

1. Search Console: Domain property → DNS verify → submit `https://<domain>/sitemap.xml` → Request indexing for key pages.
2. Bing Webmaster Tools: import from Search Console (feeds ChatGPT search).
3. GA4: confirm Enhanced Measurement is on; mark conversion events as key events after they first fire.
4. Hosting: set primary domain; 308 other hosts to it.
5. Profiles: paste-ready bio/headline for LinkedIn, GitHub, X and Substack using the same wording and a site link.
6. Ongoing: one post per week answering a buyer question and linking to the matching page; monthly Search Console review (high impressions, low CTR → rewrite title or write content); one new external mention per month.
