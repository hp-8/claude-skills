---
name: seo-analytics
description: 'Production SEO, AI visibility (AEO, GEO, LLM SEO: being recommended by ChatGPT, Claude, Gemini, Perplexity and Google AI answers) and analytics setup for any web project Harsh builds. Use when the user asks to make a site rank, be found, be recommended or cited by AI, be "production level", add SEO/AEO, meta tags, schema, sitemap, robots.txt, llms.txt, Google Analytics/GA4, Search Console, conversion tracking, keywords, or fix Bing/Google/Lighthouse SEO warnings. Also use before launching or deploying any public site.'
'
---

# SEO + AEO + Analytics

Goal: when a buyer asks Google or an AI assistant the question a project truly answers, that project is among the names recommended, ideally first, and we can measure it.

Nobody can guarantee the top spot. AI lists change on almost every run, and broad terms like "AI development" go to giants. So aim to win specific questions, starting narrow and widening, and say this plainly to Harsh or a client. Never promise a rank.

Do the code work yourself. End with a short, exact list of what only the user can do.

**Existing live site?** Start with the live check in section 6, fix its errors, then come back here.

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
- **robots.txt**: allow all, plus a `Sitemap:` line. Never block the search and live answer crawlers in [reference/ai-recommendations.md](reference/ai-recommendations.md). Don't disallow a `noindex` page such as thank-you: crawlers must be able to read it to see the tag. Protect admin pages with a login, not robots.txt.
- **sitemap.xml**: generated at build from the route list; indexable pages only, each with its real last change date, never the deploy date.
- **Real 404**: unknown URLs return HTTP 404 (not a 200 SPA fallback) with links back into the site. Thank-you and 404 are `noindex`.
- **Internal links**: every page reachable via plain `<a href>`; related pages link to each other; footer links to key pages.
- **Images**: descriptive `alt`, explicit dimensions, lazy below the fold.
- **Performance**: lazy-load heavy libraries; no render-blocking scripts in `<head>`.
- **Redirects**: one canonical host; others 308 to it.

## 4. Being recommended by AI

Read [reference/ai-recommendations.md](reference/ai-recommendations.md) first. It holds the evidence, how each engine finds pages, what doesn't work and what never to do.

**A. Choose the questions.** Write 10 to 20 questions a real buyer would ask an assistant, specific enough to win: need, plus who it is for, plus place or limit ("freelance AI engineer in Toronto to fix a RAG app that makes things up"). Save them in the project, for example `docs/ai-questions.md`. Everything below serves this list.

**B. Get a baseline.** For the top five questions, search the web and note who gets named, which pages keep appearing and why. Those pages are the off-site target list. Results differ by category, so trust this over any general study.

**C. Make the site the clear answer.**

- One plain sentence near the top of the homepage and About: what it is, who it is for, where, and what makes it different. Use the same wording in the schema, llms.txt and every profile.
- Each important question has one page that answers it in the first two or three sentences, then backs it up with things only this project knows: real numbers, method, mistakes, screenshots, limits.
- Say who it is **not** for, and compare honestly with alternatives. Assistants match people to options, so clear limits help.
- Case studies: problem, approach, measured result, date, named author. Cite sources for outside facts.
- A visible "Updated" date that matches the schema and sitemap, changed only when the content changes. Take past dates from git history.
- **Ask before** adding new pages or guides, showing prices, or publishing any claim not already in the project. "What drives the cost" works without prices.

**D. Structured data** in the HTML: `Person` or `Organization` with `sameAs`, `WebSite`, and `Service`, `Article`, `BreadcrumbList`, `Product` or `SoftwareApplication` where they fit. Mark up only what is visible. It helps search engines understand the page; it isn't a shortcut into AI answers. `FAQPage` is optional.

**E. llms.txt and llms-full.txt**, generated at build from the same data as the pages so they can't go stale. Cheap and optional. Say so.

**F. Products AI can use directly.** For a tool or API, consider an MCP server: clear tool names and descriptions that say when to use it, a setup page, and a listing in the MCP Registry. Suggest it only when an assistant could really do the job with it.

**G. Get named elsewhere.** This is the biggest lever and mostly the user's job, so prepare it for them:

- A ranked list of 5 to 10 real places found in step B: category lists, directories, review sites, communities, GitHub lists, podcasts, local press. Add why each matters and the exact link.
- Ready to send drafts, one per place, disclosing that Harsh made it. Never post or submit them without a yes.
- A simple way to ask real clients and users for honest reviews.

## 5. Analytics

Full setup (GA4, Search Console, Bing, Clarity, IndexNow, Speed Insights) lives in the `analytics-setup` skill; run it. Minimum rules:


- **GA4**: the Measurement ID is public; it may be hardcoded or set through a build-time public env var (`VITE_`, `NEXT_PUBLIC_`). Load gtag async, once.
- **SPAs**: rely on GA4 Enhanced Measurement ("page changes based on browser history") for page views; never also send manual `page_view` events (double counting).
- **Conversions**: fire named events on real actions (`booking_click`, `generate_lead`, `sign_up`, `purchase`) with a `source` param for which CTA was used. Thank-you page fires `generate_lead`.
- **Privacy page** that names analytics, hosting and third parties, linked in the footer. EU visitors: mention rights; add a consent banner if the project sets non-essential cookies for EU-targeted traffic.

- **AI traffic**: in GA4, group visits whose source is `chatgpt.com`, `claude.ai`, `perplexity.ai`, `gemini.google.com` or `copilot.microsoft.com`. Treat it as a minimum, since many AI apps hide where a click came from. Crawler visits don't run JavaScript, so counting them needs server or edge logs. Name any new tracking in the privacy page.

## 6. Verify

Build, then run the audit (fails on errors):

```bash
node <this-skill-folder>/scripts/audit.mjs <build-dir> --site https://<canonical-domain>
```

After deploy, check the live site as a crawler sees it, without JavaScript. It takes several sites at once:

```bash
node <this-skill-folder>/scripts/live.mjs https://<domain> [https://<another-site> ...]
```

Fix every error and explain any warning you leave. A clean result means the site can be found and read. It doesn't mean it will be recommended.

Wire the audit into the build script (`&& node .../audit.mjs dist --site ...`) or copy it with `robots.mjs` into the repo's `scripts/` so CI fails on SEO regressions.

## 7. Measure recommendations monthly

- Ask each question from step A in ChatGPT, Claude, Gemini, Perplexity and Google, in fresh chats with memory off, at least five times each. Record **how often** the project is named, who else is, and which pages are cited. Position in the list is close to random, so ignore it.
- One run proves nothing. Compare monthly rates, and don't claim a win from a small change.
- If you can't open an assistant, give the user the questions and a table to fill in. Never make up results.
- Search Console: Performance, then Generative AI, shows impressions in Google's AI answers. Bing Webmaster Tools: AI Performance shows citations and the phrases behind them.
- Then fix the weakest step: not read, go to section 3. Read but not matched, sharpen the page. Matched but not named, work on G.

## 8. Hand the user an exact to-do list

Only what they must do themselves, with exact URLs and values:

1. Search Console: Domain property → DNS verify → submit `https://<domain>/sitemap.xml` → Request indexing for key pages.
2. Bing Webmaster Tools: import from Search Console (feeds Copilot and is one of several sources for ChatGPT).
3. GA4: confirm Enhanced Measurement is on; mark conversion events as key events after they first fire.
4. Hosting: set primary domain; 308 other hosts to it.
5. Profiles: paste-ready bio/headline for LinkedIn, GitHub, X and Substack using the same wording and a site link.
6. Ongoing: one new honest mention elsewhere per month, ideally from the list in step G; a monthly run of section 7; a monthly Search Console review (high impressions, low CTR → rewrite the title or improve the page); a useful post each week if the user wants to write.
