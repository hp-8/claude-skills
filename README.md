# claude-skills

My own Claude skills and subagents, in the layout Claude Code reads from a repo:

- `.claude/skills/<name>/SKILL.md`: skills I wrote or personalized, including `voice-profile` and `identity-profile` templates anyone can use
- `.claude/agents/*.md`: 8 subagents (`unleash` launches these)

No third-party or default skills are included.

## Use on Claude Code on the web (cloud)
Cloud sessions only see the repo they clone. Work in a session on this repo, or copy `.claude/skills` and `.claude/agents` into the project repo you want them in.

## Use on this machine
`./install.sh` copies everything into `~/.claude/skills` and `~/.claude/agents`.
