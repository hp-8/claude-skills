# How AI engines choose what to recommend

Last checked: 30 December 2026. This changes every few months. If the date is over three months old, recheck the claims that matter before relying on them, and update this file.

Confidence: **Official** = the company's own documentation. **Study** = measured by a third party, often a vendor selling AI visibility tools, and usually correlation only. **Ours** = seen on Harsh's own projects. Most official Google, OpenAI and Perplexity points here were read through search summaries, not the pages themselves, so open the linked page before making a big decision on one.

## What decides it

An assistant answers "best X for Y" in two ways: from what it learned in training, and by searching at that moment. Search is the one we can move quickly. It tends to build a shortlist from pages about the category, then check each name on its own site.

So there are three jobs, in this order:

1. **Can be read.** Crawlers get the full text without JavaScript, and nothing blocks them. Without this nothing else counts. It earns eligibility, not recommendations.
2. **Clearly fits the question.** The site says exactly who it is for, what it does, where, and what proves it.
3. **Others say so.** Independent pages name it for that need. This is the biggest lever and can't be done in code.

| Finding | Confidence |
|---|---|
| Web mentions of a brand tracked AI visibility far more closely than backlinks did (0.66 against 0.22, 75,000 brands, Ahrefs) | Study |
| Appearing in category lists (0.64) and on Reddit (0.57) tracked ChatGPT mentions more than having your own site cited (0.46). Only 95 B2B software brands (Position Digital) | Study |
| Studies disagree about own sites, lists and Reddit. It varies by category, so check the real answers for each project | Study |
| Lists change almost every time: under a 1 in 100 chance of the same list twice (SparkToro, about 3,000 runs) | Study |
| Pages with cited sources, statistics and quotes were 30 to 40% more visible in AI answers (Princeton GEO paper) | Study |

## Each engine

| Engine | Where results come from | What to do |
|---|---|---|
| Google AI Overviews and AI Mode | Google's normal index and ranking. No special markup or files needed (Official) | Ordinary SEO, original content, page indexed and allowed to show a snippet |
| Gemini app | Google Search grounding, controlled by the `Google-Extended` token (Official) | Same, and don't block `Google-Extended` |
| ChatGPT | A mix: its own index, scraped Google results, Bing and others. The mix differs between free and paid (Study, Peec AI, September 2026; OpenAI hasn't confirmed it) | Allow `OAI-SearchBot`. Be indexed in Google **and** Bing |
| Claude | Its own search crawler plus live page visits (Official) | Allow `Claude-SearchBot` and `Claude-User` |
| Perplexity | `PerplexityBot` index plus live visits | Allow `PerplexityBot` |
| Copilot | Bing | Bing Webmaster Tools and IndexNow |

**Corrected:** "ChatGPT search runs mostly on Bing" was our advice in December 2026. Newer evidence says otherwise: one test found only 1.5% of pages from ChatGPT's own index in Bing's top 20. Bing still matters, but it isn't the shortcut.

## Crawlers

| For search and live answers: always allow | For training: allow by default, owner's choice |
|---|---|
| `Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User` | `GPTBot`, `ClaudeBot`, `Applebot-Extended`, `CCBot` |

`Google-Extended` covers both Gemini training and Gemini app answers, so keep it allowed. It doesn't affect Google Search or AI Overviews.

Allowing training bots helps a new name become known to future models, slowly and with no guarantee. A firewall, CDN bot protection or `X-Robots-Tag` can block crawlers even when robots.txt is perfect, so test the live site.

## Things that sound good and don't do much

- **llms.txt:** Google says it ignores it, and there is no public proof that ChatGPT, Claude or Gemini use it to answer people. Coding agents and developer tools do read it. Ship it because it is cheap, generate it from the site's own data, and never sell it as the fix.
- **Special AI schema, splitting text into tiny chunks, or rewriting pages "for AI":** Google says none are needed.
- **FAQ schema:** Google stopped showing FAQ results in May 2026. It is still valid and harmless. The visible questions and answers are what matter.
- **Changing dates without changing content:** Google learns to ignore it.

## Never do

These risk the domain and Harsh's name. Google's spam rules now cover AI Overviews and AI Mode too.

- Fake reviews, planted Reddit posts, paid mentions passed off as independent, or posting without saying you made it.
- "Best X" lists on our own site that put ourselves first as if neutral. An honest comparison that says who made it and when a rival is better is fine.
- Dozens of near identical pages for cities, jobs or keywords.
- Hidden text or instructions aimed at AI models.
- Invented numbers, clients or awards. AI repeats them under Harsh's name.

## Sources

[Google's AI guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies), [OpenAI crawlers](https://developers.openai.com/api/docs/bots), [Anthropic crawlers](https://support.claude.com/en/articles/8896518), [Peec AI on ChatGPT's index](https://peec.ai/blog/chatgpt-built-its-own-search-index), [Search Engine Land on ChatGPT retrieval](https://searchengineland.com/chatgpt-retrieval-stack-index-cache-pages-485036), [Position Digital study](https://www.position.digital/blog/chatgpt-ranking-factors/), [SparkToro study coverage](https://searchengineland.com/ai-recommendation-lists-rarely-repeat-study-468076), [Google's AI report](https://support.google.com/webmasters/answer/16984139), [Bing AI Performance](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview), [end of FAQ results](https://searchengineland.com/google-to-no-longer-support-faq-rich-results-476957).
