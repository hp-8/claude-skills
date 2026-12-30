#!/usr/bin/env python3
"""Small, checkable sums for the treasurer skill. One currency per run. Saves nothing."""
import argparse
from datetime import date


def num(s):
    v = float(s.replace(",", ""))
    if not 0 <= v < float("inf"):
        raise argparse.ArgumentTypeError("must be zero or more")
    return v


def f(x):
    return f"{x:,.2f}"


p = argparse.ArgumentParser(description=__doc__)
s = p.add_subparsers(dest="cmd", required=True)
q = s.add_parser("quote", help="price floor and target")
q.add_argument("--hours", type=num, required=True, help="every hour, not only building")
q.add_argument("--rate", type=num, required=True, help="what one hour costs the business")
q.add_argument("--costs", type=num, default=0, help="tools, API use, contractors, fees")
q.add_argument("--buffer", type=num, default=30, help="percent added to hours and costs")
q.add_argument("--margin", type=num, default=30, help="profit as a percent of the price")
r = s.add_parser("runway", help="months of cash left")
r.add_argument("--cash", type=num, required=True, help="less tax owed")
r.add_argument("--monthly-out", type=num, required=True, help="business costs plus owner pay")
r.add_argument("--sure-in", type=num, default=0, help="signed monthly income")
r.add_argument("--likely-in", type=num, default=0, help="extra, not signed")
m = s.add_parser("month", help="profit for a month")
m.add_argument("--in", dest="inn", type=num, required=True, help="income for the month")
m.add_argument("--direct", type=num, default=0, help="costs of doing the work")
m.add_argument("--fixed", type=num, default=0, help="costs that come anyway")
m.add_argument("--owner", type=num, default=0, help="owner pay")
m.add_argument("--biggest-client", type=num, default=0)
l = s.add_parser("late", help="days overdue")
l.add_argument("--amount", type=num, required=True)
l.add_argument("--due", type=date.fromisoformat, required=True)
l.add_argument("--today", type=date.fromisoformat, default=date.today())
a = p.parse_args()

if a.cmd == "quote":
    if a.margin >= 100:
        p.error("margin must be under 100")
    base = a.hours * a.rate + a.costs
    floor = base * (1 + a.buffer / 100)
    target = floor / (1 - a.margin / 100)
    print(f"Expected cost      {f(base)}")
    print(f"Floor (private)    {f(floor)}   with a {a.buffer:g}% buffer")
    print(f"Target price       {f(target)}   {a.margin:g}% profit if the whole buffer is used")
    if target:
        print(f"Profit if on plan  {f(target - base)}   {100 * (target - base) / target:.0f}% of the price")
    if a.rate:
        print(f"Hours before a loss {(target - a.costs) / a.rate:.0f}   planned {a.hours:g}")
elif a.cmd == "runway":
    for name, inc in (("Signed money only", a.sure_in), ("If likely money comes too", a.sure_in + a.likely_in)):
        burn = a.monthly_out - inc
        print(f"{name}: " + (f"{a.cash / burn:.1f} months, using {f(burn)} a month" if burn > 0
                             else f"not shrinking, {f(abs(burn))} spare a month"))
elif a.cmd == "month":
    gross = a.inn - a.direct
    profit = gross - a.fixed - a.owner
    if a.biggest_client > a.inn:
        p.error("biggest client can't be more than total income")
    pc = (lambda x: f"{100 * x / a.inn:.0f}% of income") if a.inn else (lambda x: "no income")
    print(f"After direct costs  {f(gross)}   {pc(gross)}")
    print(f"Profit after owner  {f(profit)}   {pc(profit)}, before tax")
    if a.biggest_client:
        print(f"Biggest client      {pc(a.biggest_client)}")
else:
    d = (a.today - a.due).days
    print(f"{f(a.amount)}: " + (f"{d} days late" if d > 0 else "due today" if d == 0 else f"due in {-d} days"))
