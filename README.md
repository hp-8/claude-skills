# claude-skills

My own Claude skills and subagents, in the layout Claude Code reads from a repo:

- `.claude/skills/<name>/SKILL.md`: skills I wrote or personalized, including `voice-profile` and `identity-profile` templates anyone can use
- `.claude/agents/*.md`: 8 subagents (`unleash` launches these)

No third-party or default skills are included.

## The business team

Five skills that find and win clients. Each works alone. Together they form one loop.

```mermaid
flowchart LR
    O[operator<br/>decides] --> M[marketing<br/>who and what]
    M --> C[content<br/>makes it]
    C --> S[sales<br/>talks to them]
    W[outreach-intelligence<br/>first messages] --- S
    S -- what buyers say --> M
```

| Skill | Ask it to | Try saying |
|---|---|---|
| `operator` | Decide what to do, and what to drop | "No pipeline and 5 hours a week. What do I do first?" |
| `marketing` | Choose who should know us, for what, and where. Plan campaigns and launches | "Plan the next 90 days on one page" |
| `content` | Make posts, scripts and videos, and learn from the numbers | "Turn this project into a week of posts" |
| `sales` | Find companies with the problem now, run calls, proposals and follow ups | "Who should I contact this week, and why them?" |
| `outreach-intelligence` | Write cold emails and sequences | "Write the first message to this company" |

You don't have to pick. Describe the problem and `operator` sends it to the right one. For the whole loop: "Take one idea all the way, from marketing to the first message."

### The card

Skills pass work to each other with six lines, so nobody asks you the same thing twice. You can fill one in yourself to skip ahead.

```
WHO:      the person, or the one kind of person
WHY NOW:  what happened, what they did, or the moment
SAY:      the one thing to land, or their exact words
PROOF:    true things we can show
NEXT:     one step, whose job, by when
LIMITS:   what we can't say or promise
```

### Install

In Claude Code:

```
/plugin marketplace add hp-8/claude-skills
/plugin install business-team@hp-skills
```

On claude.ai: run `python3 scripts/pack.py`, then upload `dist/business-team.zip` as a plugin.

To use just one, copy its folder from `.claude/skills`.

### Learn from your posts

Keep a small file of your posts and compare each with your own normal:

```
python3 .claude/skills/content/scripts/learn.py posts.csv
```

It needs the columns `platform` and `views`. Add `date`, `format`, `topic`, `hook`, `shares` and `leads` to see more.

### Growing it

Start small, and add a skill only when something real calls for it. These are written and waiting:

| When this happens | Switch on |
|---|---|
| People reply but can't see why it costs that much | `offers` |
| A client is about to sign | `treasurer` and `delivery` |
| People should find you by searching or asking an AI | `seo-analytics` |
| You're launching something | `launch-video-playbook` |

To switch one on, add its folder to `skills` in `.claude-plugin/marketplace.json` and raise the version. Every two weeks, ask what was used, what was ignored and what was missing. Change only that.

### What to expect

- Nothing is sent, posted or spent without your yes.
- They won't invent clients, numbers or results, and they'll say when something is weak.
- Nobody can promise viral. They help you take more good shots.
- Sources are listed inside the skills. Many are studies by companies that sell marketing or sales tools, and platform details change, so check before quoting.
- These are ways of working only. Keep real clients, prices and results out of this repo, because it's public.

## Use on Claude Code on the web (cloud)
Cloud sessions only see the repo they clone. Work in a session on this repo, or copy `.claude/skills` and `.claude/agents` into the project repo you want them in.

## Use on this machine
`./install.sh` copies everything into `~/.claude/skills` and `~/.claude/agents`.
