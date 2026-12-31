# claude-skills

My own Claude skills and subagents, in the layout Claude Code reads from a repo:

- `.claude/skills/<name>/SKILL.md`: skills I wrote or personalized, including `voice-profile` and `identity-profile` templates anyone can use
- `.claude/agents/*.md`: 8 subagents (`unleash` launches these)

No third-party or default skills are included.

## The business team

Version one, five skills. Each works alone, and together they form a loop:

`marketing` picks who and what → `content` makes it → `sales` talks to the people it brings → what they say goes back to `marketing`

`outreach-intelligence` writes the first messages. `operator` decides what to do and sends work to the right place. They pass each other one six line card.

Waiting in this repo until they're needed: `offers`, `treasurer`, `delivery`, `seo-analytics`, `launch-video-playbook`. To switch one on, add it to `.claude-plugin/marketplace.json`.

**Install in Claude Code:**

```
/plugin marketplace add hp-8/claude-skills
/plugin install business-team@hp-skills
```

**Use on claude.ai:** run `python3 scripts/pack.py` and upload `dist/business-team.zip` as a plugin.

These hold ways of working only. Real clients, prices and results stay out of this repo.

## Use on Claude Code on the web (cloud)
Cloud sessions only see the repo they clone. Work in a session on this repo, or copy `.claude/skills` and `.claude/agents` into the project repo you want them in.

## Use on this machine
`./install.sh` copies everything into `~/.claude/skills` and `~/.claude/agents`.
