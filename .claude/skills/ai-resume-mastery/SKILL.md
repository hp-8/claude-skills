---
name: ai-resume-mastery
description: >
  FAANG-level resume builder and rewriter for AI Engineers and AI Product Managers targeting
  mid-level roles (IC3–IC5 / L4–L6) at OpenAI, Anthropic, xAI, Google DeepMind, Meta AI,
  and Microsoft / Azure AI. Optimized for 80%+ ATS scores with AI-native signal density.

  Use this skill whenever someone wants to write, rewrite, improve, critique, or tailor a
  resume for an AI engineering role (LLM apps, agents, RAG, MLOps, inference) or an AI PM
  role (technical or product-led). Also trigger when the user asks "how do I make my resume
  better for OpenAI", "rewrite my resume for a DeepMind role", "what's missing from my AI PM
  resume", "help me write bullets for my LLM work", or anything involving resume quality,
  ATS scores, or FAANG bar for AI roles. If the user mentions a resume and an AI company or
  AI role in the same message, always use this skill.
---

# AI Resume Mastery

End-to-end resume builder for two tracks: **AI Engineer** and **AI Product Manager**.
Both are tuned for mid-level hiring bars at OpenAI, Anthropic, xAI, Google DeepMind,
Meta AI, and Microsoft / Azure AI.

Before rewriting anything, determine which track applies. If unclear, ask one question:
"Are you applying as an engineer who builds AI systems, or a PM who owns AI products?"

---

## Step 1: Gather missing signal before writing

A resume rewrite without the right inputs produces generic output. Before touching any bullets, ask for what's missing:

- What AI systems did you directly build or own? (not just "worked on")
- What metrics did you use to measure quality or performance? (latency, eval scores, accuracy, cost, adoption)
- What was the scale? (queries/day, users, model size, dataset size)
- Which specific models, frameworks, or infra did you use?
- For PM: how did you measure the AI feature's success post-launch?
- For PM: what did you own vs. influence with the model or data team?

Never fabricate numbers. Surface the ones the user knows but hasn't written down.

---

## Step 2: Structure check

Reorganize into exactly these sections in this order for mid-level:

1. Header
2. Summary
3. Experience
4. Projects (if relevant AI signal exists)
5. Skills
6. Education

Remove: Objectives, Interests, generic soft skill lists, anything older than 8 years
(collapse to 1–2 lines under "Earlier Experience").

**Header format:**
```
NAME  |  City, Country  |  email@domain.com  |  +XX-XXXXXXXX  |  github.com/user  |  linkedin.com/in/user
```
No photo. No full address. Add HuggingFace profile if the candidate has one.

---

## Step 3: Write the summary

2–3 lines only. Tailor per target company. Structure:
- Line 1: Who they are + years of experience + domain specialty
- Line 2: 2–3 capability themes matching the JD
- Line 3: One concrete quantified outcome + forward alignment to the company

See `references/templates.md` for company-specific summary templates.

---

## Step 4: Rewrite bullets

Every bullet follows this formula:

```
STRONG VERB + AI system/feature owned + measurable outcome + tech stack
```

**AI Engineer preferred verbs:** Designed, Engineered, Implemented, Optimized, Fine-tuned,
Deployed, Evaluated, Reduced, Automated, Orchestrated, Integrated, Benchmarked, Migrated, Shipped

**AI PM preferred verbs:** Defined, Launched, Led, Drove, Partnered, Prioritized, Shipped,
Owned, Aligned, Increased, Reduced, Grew, Shaped, Advocated, Measured

**Require at least one AI-specific metric per role:**
- Latency (P95/P99, TTFT, tokens/sec)
- Quality (BLEU, ROUGE, hallucination rate, eval win rate, retrieval precision@k)
- Cost (per-token cost, infra cost reduction, fine-tune cost)
- Scale (queries/day, users, model size, context window)
- Business (MAU, DAU, retention, CTR, ARR, NPS)

See `references/bullet-examples.md` for full worked examples per track and company.

**What to avoid — these are red flags for FAANG AI hiring:**
- "Worked on AI models" — no ownership, no specificity
- "Helped improve accuracy" — no number, no system
- "Responsible for LLM integration" — passive framing
- "Leveraged cutting-edge GenAI to drive synergies" — pure buzzword

---

## Step 5: Skills section

Group cleanly. No tag clouds. Only list what the candidate can defend in an interview.

**AI Engineer groups:**
- AI/ML: PyTorch, Hugging Face Transformers, LangChain, LlamaIndex, OpenAI API, Anthropic API
- Infra/MLOps: vLLM, Ray Serve, BentoML, MLflow, W&B, Docker, Kubernetes, Helm, Terraform
- Vector/Data: Pinecone, Weaviate, FAISS, pgvector, PostgreSQL, BigQuery, Kafka
- Cloud: AWS (SageMaker, Lambda, ECS), GCP (Vertex AI, Cloud Run), Azure ML
- Languages: Python (primary), TypeScript, Go, Bash

**AI PM groups:**
- AI/ML Concepts: LLMs, RAG, Fine-tuning, RLHF, Prompt Engineering, Evals, Embeddings
- Product: Roadmapping, PRDs, A/B Testing, OKRs, User Research, GTM
- Data/Analytics: SQL, Mixpanel, Amplitude, Looker, Python (light)
- Tools: Jira, Figma, Notion, Linear, Weights & Biases (monitoring)

Mirror exact JD keyword variants: "retrieval-augmented generation" not just "RAG" if the JD uses the full form.
For AI PM: do not over-claim technical depth. Hiring managers probe this specifically.

---

## Step 6: ATS pass

Before finalizing, verify:
- 6–8 AI-domain JD keywords appear verbatim in the resume body
- Summary and first bullet of top role contain the highest-weight JD terms
- No tables, columns, text boxes, images, or Unicode special characters
- Consistent date format: MM/YYYY – MM/YYYY throughout
- Single column layout only

Common ATS keywords by track — confirm these appear naturally (not stuffed):

*AI Engineer:* large language models, LLM, retrieval-augmented generation, RAG, fine-tuning,
RLHF, prompt engineering, vector database, MLOps, inference optimization, model evaluation

*AI PM:* roadmap, A/B testing, OKRs, cross-functional, user research, AI features,
model metrics, product launch, experiment framework, evaluation framework

---

## Step 7: Company tone calibration

Apply the right framing based on target company. Read `references/company-tuning.md`
for full per-company guidance. Quick reference:

| Company | Tone | What they weight |
|---|---|---|
| OpenAI / Anthropic / xAI | Precise, intellectually honest | Evals, safety reasoning, model internals |
| Google DeepMind | Balanced, rigorous | Scale, cross-team impact, learning agility |
| Meta AI | Outcome-driven, intense | Shipping velocity, A/B culture, ownership |
| Microsoft / Azure AI | Professional, platform-focused | Enterprise reliability, responsible AI, ecosystem |

---

## Final review checklist

- [ ] Header: complete, GitHub link present, no photo
- [ ] Summary: 2–3 lines, company-tailored, one concrete outcome
- [ ] Experience: every bullet has strong verb + AI metric + stack, no passive framing
- [ ] Projects: present if AI signal adds value; links included
- [ ] Skills: grouped, no inflation, JD-mirrored
- [ ] Education: after Experience and Skills for mid-level; no GPA unless strong + recent
- [ ] Formatting: single column, no tables, consistent dates, readable in 30 seconds
- [ ] ATS: 6–8 JD keywords present, top role leads with highest-weight terms
- [ ] Length: 1 page for under 7 years; max 2 pages for 7–10 years

---

## Reference files

Read these when you need depth beyond what's in this file:

- `references/templates.md` — Summary templates per track and company
- `references/bullet-examples.md` — Full worked bullet examples for AI Engineer and AI PM
- `references/company-tuning.md` — Detailed per-company culture signals, emphasis areas, and ATS keywords
