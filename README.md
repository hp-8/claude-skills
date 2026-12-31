# claude-skills

My own Claude skills and subagents, in the layout Claude Code reads from a repo:

- `.claude/skills/<name>/SKILL.md`: skills I wrote or personalized, including `voice-profile` and `identity-profile` templates anyone can use
- `.claude/agents/*.md`: 8 subagents (`unleash` launches these)

No third-party or default skills are included.

## The business team

Seven desks that hand work to each other, plus three specialists. Start with `operator` and it sends you to the right one.

| Desk | Job |
|---|---|
| `operator` | Decides what to do and which desk does it |
| `marketing` | Who should know us, for what, and where |
| `content` | Makes the posts, videos and scripts, and learns from them |
| `sales` | Finds clients and takes them to signed |
| `offers` | What to sell, what it's worth, how to charge more |
| `treasurer` | Prices, terms, contracts and cash |
| `delivery` | Keeps clients happy, then gets proof and referrals |

Specialists: `outreach-intelligence`, `seo-analytics`, `launch-video-playbook`.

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
