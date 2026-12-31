---
name: experience-studio
description: "Harsh Patadia's personal design taste, for both visuals and experience (journey, motion, micro-interactions, component choice). Read before designing, redesigning or critiquing any website, landing page, app UI or visual surface for Harsh or a client, on its own or together with the impeccable skill. Works in four modes: experience only (animations, micro-interactions, flow), design only (visuals), full (both), or taste (study a reference site, screenshot or recording Harsh shares, save why it works, and recall it for similar projects). Also use for the psychology and shape of flows: onboarding, signup, paywall, checkout, empty states and coming back, by type of product. Use taste mode for 'look at this site', 'I love this', 'I hate this', 'add this to my references'. Shows the direction for approval before building."
argument-hint: "[experience | design | full | taste] [page, component or reference]"
---

# Experience Studio

Every project gets its own world, drawn from its idea. What stays the same between projects is the way of thinking, never the look.

## What wins

1. The request itself.
2. The project's own PRODUCT.md, DESIGN.md and existing visual identity.
3. This file.
4. Impeccable's defaults. Its bans and its readability floor still hold.

A small fix to an existing product keeps that product's look. Use this file to choose a direction only for new work or a full redesign.

## Pick the mode

| Mode | Asked for like | May change | Must stay the same |
|---|---|---|---|
| **experience** | "add animations", "micro-interactions", "make it feel better", "improve the flow" | Motion, hover, press and focus feedback, transitions, scroll behaviour, loading, empty, error and success states, steps in a flow | Layout, colours, fonts, images, copy and brand when nothing is moving |
| **design** | "just the visuals", "restyle this", "better type", "new look" | Type, colour, spacing, layout, imagery, component styling | What things do, the flow, existing motion, and copy |
| **taste** | "look at this", "I love this", "save this reference" | The reference library only | Every project |
| **full** | "redesign", "new site", "do everything" | Both, planned together | The facts, and anything Harsh says to keep |

Take the mode from the command, such as `/experience-studio experience pricing page`, or from the words of the request. If only a page or component is named, touch only that. If the mode is truly unclear, ask one short question. For a brand new site, use full.

**Stay inside the mode.** If something outside it is holding the result back, mention it in a line at the end and leave it alone. Two exceptions: fix anything the change itself breaks, and add small states a control needs to work properly, such as a visible focus ring.

### Experience mode

1. Use the current page as a visitor on desktop and phone. List where it feels slow, dead, abrupt or confusing.
2. Read [reference/experience.md](reference/experience.md). Fill in the motion table and pick the three to seven changes that matter most, ranked by how much they help the visitor.
3. Recall any saved lessons about this moment from [reference/taste.md](reference/taste.md). Match the motion to the look that already exists: a calm page gets calm motion. Skip the world finding and the literalness table below.
4. Show it working: a live preview or short recording of the key moments, before and after, with one line on why each exists. Wait for a yes before changing the real code. One or two small, clearly described changes can go straight in.
5. Compare still screenshots from before and after. At rest, they should match apart from agreed changes.

Changes to the steps in a flow are bigger than motion, so list them separately and get a yes for each. When the request is about a flow, such as onboarding, signup, a paywall or checkout, work from [reference/flows.md](reference/flows.md) and show its handover before drawing screens.

### Design mode

1. List what must keep working: links, forms, states, motion, tracking.
2. For a new look, find the world and show the direction as described below, without the experience and motion planning. For a polish of the current look, keep its identity and show before and after pictures.
3. Restyle every state that exists, not just the resting one.
4. Afterwards, go through the main actions again and confirm they behave as before.

### Taste mode

Follow [reference/taste.md](reference/taste.md): look properly, work out why it works, compare with what Harsh felt, save the lesson. No designing, unless asked.

### Full mode

Follow everything below. Plan the look and the experience together, so motion is part of the idea and not added at the end.

## Find the world first

A world is the mood, material and behaviour that make this site feel like itself. It is not a costume. The right one feels obvious once you see it, and nobody has to explain it.

**1. Start with the visitor, not the idea.** Write down:

- Who arrives, and what they are deciding.
- What they must believe before they act.
- How they should feel, in two or three plain words.
- What would make them leave or take this less seriously.
- What already exists and is worth keeping: artwork, colours, type, voice.

**Then recall.** Use the second half of [reference/taste.md](reference/taste.md) to pull the two or three saved lessons that fit this visitor and feeling. They sharpen the candidates below. They never supply the look.

If the purpose or the feeling is unclear, ask Harsh before designing. One question here saves a whole wrong sketch.

**2. Pick how literal the world may be.**

| Kind of site | Where the world comes from | How literal |
|---|---|---|
| Experiment, game, single idea product | What the product does | Can be a full scene: an eyelid, a dream, a notebook |
| Tool or business product | The thing people receive or use | One familiar object, used with restraint: a memo, a poster |
| Portfolio, personal, professional or client site | The person or company's own character, work and standards | Not a scene. It shows in type, light, colour, pace, motion and how the work is presented |
| Finance, health, legal, anything high trust | Clarity and care | Barely visible. Craft is the world |

On a professional site the work is the spectacle. The page is the gallery, not another exhibit. It can still be striking: extraordinary type, a beautiful image, work that comes alive when touched, transitions that feel expensive.

**3. Write at least five candidates.** Make them really different from each other, and include one built from what already exists. Avoid puns, wordplay and metaphors about the act of working, such as building sites, blueprints, workshops, launchpads and toolboxes. Those describe everyone.

**4. Test each one. One no and it is out:**

- **Fit:** would this visitor trust them more after five seconds?
- **No explanation:** does it make sense to someone who never hears the concept?
- **Truth:** does it come from something real about this product or person, rather than a clever link?
- **Respect:** does it make the work look better, not smaller or sillier?
- **Beauty:** with the concept ignored, is it still a page people would admire?
- **Lasting:** will it still feel right on the tenth visit, and in a year?

If a candidate only survives because the idea is clever, it is out. If none survive, go back to step 1 and don't lower the bar.

**A miss to learn from:** harshpatadia.com was once sketched as a green building site fence with peepholes into the projects, because Harsh "is always building". Harsh rejected it as wrong for a professional portfolio. It failed fit, explanation, truth and respect: founders were deciding whether to trust an engineer, and got a joke about plywood that cropped the work into small circles and dropped the site's existing character.

What good answers looked like for products and experiments:

| Project | Idea | World |
|---|---|---|
| earsight | seeing with sound | you look out through a closing eyelid |
| sleepwalk | a network dreaming a flat | a blurry dream you can walk around, then a flat mustard page of evidence |
| LearnAI | learning a step a day | a maths notebook with highlighter, handwriting and star maps |
| Swarmie | a panel's verdict | a printed decision memo |
| Pitchcraft | winning a client with design | a stark Swiss poster of black blocks and one orange |
| Toronto AI map | who builds AI here | the city itself, in 3D, at its real time of day |

These work because each world is what the product does. They are not a model for portfolios or company sites. Never reuse their palettes, fonts or devices for a new project. If a new design could be mistaken for one of them, start again.

## Design the experience too

Full mode only. Experience mode has its own steps above.

A beautiful page that is dull or confusing to use has failed. Before showing a direction, read [reference/experience.md](reference/experience.md) and plan the journey, the first win, the reason to return and the motion. Use [reference/flows.md](reference/flows.md) to shape any flow to the product, and [reference/psychology.md](reference/psychology.md) to check why a choice should work. Look for existing components worth adapting (React Bits, 21st.dev) before building from scratch, and make them belong to this world.

For full strength work, also read [reference/unreal.md](reference/unreal.md). It uses award winning sites to set the bar, and lists what that level of ambition costs.

## Show the direction before building

This applies to full mode, and to design mode when the look is new. It covers every new design, full redesign or new page with its own look, for Harsh's own products and for client work alike. Do not write production code until Harsh has seen the direction and said yes.

Show these together:

1. **A picture of the first screen**, at desktop and phone width, with the real headline and real fonts and colours. A quick standalone sketch page, screenshotted, is enough. Keep it out of the project's code. A description in words does not count.
2. **The signature interaction, working** (full mode only). Make it live in the sketch page so Harsh can try it, even roughly. If it can't be made to work yet, show its steps as frames.
3. **A short direction card:**
   - **World:** what it is in one plain sentence, who is visiting, what they should feel, and why this earns their trust.
   - **Learned from:** the saved references used, with links, and what each became here. "None" is fine.
   - **Type and colour:** the fonts, the palette and what the accent is for.
   - **The one device:** what people will remember, and how it moves or responds.
   - **Experience:** the first win and how many steps it takes, the reason to come back, and the three to five micro-interactions that matter most.
   - **Why it should work:** one or two findings from psychology.md, and how sure we are.
   - **Components:** which existing ones will be adapted, from where, and what gets built by hand.
   - **Page flow:** the sections in order, one line each.
   - **Volume:** full strength or turned down, and why.
   - **Risk:** the most likely reason this direction is wrong.

For Harsh's own products, show one recommended direction and describe one real alternative in a line or two. For a portfolio, personal site or full rebrand, taste matters too much to guess: first show three quick first screens that differ in feeling, not just colour, with one built from the existing identity. Say which you would choose and why. Build the working interaction only for the one Harsh picks. For client work, show two clearly different directions, one safer and one bolder, using the client's existing brand assets. Write those cards so they can be forwarded to the client as they are.

If it isn't clear whether the work is for Harsh or a client, ask before sketching.

Then stop and wait. Feedback means a revised picture, not the start of the build. After a yes, build what was shown, and come back before changing the world, type, palette or device.

Skip this step only for small fixes inside an existing look, or when Harsh says to go straight to building. If nobody is there to answer, deliver the direction and stop.

**With impeccable:** its own direction round (the decision page and mockups) counts as this step when it shows pictures and Harsh picks one. Add any missing card lines there and don't ask twice. If that round is skipped or shows words only, this step still applies.

## Habits to keep

- **One huge headline.** Short, blunt sentences, often two of them, with full stops: "Shut your eyes. Where is it?" Set it large and tight, and let it own the first screen.
- **The product is the hero.** Show the working thing, or a real sample of its output, in the first screen. Something to try beats something to look at.
- **One committed accent.** One strong colour with a clear job, or one colour flooding a whole section. No scattered accents. A world that needs several colours, like highlighters, may have them.
- **A display face with character**, picked for this world, beside a quiet, very readable text face. Pick fresh each time.
- **One memorable device** per project, tied to the idea. Everything around it stays calm.
- **Honest, plain copy.** Say what it does, what it costs and what it can't do: "Reviewers are AI agents, not real users." Buttons name the real action in the product's own words: "Light your first star", not "Get started".
- **Short pages.** Stop when the point is made.

## Avoid

- The dark editorial look as a default: near black page, italic serif, gold accent words, thin outlined cards, small spaced out capitals. It belongs to harshpatadia.com only. When redesigning that site, treat its look and its night sky artwork as something to build on, not something to throw away.
- Purple gradients, glowing edges, glass panels and other looks that would suit any AI startup.
- Rows of identical cards with an icon, a heading and a line of text.
- Small labels above headings.
- Big number tiles used as filler. Show a number only when it proves something.
- Decoration that has nothing to do with the idea.

## Readability is not negotiable

- Body text 16px or larger. Secondary text 14px or larger. Nothing a reader needs goes below 13px.
- At least 4.5 to 1 contrast for text, checked on the final background, including over images. Faded white on dark is the usual failure.
- Check the first screen at phone width. The headline, the main action and the product should survive there.
- Respect reduced motion, and never hide content until an animation runs.

## How bold

- **Portfolio, personal and professional sites:** full strength in craft, restrained in concept. Impress with quality, not with a gimmick.
- **Own products and experiments:** full strength. Aim for the level in [reference/unreal.md](reference/unreal.md).
- **Client work:** the client's brand and audience lead. Keep the idea and the craft, and turn the volume down to suit them.
- **Dashboards, settings and tools:** clarity first. The world shows up in type, colour and wording, not in effects.

## Last check

In experience mode, start from number 5.

1. Does it suit the person visiting and what they are deciding? If not, stop here, whatever the other answers are.
2. Cover the logo. Can you still tell what this is about?
3. Could a competitor swap in their name and use the page? If yes, the world is too thin.
4. Is there one thing a visitor would describe to a friend?
5. Is every line of text easy to read?
6. Did you stay inside the mode, and does everything outside it still look and work as before?
7. Have you used it, not just looked at it? Run the checks at the end of [reference/experience.md](reference/experience.md).
