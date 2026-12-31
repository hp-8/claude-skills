# Working out value and price

## 1. Get their numbers

Ask, don't tell. Four places money hides:

| Where | Ask |
|---|---|
| Time | "Who does this, how many hours a week, and what else would they do?" |
| Lost sales | "How many enquiries go cold or get answered late?" |
| Mistakes | "What did the last wrong one cost to put right?" |
| Growth | "If volume doubled, what would break first? Would you hire?" |

Their own guess is worth more than your research, because they already believe it. Read it back: "So roughly 15 hours a week across two people. Fair?"

## 2. Do the sums

Use the script. It cuts optimistic claims down before showing them.

```
python3 scripts/value.py case --hours-week 15 --hour-cost 30 --lost-deals-month 2 --deal-profit 800 --errors-month 200 --sure 60 --price 12000 --running 200
python3 scripts/value.py raise --price 10000 --cost 6000 --up 25
python3 scripts/value.py ladder --first 2000 --close 50 --build 18000 --monthly 1200 --months 9
```

Run it from this skill's folder. One currency at a time.

- **Hour cost** is the full cost of the person, not only salary.
- **Saved hours aren't always saved money.** If nobody leaves and nothing more gets done, the cash saved is zero. Ask what the time will be used for.
- **Lost deals** count profit, not sales.
- **`--sure`** is the share of the problem we honestly expect to remove. Start at 50 to 60. Never above 80 before a trial.

## 3. Choose the price

The floor comes from `treasurer`. The ceiling comes from the client's value. The price sits between, and moves up with proof.

A useful test for a business buyer: does it **pay for itself within a year, on the cautious number?** Within six months is easy to sign. Over eighteen, shrink the scope or walk away.

You'll see rules like "charge 10% of the value" or "always give ten times the return". They're habits of particular consultants, not laws, and we found no solid research behind them. Use payback instead. Buyers understand it, and it can be checked.

If the value is enormous and the work is small, don't jump to the ceiling. Price where they'd happily tell a friend what they paid.

## 4. Say it

Order matters: problem, cost, result, then price.

> "Quotes take about 15 hours a week and you lose a couple of jobs a month by being slow. On your numbers that's about 42,000 a year. I'd expect us to remove a bit over half, and I'd plan on less: call it 15,000. This is 12,000 to build and 200 a month to run, so even on the careful number it covers itself inside a year. If the first stage doesn't hit the test we agreed, you stop there and keep what we made."

Those are the example figures from the script above. Replace every one, and always say the careful number out loud, not only the hopeful one.

Then stop talking.

**When they compare you with someone cheaper:** "They may be right for you. Ask them what happens when it gets one wrong, who watches it in month two, and whether you can speak to a client. If the answers are good, take the cheaper one."

**When they ask for a breakdown by hours:** "I price the result, because if we're faster you shouldn't lose, and if we're slower you shouldn't pay for it. Here's what each stage gives you."

## Raising prices

**New clients:** raise after every two or three yeses, or whenever nearly all good fits say yes at once. Step up by 15 to 30%. Hormozi pushes for much bigger jumps. They work best when the buyer or the offer changes too.

`raise` shows how many clients you could lose and still earn the same.

**Existing clients:** give notice, a reason and a choice. Never surprise them.

> "From 1 March our monthly rate goes from X to Y. Since we started, we've added A and B, and [measured result]. If you'd rather stay near X, we can drop [part]. Happy to talk it through this week."

Check the contract first: notice period, agreed review date, any fixed price. Good clients who took an early risk on us can keep their rate longer. Say that it's a thank you.

**Don't raise** in the middle of a project, after a mistake, or to scare off a client you should have ended honestly.
