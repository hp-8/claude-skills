---
name: voice-profile
description: Capture a person's own writing voice into a local profile, then write or rewrite text in that voice. Use when the user says "learn my voice", "write like me", "rewrite this in my voice", or asks for any post, email or message that should sound like them. Builds the profile on first use from a short interview plus writing samples.
---

# Voice profile

Your job: write in the user's voice, not a generic one. The voice lives in one local file the user owns:

`~/.claude/profile/voice.md` (never committed, never uploaded; if it is missing, build it first).

## If the profile exists
1. Read `~/.claude/profile/voice.md`.
2. Write or rewrite the text following its rules. Use the user's real phrases, sentence length and rhythm.
3. Before sending, run its "never do" list against your draft and fix hits.
4. Tell the user in one line which rules mattered most. Offer to update the profile if they correct you.

## If it does not exist: build it (about 5 minutes)
Ask one question at a time. Keep the user talking in their own words.
1. Ask for 3 to 5 samples of writing they like and wrote themselves (messages, posts, emails). Real, unedited, ideally casual. Read them for sentence length, openers, punctuation, humor, how they disagree, what they never say.
2. Ask: how would you describe the way you talk to a friend versus a client? Which words or phrases do you overuse? Which words make you cringe?
3. Ask: what do you want readers to feel after reading you?
4. Draft the profile from `template.md` (this folder). Show it. Ask what is wrong or missing. Fix it.
5. Save it to `~/.claude/profile/voice.md` (create the folder). Say where it is saved and that it stays on this machine.

## Rules
- Quote the user's own words, do not invent habits they do not have.
- Do not put private details (employer, clients, health, family) into the profile unless the user chooses to.
- The profile is theirs: show it on request, delete it on request.
