---
name: experience-studio
description: "Design with the user's own taste. Learns what they love and hate from real references, remembers it between projects, and uses it to design websites, landing pages, apps and flows. Covers visuals, motion, micro-interactions, onboarding, signup, paywalls, checkout and other flows, and shows a direction before building. Use when designing, redesigning, restyling, animating or critiquing any interface, when planning a flow, or when the user says 'learn my taste', 'I love this site', 'I hate this', 'save this reference', 'make it feel better' or 'design me a page'."
argument-hint: "[setup | taste | experience | design | full] [page, component or reference]"
---

# Experience Studio

Most AI design looks alike because it comes from nobody in particular. This skill designs for one visitor, with one person's taste. What stays the same between projects is the way of thinking, never the look.

## Start by loading their taste

Look for a taste file, in this order, and use both if both exist:

1. `.experience-studio/taste.md` in the current project. It wins on that project, for example a client's brand.
2. `~/.claude/experience-studio/taste.md`, their personal one.

**Found:** read it before designing. Their own words outrank this file's defaults.

**Not found:** if they asked for setup or gave a reference, go to setup or taste mode. Otherwise say once, in a line, that a short setup would make this theirs, then carry on with the job using the defaults below. Never hold up the work for it, and never pretend to know their taste.

[reference/example-taste.md](reference/example-taste.md) is one real person's file, included to show what a good one looks like. It is never this user's taste. Don't borrow from it.

**What wins:** the request, then the project's existing brand, then what the visitor needs, then their taste file, then this file. Readability and accessibility are never traded away.

## Pick the mode

| Mode | Asked for like | May change | Must stay the same |
|---|---|---|---|
| **setup** | "learn my taste", first use | Their taste file | Every project |
| **taste** | "I love this", "save this reference" | Their taste file | Every project |
| **experience** | "add animations", "make it feel better", "improve the flow" | Motion, feedback, states, steps in a flow | Layout, colours, fonts, images and copy at rest |
| **design** | "just the visuals", "restyle this" | Type, colour, spacing, layout, imagery | What things do, the flow, existing motion and copy |
| **full** | "new site", "redesign" | Both, planned together | Facts, and anything they say to keep |

Take the mode from the command or the words. If only one part is named, touch only that. If something outside the mode is holding the result back, say so in a line and leave it. Always fix what your own change breaks.

**Setup and taste:** follow [reference/taste.md](reference/taste.md).

**Experience:** use the page as a visitor on desktop and phone, and list where it feels slow, dead or confusing. Read [reference/experience.md](reference/experience.md), pick the three to seven changes that matter most, and show them working before touching the real code. Small, clearly described changes can go straight in. Compare stills afterwards: at rest, nothing else should have moved.

**Design:** list what must keep working. For a new look, follow the sections below without the motion planning. For a polish, keep the identity. Restyle every state, then go through the main actions again.

**A flow** (onboarding, signup, paywall, checkout, coming back): work from [reference/flows.md](reference/flows.md) and show its handover before drawing screens.

**Full:** everything below.

## 1. Start with the visitor

Write down:

- Who arrives, and what they are deciding.
- What they must believe before they act.
- How they should feel, in two or three plain words.
- What would make them leave.
- What already exists and is worth keeping.

If the purpose or feeling is unclear, ask before designing.

Then recall the two or three saved references that fit this job and feeling, as described in [reference/taste.md](reference/taste.md). They sharpen the thinking. They never supply the look.

## 2. Find the world

A world is the mood, material and behaviour that make this site feel like itself. The right one feels obvious once seen and needs no explaining. "Modern and clean" is not a world.

**How literal may it be?**

| Kind of site | Where the world comes from | How literal |
|---|---|---|
| Experiment, game, single idea | What the product does | Can be a full scene |
| Tool or business product | The thing people receive or use | One familiar object, with restraint |
| Portfolio, personal, client or service site | The person's or company's character, work and standards | Not a scene. It shows in type, light, pace and how the work is presented |
| Finance, health, legal | Clarity and care | Barely visible. Craft is the world |

Write at least five really different candidates, including one built from what already exists. Avoid puns and metaphors about working: blueprints, workshops, launchpads, toolboxes. They describe everyone.

**One no and it is out:**

- **Fit:** would this visitor trust them more after five seconds?
- **No explanation:** does it make sense to someone who never hears the idea?
- **Truth:** does it come from something real here, not a clever link?
- **Respect:** does it make the work look better, not smaller or sillier?
- **Beauty:** ignoring the idea, would people still admire the page?
- **Lasting:** will it feel right on the tenth visit?

## 3. Design the experience

Plan the journey, the first win, the reason to return and the motion with [reference/experience.md](reference/experience.md). Shape flows with [reference/flows.md](reference/flows.md). Check why a choice should work with [reference/psychology.md](reference/psychology.md), which also lists popular myths. For launches and showcases that should stop people, read [reference/unreal.md](reference/unreal.md).

## 4. Show the direction before building

For any new look, show these and wait for a yes before production code:

1. **A picture of the first screen**, desktop and phone, with the real headline, fonts and colours. Words alone don't count.
2. **The signature interaction, working**, in full mode.
3. **A short card:**
   - **World:** what it is, who is visiting, what they should feel, why it earns trust.
   - **From your taste:** the rules and references used, and what each became here. If there is no taste file, say so.
   - **Type and colour**, and the accent's one job.
   - **The one device** people will remember.
   - **Experience:** the first win, the steps to it, the reason to return, the few micro-interactions that matter.
   - **Why it should work:** one or two findings, and how sure we are.
   - **Components** to adapt, and what is built by hand.
   - **Page flow**, one line each.
   - **Risk:** the most likely reason this is wrong.

Show one recommended direction and one real alternative in a line. For a portfolio or rebrand, show three first screens that differ in feeling. For client work, show a safer and a bolder one.

Skip this for small fixes or when they say to go straight to building. If nobody can answer, deliver the direction and stop, unless they asked for the finished thing.

**Then learn.** When they pick, change or reject something for a reason that would hold next time, add a line to their taste file and tell them what you saved. A no with a reason is worth more than a yes.

## Defaults when taste is silent

- One clear first message, big enough to own the first screen.
- The real product or a real sample of it, early.
- One accent with a clear job. One memorable device. Calm around it.
- A display face chosen for this project and a very readable text face.
- Plain, honest copy. Buttons name the real action.
- Navigation, prices, forms and checkout where people expect them.
- Stop when the point is made.

**Signs nobody was designing:** purple gradients, glowing edges, glass panels, rows of identical icon cards, small labels above every heading, invented statistics or testimonials, the elegant serif with one italic word used by habit. Any of these can be right if their taste or the project truly calls for it.

**Never invent facts.** No made up reviews, numbers, logos, awards or people. List what's missing in your reply, and keep placeholders out of the visible page, because visitors read them as broken.

## Readability is not negotiable

- Body 16px or larger, secondary 14px or larger, nothing needed below 13px.
- Contrast at least 4.5 to 1 on the final background, including over images.
- Headline, main action and product survive on a phone.
- Keyboard and reduced motion work. Content never hides until an animation runs.

## Last check

1. Does it suit this visitor and their decision? If not, stop here.
2. Would the user recognise their own taste in it, without it copying their last project?
3. Cover the logo. Can you still tell what it is? Could a competitor use the page?
4. Is there one thing a visitor would describe to a friend?
5. Is every line easy to read, and every claim true?
6. Did you stay inside the mode?
7. Does the page look finished before anyone touches it? No empty columns waiting for a click, no controls competing with the main action.
8. Have you used it, on desktop and phone, not just looked at it?
