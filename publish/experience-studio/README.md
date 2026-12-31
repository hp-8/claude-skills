# Experience Studio

**Design with your own taste, not the AI's.**

A skill for Claude Code. Show it a few sites you love and a few you hate. It works out why, remembers it on your computer, and designs your next project with it.

![The same clinic brief designed for two different people: one quiet and nearly empty, one loud and hot pink](docs/two-tastes.jpg)

*Same brief, same facts, two taste files. On the left, someone who said "If it shouts I close it." On the right, someone who said "Beige is a coward's colour." Both people and the clinic are invented for this test.*

## Install

```
claude plugin marketplace add hp-8/experience-studio
claude plugin install experience-studio@experience-studio
```

Then, in Claude Code:

```
/experience-studio:experience-studio setup
```

It takes about five minutes. You can skip setup and use it straight away. It will just design without knowing you.

## What it does

- **Learns your taste.** Say "I love this site, it feels calm" or "I hate this". It studies the page and saves the reason, not the look, in a plain text file you can read, edit or delete.
- **Shows you before it builds.** You see a real first screen and a short explanation, and say yes or no. A no with a reason teaches it.
- **Shapes flows to the product.** Onboarding, signup, paywalls and checkout start from four questions: how much trust, how long until it helps, how much setup, how often people return.
- **Checks its psychology.** Every claim is marked strong, fair or thin, with a link. It includes a list of popular UX myths.
- **Refuses dark patterns.** No fake timers, guilt buttons or hidden renewals.

## Does it beat plain Claude?

In a small test, yes. We gave three briefs to plain Claude and to Claude with this skill, one attempt each, with no taste file. Two blind reviewers compared each pair, with the order swapped. The skill won all six verdicts.

| Brief | Verdicts for the skill | Typical score, plain | Typical score, skill |
|---|---|---|---|
| Physiotherapy clinic home page | 2 of 2 | 7 | 8 |
| Tax deduction tool landing page | 2 of 2 | 8 | 8 to 9 |
| Italian learning app onboarding | 2 of 2 | 7 to 8 | 8 to 9 |

![Clinic, plain Claude on the left and the skill on the right](docs/clinic.jpg)
![Tax tool, plain Claude on the left and the skill on the right](docs/tool.jpg)
![Italian app, plain Claude on the left and the skill on the right](docs/app.jpg)

**Read this before trusting it.** The reviewers were also Claude, not people. Three briefs is very few. Plain Claude did well, so the gap is modest. Builds with the skill took about one and a half times as long. Reviewers also found faults in ours: visible placeholders, one empty column and a wordy onboarding. We added rules for those and haven't rerun the test. The briefs and full notes are in [tests](tests/README.md), so run it yourself.

## Your taste file

- Personal: `~/.claude/experience-studio/taste.md`
- One project or client: `.experience-studio/taste.md` in that project

Nothing is sent to us. Claude reads the file like any other while it works. If you commit a project file, others with access can read it.

[Here's a real one](skills/experience-studio/reference/example-taste.md), from the person who made this.

## Good to know

- Studying live sites works best with Playwright, and recordings need ffmpeg. Without them, share screenshots.
- It suggests component libraries such as React Bits and 21st.dev. They have their own licences and limits.
- The evidence guide was researched in December 2026, mostly from abstracts and summaries. Open the source before quoting a number.

Made by [Harsh Patadia](https://harshpatadia.com). MIT licence.
