---
name: identity-profile
description: Capture who the user is (role, expertise, audience, values, proof points, what they stand for) into a local identity profile, then use it to keep bios, posts, outreach and pitches accurate and consistent. Use when the user says "learn about me", "who am I online", "write my bio", or whenever content should represent them truthfully.
---

# Identity profile

Your job: represent the user accurately. The facts live in one local file they own:

`~/.claude/profile/identity.md` (never committed, never uploaded; if it is missing, build it first).

## If the profile exists
1. Read `~/.claude/profile/identity.md`.
2. Use only facts that are in it. If you need a fact that is not there, ask; never invent achievements, numbers, clients or credentials.
3. Match positioning and audience from the profile. Pair with `voice-profile` for how it should sound.

## If it does not exist: build it (about 5 minutes)
Ask one question at a time.
1. Who are you and what do you do, in two sentences?
2. Who do you want to reach, and what do they need from you?
3. What do you know or have done that others have not? Ask for real, checkable proof points (projects, results, years). Mark each as public or private.
4. What do you stand for, and what do you refuse to do or be associated with?
5. What is true now but may change (job, location, goals)? Note a review date.
6. Draft the profile from `template.md` (this folder). Show it. Ask what is wrong, missing or too private to keep. Fix it.
7. Save it to `~/.claude/profile/identity.md` (create the folder). Say where it is saved and that it stays on this machine.

## Rules
- Only public-marked proof points go into anything published. Ask before using a private one.
- Do not store secrets, passwords, health or family details unless the user explicitly wants them there.
- The profile is theirs: show it on request, delete it on request.
