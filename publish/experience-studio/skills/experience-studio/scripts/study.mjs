#!/usr/bin/env node
// Look closely at a reference. Saves stills and facts to a private folder, never to the repo.
//   node study.mjs https://site.com --out /tmp/ref/site
//   node study.mjs recording.mp4 --out /tmp/ref/flow      (needs ffmpeg)
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, resolve } from 'node:path';

const args = process.argv.slice(2);
const target = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--out');
const oi = args.indexOf('--out');
if (!target || oi < 0 || !args[oi + 1]) { console.error('Usage: study.mjs <url or video> --out <folder>'); process.exit(2); }
const out = resolve(args[oi + 1]);
mkdirSync(out, { recursive: true });

if (!/^https?:\/\//.test(target)) {
  if (!existsSync(target)) { console.error('No such file: ' + target); process.exit(2); }
  // Two frames a second, numbered left to right, 12 to a sheet.
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', resolve(target), '-vf', 'fps=2,scale=480:-2,tile=4x3', '-frames:v', '10', join(out, 'sheet-%02d.png')], { encoding: 'utf8' });
  if (r.error || r.status) { console.error('ffmpeg failed: ' + (r.error?.message || r.stderr)); process.exit(1); }
  console.log(`Sheets saved in ${out}. Each frame is 0.5s apart. Only the first 60 seconds are covered.`);
  process.exit(0);
}

let chromium;
const req = createRequire(import.meta.url);
for (const p of ['playwright', join(process.cwd(), 'node_modules/playwright'), '/opt/node22/lib/node_modules/playwright']) {
  try { ({ chromium } = req(p)); break; } catch { /* try the next place */ }
}
if (!chromium) { console.error('Playwright is needed: npm i -D playwright'); process.exit(1); }

const browser = await chromium.launch();
const facts = { url: target, looked: new Date().toISOString().slice(0, 10), problems: [] };

async function open(name, viewport, mobile) {
  const ctx = await browser.newContext({ viewport, isMobile: mobile, hasTouch: mobile });
  const page = await ctx.newPage();
  let bytes = 0;
  page.on('response', r => { bytes += Number(r.headers()['content-length'] || 0); });
  try {
    const res = await page.goto(target, { waitUntil: 'commit', timeout: 25000 });
    if (!res || res.status() >= 400) facts.problems.push(`${name}: answered ${res?.status()}`);
    // The opening, as it plays.
    let t = 0;
    for (const at of mobile ? [4000] : [400, 1200, 2500, 5000]) {
      await page.waitForTimeout(at - t); t = at;
      await page.screenshot({ path: join(out, `${name}-open-${at}ms.png`), timeout: 15000 });
    }
    // Then down the page with a real wheel, so scroll effects run.
    for (let i = 1; i <= (mobile ? 2 : 6); i++) {
      if (mobile) await page.evaluate(h => window.scrollBy(0, h), viewport.height);
      else { await page.mouse.move(viewport.width / 2, viewport.height / 2); await page.mouse.wheel(0, viewport.height * 0.9); }
      await page.waitForTimeout(900);
      await page.screenshot({ path: join(out, `${name}-scroll-${i}.png`), timeout: 15000 });
    }
    return { page, ctx, bytes: () => bytes };
  } catch (e) {
    facts.problems.push(`${name}: ${e.message.split('\n')[0]}`);
    return { page, ctx, bytes: () => bytes };
  }
}

async function desktop() {
  const { page, ctx, bytes } = await open('desktop', { width: 1440, height: 900 }, false);
  if (/^(about|chrome-error):/.test(page.url())) return ctx.close();
  try {
    Object.assign(facts, await page.evaluate(() => {
      const count = m => [...m].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => `${k} (${v})`);
      const fonts = new Map(), sizes = new Map(), colours = new Map(), grounds = new Map(), moves = new Map();
      const add = (m, k, n = 1) => m.set(k, (m.get(k) || 0) + n);
      for (const el of [...document.querySelectorAll('body, body *')].slice(0, 6000)) {
        const s = getComputedStyle(el);
        const text = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.data.trim()).join('');
        if (text) { add(fonts, s.fontFamily.split(',')[0], text.length); add(sizes, s.fontSize, text.length); add(colours, s.color, text.length); }
        if (!/, 0\)$|transparent/.test(s.backgroundColor)) add(grounds, s.backgroundColor, Math.round(el.clientWidth * el.clientHeight / 1000));
        if (s.transitionDuration.split(',').some(d => parseFloat(d) > 0)) add(moves, `${s.transitionDuration.split(',')[0]} ${s.transitionTimingFunction.split(/,(?![^(]*\))/)[0]}`);
      }
      return {
        title: document.title,
        description: document.querySelector('meta[name=description]')?.content,
        headings: [...document.querySelectorAll('h1,h2')].slice(0, 15).map(h => `${h.tagName} ${getComputedStyle(h).fontSize}: ${h.innerText.trim().replace(/\s+/g, ' ').slice(0, 120)}`),
        actions: [...new Set([...document.querySelectorAll('a,button')].map(a => a.innerText.trim().replace(/\s+/g, ' ')).filter(x => x && x.length < 40))].slice(0, 25),
        fonts: count(fonts), textSizes: count(sizes), textColours: count(colours), backgrounds: count(grounds), transitions: count(moves),
        canvas: document.querySelectorAll('canvas').length, video: document.querySelectorAll('video').length,
        screensTall: +(document.documentElement.scrollHeight / innerHeight).toFixed(1),
      };
    }));
    facts.megabytesAtLeast = +(bytes() / 1e6).toFixed(1);
  } catch (e) { facts.problems.push('facts: ' + e.message.split('\n')[0]); }
  await ctx.close();
}
const phone = async () => { const { ctx } = await open('phone', { width: 390, height: 844 }, true); await ctx.close(); };

await Promise.all([desktop(), phone()]);
await browser.close();
writeFileSync(join(out, 'facts.json'), JSON.stringify(facts, null, 2));
console.log(JSON.stringify(facts, null, 1));
console.log(`\nStills saved in ${out}. Look at them. Facts alone are not a study.`);
process.exit(facts.title === undefined ? 1 : 0);
