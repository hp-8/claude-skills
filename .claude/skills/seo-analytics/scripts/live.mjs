#!/usr/bin/env node
// Checks a live site the way search and AI crawlers see it: no JavaScript. Read only.
// Usage: node live.mjs https://example.com [more sites...]   Needs curl.
import { execFile } from "node:child_process";
import { allowed } from "./robots.mjs";

const SEARCH = ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Google-Extended"];
const TRAIN = ["GPTBot", "ClaudeBot"];
const MAX = 40;

const get = (url, ua = "Mozilla/5.0 (compatible; site-check)") =>
  new Promise((done) =>
    execFile("curl", ["-sSL", "--compressed", "-m", "25", "-A", ua, "-D", "-", "-o", "-", "-w", "\n@@%{http_code} %{num_redirects} %{url_effective}", "--", url], { maxBuffer: 3e7 }, (e, out = "") => {
      const m = out.match(/\n@@(\d+) (\d+) (.*)$/);
      let rest = m ? out.slice(0, m.index) : "";
      let head = "";
      for (let h; (h = rest.match(/^HTTP\/[\s\S]*?\r?\n\r?\n/)); rest = rest.slice(h[0].length)) head = h[0];
      done({ code: m ? +m[1] : 0, hops: m ? +m[2] : 0, url: m ? m[3] : url, head, body: rest, error: e?.message.split("\n").pop() });
    }));

const textOf = (h) => h.replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1>/gi, "").replace(/^[\s\S]*?<body[^>]*>/i, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

async function check(input) {
  const errs = [], warns = [], ok = [];
  const home = await get(input);
  if (!home.code) return { input, errs: [`could not connect: ${home.error}`], warns, ok };
  const origin = new URL(home.url).origin;
  if (home.hops) warns.push(`redirects to ${home.url}; use that address everywhere`);

  const [rb, sm, ll, gone, asBot] = await Promise.all([
    get(origin + "/robots.txt"), get(origin + "/sitemap.xml"), get(origin + "/llms.txt"),
    get(origin + "/no-such-page-check-404"), get(home.url, "Mozilla/5.0 (compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot)"),
  ]);
  const isHtml = (r) => /^\s*<(!doctype|html)/i.test(r.body);
  const robots = rb.code === 200 && !isHtml(rb) ? rb.body : "";
  if (!robots) warns.push("no robots.txt (crawlers may read everything, but there is no Sitemap line)");
  else {
    if (!/^\s*sitemap:/im.test(robots)) warns.push("robots.txt has no Sitemap line");
    for (const b of SEARCH) if (!allowed(robots, b, "/")) errs.push(`robots.txt blocks ${b}`);
    for (const b of TRAIN) if (!allowed(robots, b, "/")) warns.push(`robots.txt blocks ${b} (training); fine if chosen on purpose`);
  }
  if (gone.code === 200) errs.push("unknown pages return 200 instead of 404");
  if (asBot.code !== home.code) warns.push(`a crawler name gets HTTP ${asBot.code} while a browser gets ${home.code}; check the firewall (this test can't prove real crawlers are blocked)`);
  if (ll.code !== 200 || isHtml(ll)) warns.push("no llms.txt (optional)");

  let urls = [];
  if (sm.code !== 200 || isHtml(sm)) warns.push("no sitemap.xml (needed once there is more than one page)");
  else {
    if (/<sitemapindex/i.test(sm.body)) warns.push("sitemap is an index; its child sitemaps were not checked");
    else urls = [...sm.body.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, "&"));
    const mods = [...sm.body.matchAll(/<lastmod>([^<]+)/g)].map((m) => m[1].slice(0, 10));
    if (urls.length && !mods.length) warns.push("sitemap has no lastmod dates");
    if (mods.length > 3 && new Set(mods).size === 1) warns.push(`every sitemap date is ${mods[0]}; use real change dates, not the deploy date`);
  }
  const off = urls.filter((u) => !u.startsWith(origin + "/") && u !== origin);
  if (off.length) errs.push(`${off.length} sitemap URLs are not on ${origin}, e.g. ${off[0]}`);
  const list = [...new Set([home.url, ...urls.filter((u) => !off.includes(u)).map((u) => new URL(u).href)])];
  if (list.length > MAX) warns.push(`checked ${MAX} of ${list.length} pages`);

  const pages = [];
  for (let i = 0; i < Math.min(list.length, MAX); i += 8)
    pages.push(...(await Promise.all(list.slice(i, Math.min(i + 8, MAX)).map((u) => (u === home.url ? home : get(u))))));
  const titles = new Map();
  pages.forEach((p, i) => {
    const at = new URL(list[i]).pathname, h = p.body;
    if (p.code !== 200) return errs.push(`${at} returns HTTP ${p.code}`);
    if (p.hops && i) warns.push(`${at} in the sitemap redirects`);
    const words = textOf(h).split(" ").filter(Boolean).length;
    if (words < 50) errs.push(`${at} has only ${words} words without JavaScript; most AI crawlers see almost nothing`);
    else if (words < 150) warns.push(`${at} has only ${words} words without JavaScript`);
    const tag = (h.match(/<meta[^>]*name=["']robots["'][^>]*>/i) || [""])[0] + (p.head.match(/^x-robots-tag:.*$/gim) || []).join(" ");
    if (/noindex/i.test(tag)) errs.push(`${at} is noindex`);
    if (/nosnippet|max-snippet:\s*0\b/i.test(tag)) errs.push(`${at} blocks snippets, which keeps it out of Google's AI answers`);
    if (robots && !allowed(robots, "Googlebot", at)) errs.push(`${at} is in the sitemap but blocked by robots.txt`);
    const title = (h.match(/<title[^>]*>([^<]*)/i) || [])[1]?.trim();
    if (!title) errs.push(`${at} has no title`);
    else titles.set(title, [...(titles.get(title) || []), at]);
    if (!/<meta[^>]*name=["']description["']/i.test(h)) warns.push(`${at} has no meta description`);
    const c = (h.match(/<link[^>]*rel=["']canonical["'][^>]*>/i) || [""])[0].match(/href=["']([^"']+)/i)?.[1];
    if (!c) warns.push(`${at} has no canonical`);
    else if (new URL(c, p.url).href.replace(/\/$/, "") !== p.url.replace(/[?#].*$/, "").replace(/\/$/, "")) warns.push(`${at} canonical points to ${c}`);
    if (!/<h1[\s>]/i.test(h)) warns.push(`${at} has no h1 without JavaScript`);
    if (!/application\/ld\+json/i.test(h)) warns.push(`${at} has no structured data`);
  });
  for (const [t, a] of titles) if (a.length > 1) errs.push(`same title on ${a.join(", ")}: ${t}`);
  ok.push(`${pages.length} pages read, homepage ${textOf(home.body).split(" ").length} words without JavaScript`);
  return { input, errs, warns, ok };
}

const sites = process.argv.slice(2);
if (!sites.length) { console.error("usage: node live.mjs https://example.com [more sites...]"); process.exit(2); }
let bad = 0;
for (const r of await Promise.all(sites.map((s) => check(/^https?:/.test(s) ? s : "https://" + s)))) {
  console.log(`\n${r.input}`);
  r.ok.forEach((x) => console.log(`  ok     ${x}`));
  r.errs.forEach((x) => console.log(`  ERROR  ${x}`));
  r.warns.forEach((x) => console.log(`  warn   ${x}`));
  bad += r.errs.length;
}
console.log(`\n${bad} errors`);
process.exit(bad ? 1 : 0);
