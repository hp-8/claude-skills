// Longest matching rule wins; a bot uses its own group, else "*".
export function allowed(txt, bot, path) {
  const groups = [];
  let g, inRules = true;
  for (const raw of txt.split(/\r?\n/)) {
    const m = raw.replace(/#.*/, "").match(/^\s*([a-z-]+)\s*:\s*(.*?)\s*$/i);
    if (!m) continue;
    const k = m[1].toLowerCase();
    if (k === "user-agent") {
      if (inRules) { groups.push((g = { ua: [], rules: [] })); inRules = false; }
      g.ua.push(m[2].toLowerCase());
    } else if ((k === "allow" || k === "disallow") && g) { inRules = true; if (m[2]) g.rules.push([k === "allow", m[2]]); }
  }
  const own = groups.filter((x) => x.ua.includes(bot.toLowerCase()));
  const rules = (own.length ? own : groups.filter((x) => x.ua.includes("*"))).flatMap((x) => x.rules);
  let best = [true, ""];
  for (const [ok, p] of rules) {
    const re = new RegExp("^" + p.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\\\$$/, "$"));
    if (re.test(path) && (p.length > best[1].length || (p.length === best[1].length && ok))) best = [ok, p];
  }
  return best[0];
}
