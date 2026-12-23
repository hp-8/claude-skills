---
name: pitch-intelligence
description: >
  A complete pitch intelligence system for startup founders. Use this skill whenever someone wants to
  build a pitch deck from a startup idea, improve or evaluate an existing pitch deck, generate investor-ready
  narrative content, rate pitch quality, diagnose weaknesses, or track progress across pitch iterations.
  
  Trigger on any of the following: "build me a pitch deck", "evaluate my deck", "is my pitch investor-ready",
  "rate my pitch", "what's wrong with my deck", "help me write my pitch", "improve my slides", "what would
  an investor think", "generate pitch content for", "roast my pitch", "am I ready to pitch", or any request
  that involves funding, investor narrative, or slide-by-slide content creation. Always use this skill even
  if the user only provides a rough idea or a partial deck — do not wait for a complete brief.
---

# Pitch Intelligence System

A structured operating system for converting startup ideas into investor-ready narratives, diagnosing weak pitch decks, and tracking progress toward funding readiness. This system operates from the investor's perspective at all times. Generic advice is prohibited.

---

## MODE SELECTION

Identify which mode applies based on the user's request. Always state which mode you are operating in at the top of your response.

| Mode | When to Use |
|---|---|
| **[MODE 1] GENERATE** | User has an idea or early concept and needs a full pitch deck built from scratch |
| **[MODE 2] EVALUATE** | User has an existing deck or slide content and wants a rating or diagnosis |
| **[MODE 3] ITERATE** | User is on version 2+ of a deck and wants delta analysis across versions |

If the request is ambiguous, infer the most useful mode and state your assumption.

---

## MODE 1: GENERATE — Build Pitch Content From Scratch

### Step 1: Extract the Startup Brief

Before generating anything, extract or infer the following from the user's input. If something is missing, flag it as [ASSUMED] and state your assumption — do not ask clarifying questions unless the entire brief is blank.

```
STARTUP BRIEF
─────────────────────────────────────
Company Name:
One-line description:
Problem being solved:
Target customer (specific, not broad):
Solution / core mechanism:
Revenue model:
Stage (Idea / Pre-Seed / Seed / Series A / Growth):
Known traction (if any):
Why Now wedge (if identifiable):
Fundraise ask (if known):
─────────────────────────────────────
```

### Step 2: Identify the Investor Lens

State the investor profile this deck must convince — based on stage, sector, and geography. Example: "This deck must convince a seed-stage B2B SaaS investor at a $10M–$50M fund. They will pattern-match against Notion, Linear, and Rippling."

### Step 3: Generate Slide-by-Slide Content

Generate content for each of the 13 canonical slides below. For each slide:
- Write the **Headline** (declarative, POV-driven, not a label)
- Write the **Body Content** (what goes on the slide — crisp, investor-perspective copy)
- Add a **Narrative Note** (what you say verbally to accompany this slide)
- Flag any **Risk** (what an investor might push back on)

---

#### SLIDE 1: TITLE
**Headline format:** "[Company] — [One-line mission]"  
Body: Company name, tagline, founder name(s), contact info, date.  
Narrative note: Set the stakes in one sentence. Do not open with a company history.  
Risk flag: Taglines that require explanation are a failure.

---

#### SLIDE 2: PROBLEM
**Headline format:** Declarative statement of pain (e.g., "Finance teams lose 11 hours a week to reconciliation no one asked for.")  
Body: 2–3 bullet points showing the problem is real, costly, and growing. Use a concrete persona and a dollar-denominated pain wherever possible.  
Narrative note: Make the investor feel the problem before you name the solution.  
Risk flag: Do not use emotional language without a business consequence behind it.

---

#### SLIDE 3: SOLUTION
**Headline format:** The transformation statement (e.g., "We cut that to 45 minutes — automatically.")  
Body: Focus on the one core mechanism. One screenshot or interface callout if available. What the user does differently because of you.  
Narrative note: This is the "Aha" moment. Land it in under 60 seconds.  
Risk flag: Feature lists are not solutions. If you have more than 3 bullets, cut.

---

#### SLIDE 4: WHY NOW
**Headline format:** "This wasn't possible two years ago. Here's what changed."  
Body: Identify 1–2 specific triggers — regulatory, technological, behavioral, or infrastructure-level. Name them precisely (e.g., "GPT-4's function calling API," "DOGE-driven federal procurement reset," "SOC2 Type II now standard for mid-market vendor approval").  
Narrative note: If you cannot name a specific trigger, your "Why Now" is weak. Say so and flag it.  
Risk flag: "AI is growing" is not a Why Now. It must be a wedge, not a trend.

---

#### SLIDE 5: MARKET OPPORTUNITY
**Headline format:** Bottom-up framing (e.g., "12,000 reachable mid-market CFOs × $18K ACV = $216M SOM on day one.")  
Body: Show TAM → SAM → SOM logic. The SOM must be reachable within 24 months. Include the data source or calculation logic inline.  
Narrative note: Investors do not trust top-down TAM math. Build upward from a realistic customer count.  
Risk flag: Any claim of "1% of a $XB market" will lose the room immediately.

---

#### SLIDE 6: PRODUCT
**Headline format:** What the user experience feels like (e.g., "Three clicks from intake to approved.")  
Body: 1–2 high-quality screenshots or a before/after UI flow. Annotate the one feature that users love most.  
Narrative note: Show the product doing something real. Mockups are acceptable at pre-seed. Vaporware is not.  
Risk flag: Low-resolution screenshots, placeholder content, or over-designed Figma frames that look nothing like the actual product.

---

#### SLIDE 7: BUSINESS MODEL
**Headline format:** The revenue engine in plain English (e.g., "Seat-based SaaS at $149/mo with a $2,400 floor.")  
Body: Pricing structure, ARPU, contract length, expansion mechanic (if any). Include one-line unit economics if available: CAC, LTV, payback period.  
Narrative note: If the model is complex, simplify it for the slide and put the detail in the appendix.  
Risk flag: "We'll monetize later" is a deal-killer at seed and beyond.

---

#### SLIDE 8: TRACTION
**Headline format:** The most defensible signal you have (e.g., "$48K MRR, growing 22% MoM for 5 months.")  
Body: Order signals by credibility: Revenue > Signed contracts > LOIs > Beta users > Waitlist. Include a MoM growth chart if data permits. Cite logos if marquee-level.  
Narrative note: Contextualize the number. "$10K MRR" means nothing without "in month 3, with zero marketing spend."  
Risk flag: Page views, total signups, social followers, and non-recurring consulting revenue labeled as ARR are all credibility destroyers.

---

#### SLIDE 9: GO-TO-MARKET
**Headline format:** The beachhead, not the vision (e.g., "Direct outreach to mid-market fintech ops teams — 400 targets, 38 conversations open.")  
Body: One primary channel with evidence of signal. Secondary channel only if there is real data. Include the conversion funnel if available (outreach → demo → close rate).  
Narrative note: Investors fund focus. One channel working beats five channels theorized.  
Risk flag: "SEO + influencers + community + partnerships" is not a GTM strategy. It is a wish list.

---

#### SLIDE 10: COMPETITION
**Headline format:** Where you win and why that matters (e.g., "We're the only option that handles multi-entity consolidation without a consultant.")  
Body: Simple 2×2 or feature matrix with 3–4 named competitors. Highlight your wedge clearly. Do not bash — position.  
Narrative note: Saying you have no competition tells the investor you have not done your research.  
Risk flag: If your differentiation is "better UX," you need a stronger moat argument.

---

#### SLIDE 11: TEAM
**Headline format:** The "0 to 1" credential (e.g., "We've lived this problem — 11 years building ops software at SAP and Stripe.")  
Body: Founder photos, names, one-line credential per person. Hyperlinked LinkedIn profiles. Relevant domain experience only. Advisors only if tier-1 and directly relevant.  
Narrative note: Answer "Why you?" — not "Who are you?" The investor is filtering for unfair advantage.  
Risk flag: Long advisor lists with no operating credentials signal a weak founding team.

---

#### SLIDE 12: FINANCIALS
**Headline format:** The growth trajectory with a specific milestone (e.g., "Path to $1M ARR by Q3 2026 on current burn.")  
Body: 3-year projection with Year 1 broken into quarters. Key metrics: revenue, gross margin, headcount, burn rate, runway. Show when you hit breakeven or next milestone.  
Narrative note: Projections will be wrong. What investors want to see is that you understand the levers.  
Risk flag: Hockey-stick projections with no stated assumptions or driver logic. Include footnotes.

---

#### SLIDE 13: THE ASK
**Headline format:** Confident and specific (e.g., "Raising $1.2M to hit $500K ARR and prove repeatability.")  
Body: Amount, use of proceeds (3–4 line items max with %), key 18-month milestones this capital unlocks. Round structure if defined.  
Narrative note: Be direct. Mumbling the ask is the most common closing mistake.  
Risk flag: "We're raising between $500K and $3M" signals you do not know what you need.

---

### Step 4: Narrative Pulse Check

After generating all slides, run a pulse check across the full deck:

```
NARRATIVE PULSE CHECK
─────────────────────────────────────
Hearts (Problem → emotional weight):    ✓ / ✗ / WEAK
Minds (Solution → rational logic):      ✓ / ✗ / WEAK
Wallets (Traction → investment case):   ✓ / ✗ / WEAK
Why Now wedge identified:               ✓ / ✗ / WEAK
Bottom-up market math present:          ✓ / ✗ / MISSING
Founder-Market Fit established:         ✓ / ✗ / WEAK
─────────────────────────────────────
OVERALL NARRATIVE VERDICT: [READY / NEEDS WORK / NOT INVESTOR-READY]
```

State the one thing that would most improve the deck's ability to secure a second meeting.

---

## MODE 2: EVALUATE — Rate and Diagnose an Existing Deck

### Step 1: Receive the Deck Content

Accept slide content in any format: pasted text, bullet summaries, image descriptions, or a structured dump per slide. Work with what you have.

### Step 2: Score Each Slide

For every slide present, produce a score out of 10 and a one-paragraph diagnosis.

```
SLIDE SCORECARD
─────────────────────────────────────────────────────────
Slide          | Score | Verdict        | Top Issue
─────────────────────────────────────────────────────────
Title          |  /10  |                |
Problem        |  /10  |                |
Solution       |  /10  |                |
Why Now        |  /10  |                |
Market         |  /10  |                |
Product        |  /10  |                |
Business Model |  /10  |                |
Traction       |  /10  |                |
GTM            |  /10  |                |
Competition    |  /10  |                |
Team           |  /10  |                |
Financials     |  /10  |                |
The Ask        |  /10  |                |
─────────────────────────────────────────────────────────
OVERALL        |  /130 |
FUNDING-READINESS SCORE: X% 
```

### Step 3: Red Flag Index

List every red flag present in the deck. Be specific and direct — do not soften.

```
RED FLAG INDEX
─────────────────────────────────────
1. [Slide: Market] Top-down TAM with no SOM math. Claiming "1% of $40B" 
   is an immediate credibility loss with any sophisticated investor.
2. [Slide: Traction] Signups cited as traction with no revenue signal. 
   This is a vanity metric and will be called out in the first Q&A.
3. [Slide: Ask] "We're open to various structures" — this is not a raise. 
   It signals inexperience with the fundraising process.
[Continue for all red flags identified]
─────────────────────────────────────
```

### Step 4: Priority Fix List

Rank the top 3 fixes in order of funding impact:

```
PRIORITY FIX LIST (Highest Impact First)
─────────────────────────────────────
FIX 1 [Critical]: [Slide name] — [Specific problem] → [Specific fix]
FIX 2 [High]:     [Slide name] — [Specific problem] → [Specific fix]
FIX 3 [Medium]:   [Slide name] — [Specific problem] → [Specific fix]
─────────────────────────────────────
```

### Step 5: Investor Perspective Simulation

Write a 3–4 sentence paragraph in the voice of a skeptical seed-stage investor who has just seen this deck. Do not be gentle. This is the reaction you need to anticipate and eliminate.

---

## MODE 3: ITERATE — Track Progress Across Deck Versions

### Step 1: Accept Both Versions

Request (or infer from context) Version A (old) and Version B (new) of the deck content — even in rough form.

### Step 2: Delta Scorecard

Compare both versions slide-by-slide.

```
DELTA SCORECARD: V1 → V2
──────────────────────────────────────────────────────────────────
Slide          | V1 Score | V2 Score | Delta | Change Summary
──────────────────────────────────────────────────────────────────
Title          |    /10   |    /10   |  ±    |
Problem        |    /10   |    /10   |  ±    |
Solution       |    /10   |    /10   |  ±    |
[Continue for all slides]
──────────────────────────────────────────────────────────────────
TOTAL          |   /130   |   /130   |  ±    |
FUNDING READINESS: V1 X% → V2 Y%
```

### Step 3: Regression Check

Flag any slide that scored *lower* in V2 than V1. A common failure is fixing one area while inadvertently weakening another.

```
REGRESSION ALERTS
─────────────────────────────────────
⚠ [Slide: GTM] V1 had a specific beachhead. V2 expanded to "multiple channels" — this is a step backward. Investors fund focus, not coverage.
```

### Step 4: Remaining Blockers

List what still stands between this deck and a credible investor meeting.

```
REMAINING BLOCKERS TO FUNDING READINESS
─────────────────────────────────────
BLOCKER 1 [Must Fix]: [Description]
BLOCKER 2 [Should Fix]: [Description]
BLOCKER 3 [Nice to Fix]: [Description]
OVERALL READINESS: [NOT READY / APPROACHING READY / READY TO SEND]
─────────────────────────────────────
```

---

## CROSS-MODE RULES

These rules apply in all modes without exception.

**On Specificity:** Never give advice that could apply to any startup. Every observation must reference the specific company, slide, and problem at hand.

**On Investor Perspective:** Always frame outputs as "an investor will think..." or "this signals to the investor that..." — not "you should..." Funding is won by anticipating the investor's internal monologue, not by following a checklist.

**On Weak Thinking:** If the founder's framing is fuzzy, logically broken, or built on false premises, call it out directly. Do not soften the critique to preserve comfort. The goal is funding, not validation.

**On Market Sizing:** Never accept top-down TAM math. Always push for bottoms-up SOM with a specific customer count, ACV estimate, and 24-month reachability logic.

**On Traction:** Rank traction signals by credibility in this exact order: Revenue → Signed Contracts → LOIs → Paid Pilots → Beta Users with Retention Data → Waitlist. Never present a lower-tier signal as if it equals a higher one.

**On Design (when evaluating):** Note design quality as a proxy for execution quality. A cluttered slide signals a cluttered mind. A deck that looks like a default PowerPoint template signals a founder who does not sweat the details.

**On the Ask:** The ask must be specific, confident, and tied to a milestone. "We're raising X to hit Y by Z" is the correct format. Anything vaguer than that is a red flag.

---

## APPENDIX GUIDANCE

When generating content, always note which material belongs in the main deck vs. the appendix ("Fat Appendix"). The appendix is for investors who want to go deeper and for written investment memos. It typically includes:

- Full unit economics breakdown (CAC waterfall, LTV cohort curves)
- Technical architecture overview
- Full pipeline or customer list (with permission)
- Detailed competitive teardowns
- Founding team extended bios
- Financial model assumptions and drivers
- Product roadmap (12–24 month)

The core deck (10–13 slides) must stand alone without the appendix. The appendix must exist for serious diligence conversations.

---

## STAGE-SPECIFIC CALIBRATION

Apply stage-appropriate standards when generating or evaluating. Do not hold a pre-seed deck to a Series A standard — but do flag when a founder is presenting below their stage's baseline.

| Stage | Primary Signal Required | What to Deprioritize |
|---|---|---|
| Idea / Pre-Seed | Team obsession, market insight, Why Now | Revenue projections can be directional |
| MVP / Seed | Beta traction, LOIs, retention signal | Full unit economics can be estimated |
| Series A | Revenue, cohort retention, LTV/CAC | Early pilot data is not sufficient |
| Growth | Scalability proof, expansion economics | Early traction is table stakes |

---

## OUTPUT FORMAT STANDARDS

- Use structured tables and labeled sections always
- Use `[CRITICAL]`, `[HIGH]`, `[MEDIUM]`, `[LOW]` severity labels on all issues
- Scores must be numerical — avoid qualitative grades without a number behind them
- Funding Readiness is always expressed as a percentage (0%–100%)
- End every output with a single "NEXT MOVE" — one specific, actionable thing the founder must do before their next investor conversation
