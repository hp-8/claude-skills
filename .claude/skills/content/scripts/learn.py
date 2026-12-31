#!/usr/bin/env python3
"""Compare posts with your own normal. Usage: learn.py posts.csv"""
import csv
import sys
from collections import defaultdict
from statistics import median

EXTRAS = ("likes", "comments", "shares", "saves", "follows", "leads")
ENOUGH = 5  # posts on a platform before its middle means anything
GROUP = 3  # posts in a group before it is worth a mention


def number(v):
    v = (v or "").strip().replace(",", "").lower()
    if not v:
        return 0.0
    scale = {"k": 1e3, "m": 1e6}.get(v[-1], 1)
    try:
        return float(v[:-1] if scale > 1 else v) * scale
    except ValueError:
        return 0.0


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    with open(sys.argv[1], newline="", encoding="utf-8-sig") as f:
        rows = [{(k or "").strip().lower(): (v or "").strip() if isinstance(v, str) else "" for k, v in r.items()} for r in csv.DictReader(f)]
    if not rows or not {"platform", "views"} <= rows[0].keys():
        sys.exit("Need a file with at least the columns: platform, views")
    for r in rows:
        r["views"] = number(r["views"])
        for e in EXTRAS:
            r[e] = number(r.get(e))

    by_platform = defaultdict(list)
    for r in rows:
        by_platform[r["platform"].lower()].append(r)

    for name, posts in sorted(by_platform.items()):
        mid = median(p["views"] for p in posts)
        print(f"\n{name.upper()}: {len(posts)} posts, your middle is {mid:,.0f} views")
        if mid == 0:
            print("  No views recorded, nothing to compare.")
            continue
        if len(posts) < ENOUGH:
            print(f"  Too few to judge. Post at least {ENOUGH} first.")
        for p in posts:
            p["times"] = p["views"] / mid
        best = [p for p in sorted(posts, key=lambda p: -p["times"]) if p["times"] >= 2][:3]
        for p in best:
            what = p.get("hook") or p.get("topic") or p.get("date") or "untitled"
            sent = f", sent or shared by {p['shares'] / p['views']:.1%} of views" if p["shares"] and p["views"] else ""
            print(f"  {p['times']:.1f}x normal: {what}{sent}")
        for p in posts:
            if p["leads"]:
                print(f"  Brought {p['leads']:.0f} lead(s): {p.get('hook') or p.get('topic') or p.get('date')} ({p['times']:.1f}x normal views)")
        for key in ("format", "topic", "hook_type"):
            groups = defaultdict(list)
            for p in posts:
                if p.get(key):
                    groups[p[key].lower()].append(p["times"])
            ranked = sorted(((median(v), k, len(v)) for k, v in groups.items() if len(v) >= GROUP), reverse=True)
            if len(ranked) > 1:
                print(f"  By {key.replace('_', ' ')}: " + ", ".join(f"{k} {t:.1f}x ({n})" for t, k, n in ranked))
    print("\nA pattern here is a reason to test, not proof. Leads matter more than views.")


main()
