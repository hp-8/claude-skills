#!/usr/bin/env python3
"""Sums for the offers desk. One currency per run. Nothing is saved."""
import argparse


def money(x):
    return f"{x:,.0f}"


def case(a):
    work_weeks = 46
    time = a.hours_week * a.hour_cost * work_weeks
    deals = a.lost_deals_month * a.deal_profit * 12
    errors = a.errors_month * 12
    total = time + deals + errors
    if total <= 0:
        raise SystemExit("Nothing to work with. Get at least one of: hours, lost deals, errors.")
    share = a.sure / 100
    likely, cautious = total * share, total * share * 0.6
    running = a.running * 12
    print(f"Problem costs per year:   {money(total)}")
    print(f"  time {money(time)} | lost deals {money(deals)} | mistakes {money(errors)}")
    print(f"We expect to remove {a.sure:.0f}%:  {money(likely)} a year")
    print(f"Cautious (40% less):      {money(cautious)} a year")
    if time and time / total > 0.7:
        print("Note: mostly saved time. That is only money if the hours get used. Ask what for.")
    if a.sure > 80:
        print("Note: above 80% is a promise few systems keep. Prove it in a trial first.")
    if a.price:
        for name, value in (("likely", likely), ("cautious", cautious)):
            net = value - running
            if net <= 0:
                print(f"Payback ({name}): never. Running costs eat the benefit.")
            else:
                print(f"Payback ({name}): {a.price / net * 12:.1f} months")
        net = cautious - running
        months = a.price / net * 12 if net > 0 else float("inf")
        verdict = "easy to sign" if months <= 6 else "reasonable" if months <= 12 else "hard to justify, shrink it or add proof" if months <= 18 else "don't sell this as it is"
        print(f"Verdict on the cautious number: {verdict}")
    elif cautious > running:
        print(f"Highest price that pays back in 12 months, cautiously: {money(cautious - running)}")


def raise_(a):
    margin = a.price - a.cost
    if margin <= 0:
        raise SystemExit("You lose money on each sale today. Fix that before anything else.")
    extra = a.price * a.up / 100
    print(f"New price: {money(a.price + extra)} (was {money(a.price)})")
    print(f"Profit per sale: {money(margin + extra)} (was {money(margin)})")
    print(f"You could lose {extra / (margin + extra) * 100:.0f}% of clients and still earn the same.")


def ladder(a):
    later = a.close / 100 * (a.build + a.monthly * a.months)
    print(f"One paid first step is worth, on average: {money(a.first + later)}")
    print(f"  first step {money(a.first)} | build {money(a.close / 100 * a.build)} | ongoing {money(a.close / 100 * a.monthly * a.months)}")
    print("This is income, not profit. The close rate means little until about 20 first steps are done.")


def positive(v):
    x = float(v)
    if x < 0:
        raise argparse.ArgumentTypeError("must not be negative")
    return x


def percent(v):
    x = positive(v)
    if x > 100:
        raise argparse.ArgumentTypeError("must be 100 or less")
    return x


p = argparse.ArgumentParser(description=__doc__)
s = p.add_subparsers(dest="cmd", required=True)
c = s.add_parser("case", help="what a problem costs and what fixing it supports")
for flag in ("hours-week", "hour-cost", "lost-deals-month", "deal-profit", "errors-month", "price", "running"):
    c.add_argument(f"--{flag}", type=positive, default=0)
c.add_argument("--sure", type=percent, default=50, help="share of the problem we expect to remove")
c.set_defaults(run=case)
r = s.add_parser("raise", help="how many clients a price rise can lose")
for flag in ("price", "cost", "up"):
    r.add_argument(f"--{flag}", type=positive, required=True)
r.set_defaults(run=raise_)
l = s.add_parser("ladder", help="average income from one paid first step")
for flag in ("first", "build"):
    l.add_argument(f"--{flag}", type=positive, required=True)
l.add_argument("--close", type=percent, required=True)
for flag in ("monthly", "months"):
    l.add_argument(f"--{flag}", type=positive, default=0)
l.set_defaults(run=ladder)
a = p.parse_args()
a.run(a)
