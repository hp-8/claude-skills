#!/usr/bin/env node
// SEO/AEO audit of a built static site. Exits 1 on errors.
// Usage: node audit.mjs <build-dir> [--site https://example.com]
import fs from "node:fs";
import path from "node:path";
import { allowed } from "./robots.mjs";

const args = process.argv.slice(2);
const dir = args.find((a) => !a.startsWith("--"));
const site = ((args.includes("--site") && args[args.indexOf("--site") + 1]) || "").replace(/\/$/, "");
if (!dir || !fs.existsSync(dir)) {
  console.error("usage: node audit.mjs <build-dir> [--site https://example.com]");
  process.exit(2);
}

const errors = [];
const warns = [];
const err = (f, m) => errors.push(`${f}: ${m}`);
const warn = (f, m) => warns.push(`${f}: ${m}`);

const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(d, e.name);
    return e.isDirectory() ? walk(p) : e.name.endsWith(".html") ? [p] : [];
  });

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const meta = (html, attr, key) => {
  const m = html.match(new RegExp(`<meta[^>]*${attr}="${key}"[^>]*>`, "i"));
  const c = m && m[0].match(/content="([^"]*)"/i);
  return c ? decode(c[1]) : null;
};

const titles = new Map();
const descs = new Map();
const noindexUrls = new Set();

for (const file of walk(dir)) {
  const rel = path.relative(dir, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");
  const is404 = /(^|\/)404(\.html|\/index\.html)$/.test(rel);
  const robots = meta(html, "name", "robots") || "";
  const noindex = /noindex/i.test(robots);

  const title = decode((html.match(/<title>([^<]*)<\/title>/i) || [])[1] || "").trim();
  if (!title) err(rel, "missing <title>");
  else {
    if (title.length > 70) err(rel, `title ${title.length} chars (>70): ${title}`);
    else if (title.length > 60) warn(rel, `title ${title.length} chars (>60 may truncate)`);
    if (!noindex) titles.set(title, [...(titles.get(title) || []), rel]);
  }

  const desc = meta(html, "name", "description");
  if (!desc) err(rel, "missing meta description");
  else {
    if (desc.length > 160) warn(rel, `description ${desc.length} chars (>160)`);
    if (desc.length < 50 && !noindex) warn(rel, `description ${desc.length} chars (<50)`);
    if (!noindex) descs.set(desc, [...(descs.get(desc) || []), rel]);
  }

  const body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/i) || [])[1] || "";
  const h1s = (body.match(/<h1[\s>]/gi) || []).length;
  if (h1s === 0) err(rel, "no <h1> in body (content not prerendered?)");
  if (h1s > 1) warn(rel, `${h1s} <h1> tags`);
  const text = body.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (text.length < 200) err(rel, `only ${text.length} chars of body text (client-rendered only?)`);

  const canon = (html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/i) || [])[1];
  if (!canon && !is404) err(rel, "missing canonical");
  if (canon && site && !canon.startsWith(site)) err(rel, `canonical ${canon} not on ${site}`);
  if (noindex && canon) noindexUrls.add(canon);

  for (const [attr, key] of [["property", "og:title"], ["property", "og:description"], ["property", "og:image"], ["name", "twitter:card"]])
    if (!meta(html, attr, key)) warn(rel, `missing ${key}`);
  const ogImg = meta(html, "property", "og:image");
  if (ogImg && site && ogImg.startsWith(site)) {
    const local = path.join(dir, decodeURI(ogImg.slice(site.length)));
    if (!fs.existsSync(local)) err(rel, `og:image not found in build: ${ogImg}`);
  }

  for (const [, json] of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      JSON.parse(json);
    } catch {
      err(rel, "invalid JSON-LD");
    }
  }
  if (!/application\/ld\+json/i.test(html) && !noindex) warn(rel, "no JSON-LD structured data");

  for (const [img] of body.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt=/i.test(img)) err(rel, `<img> without alt: ${img.slice(0, 80)}`);
  }
  if (!/<html[^>]*\blang=/i.test(html)) warn(rel, "missing <html lang>");
}

for (const [t, files] of titles) if (files.length > 1) err(files.join(", "), `duplicate title: ${t}`);
for (const [d, files] of descs) if (files.length > 1) warn(files.join(", "), `duplicate description: ${d.slice(0, 60)}…`);

const robotsPath = path.join(dir, "robots.txt");
if (!fs.existsSync(robotsPath)) err("robots.txt", "missing");
else {
  const r = fs.readFileSync(robotsPath, "utf8");
  if (!/^sitemap:/im.test(r)) err("robots.txt", "no Sitemap: line");
  if (/^disallow:\s*\/\s*$/im.test(r)) warn("robots.txt", "contains 'Disallow: /' (check it is not blocking everything)");
  for (const bot of ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Google-Extended"])
    if (!allowed(r, bot, "/")) err("robots.txt", `blocks ${bot}, so the site can't appear in its answers`);
  for (const bot of ["GPTBot", "ClaudeBot"]) if (!allowed(r, bot, "/")) warn("robots.txt", `blocks ${bot} (training); fine if chosen on purpose`);
  for (const u of noindexUrls) if (!allowed(r, "Googlebot", new URL(u).pathname)) err("robots.txt", `blocks ${u}, so crawlers never see its noindex tag; allow it`);
}

const smPath = path.join(dir, "sitemap.xml");
if (!fs.existsSync(smPath)) err("sitemap.xml", "missing");
else {
  const locs = [...fs.readFileSync(smPath, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (!locs.length) err("sitemap.xml", "no <loc> entries");
  const mods = [...fs.readFileSync(smPath, "utf8").matchAll(/<lastmod>([^<]+)/g)].map((m) => m[1].slice(0, 10));
  if (!mods.length) warn("sitemap.xml", "no lastmod dates");
  else if (mods.length > 3 && new Set(mods).size === 1) warn("sitemap.xml", `every page is dated ${mods[0]}; use real change dates, not the build date`);
  for (const l of locs) {
    if (site && !l.startsWith(site)) err("sitemap.xml", `${l} not on ${site}`);
    if (noindexUrls.has(l)) err("sitemap.xml", `${l} is noindex but listed`);
  }
}

for (const w of warns) console.log(`warn   ${w}`);
for (const e of errors) console.log(`ERROR  ${e}`);
console.log(`\n${errors.length} errors, ${warns.length} warnings`);
process.exit(errors.length ? 1 : 0);
