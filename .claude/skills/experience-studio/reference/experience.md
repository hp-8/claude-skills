# Designing the experience

Read this for every new design and redesign, after finding the world and before showing the direction. Visuals get someone to look. The experience gets them to stay and come back.

## 1. Write the journey

If the product has an onboarding, signup, paywall or checkout, shape it with [flows.md](flows.md) first. Then one line each, for this product and this visitor:

- **Arrive:** what they understand and can touch within five seconds.
- **First win:** the first moment the product does something for them. Count the steps to it and cut every one you can. Let them try before signing up when the product allows it.
- **Core loop:** the thing they do again and again. It must be fast, clear and pleasant the hundredth time.
- **Leave:** what is saved, finished or waiting for them.
- **Return:** the honest reason to come back.

Design the unhappy path too: waiting, empty, error, offline, undo. These are where most products lose people.

## 2. Earn retention

Motion supports retention, it does not create it. People come back because the product was useful and easy to pick up again. In order of effect:

1. A faster first win.
2. Progress that is saved and visible: "Step 7 of 21", or picking up exactly where they stopped.
3. Work that gains value over time: history, a map filling in, things they made.
4. A real reason to return: a finished result, a new item, a reminder they asked for.
5. Moments that feel good: a satisfying completion, a response with character.

Never use fake urgency, guilt, hidden exits, confusing cancellation, streaks that punish, or notifications nobody asked for. The evidence and the full line are in [psychology.md](psychology.md).

Name one number that would show the experience works, such as the share of visitors who reach the first win, or who return within a week. Suggest the event to track. Never promise a retention result.

## 3. Plan the motion

Make a small table before building:

| Moment | Trigger | What happens | Why | Reduced motion version |
|---|---|---|---|---|

Cover three layers:

- **Signature:** one authored moment tied to the world. This is the "one device" on the direction card.
- **Continuity:** things that move between states keep their identity, so people never lose their place.
- **Micro-interactions:** press, hover, focus, drag, copy, save, send, loading, success, error. Every control answers right away, and the whole set shares one feel (same easing, same physics, same character).

If the "why" column says "looks nice", cut the row, unless it is the signature moment. Frequent actions get the quickest and quietest motion. Rare milestones can be bigger.

With impeccable, its `reference/animate.md` and `reference/delight.md` cover timing, performance and accessibility. Without it, use these: feedback in 100 to 150ms, state changes in 150 to 300ms, larger transitions up to 500ms.

## 4. Reuse before building

For each interactive piece, look in this order:

1. The project's own components.
2. An accessible base for menus, dialogs, tabs and forms, such as Radix or shadcn/ui. Do not hand build these.
3. **React Bits** (https://reactbits.dev): animated text, backgrounds, cursor and hover effects, cards, and a Micro section with buttons, toggles and indicators.
   - `npx shadcn@latest add @react-bits/<Name>-TS-TW` (suffixes: `JS` or `TS`, then `CSS` or `TW`).
   - If the installer fails, the source is readable at `https://reactbits.dev/r/<Name>-TS-TW.json`. Install the packages it lists.
   - If the registry is not found, add `"@react-bits": "https://reactbits.dev/r/{name}.json"` under `registries` in `components.json`.
4. **21st.dev** (https://21st.dev): real app screens, landing pages and community React components. Good for studying how a specific moment is handled, such as "send invitations".
   - Harsh signs in once with `npx @21st-dev/cli login`.
   - `npx @21st-dev/cli find "<moment>" --type component` to search, then `find <id> --out <dir>` to copy the code.
   - Copying code uses an unlock. The free plan had 2 a day in December 2026, so shortlist first.
5. Build it by hand, when the moment is the signature or nothing fits the world.

Look at the live demo before choosing. If the sites cannot be opened, say so and do not pretend to have looked. Commands and limits change, so check the site's docs when one fails.

These libraries are React. On another stack, use them as reference and build the behaviour natively.

**Make it belong.** Everyone has access to the same components, so a stock one looks like everyone else's site. Restyle type, colour, radius, easing and wording to the world. Use at most one showpiece effect per screen. Animated gradient text, particle backgrounds and tilting cards straight from the box are a sign nobody was designing.

**Check before keeping a component:**

- Read the code and the packages it adds.
- Keyboard, focus, screen reader and touch all work.
- It has a reduced motion version. Add one if not.
- It stays smooth on a mid range phone, and stops when off screen.
- The licence allows this use. React Bits is MIT with the Commons Clause: fine inside a site or product, commercial included, but its components cannot be resold or redistributed as components, a bundle or a port. On 21st.dev, components belong to their authors, so check each one's licence before client or commercial use. Its terms forbid scraping the site, reusing its demo images and videos, and republishing components elsewhere without a visible link to the original.

## 5. Try it, don't just look at it

Use the finished thing in a real browser, on desktop and phone width:

- Go from arrival to the first win as a new visitor. Count the steps and note any hesitation.
- Click fast, click twice, go back, refresh midway, lose the connection.
- Do the core action ten times in a row. Anything that becomes annoying gets quieter or goes.
- Repeat with the keyboard only, and with reduced motion on.
- Record or capture the key interactions, because a still picture cannot prove motion.
