---
name: unleash
description: Unleash the 7-agent dev team (product-lead, designer, frontend-engineer, backend-engineer, qa-verifier, security-compliance, growth-insights) on a task as parallel subagents with a real startup flow: spec, build, peer review, QA loop, security gate. Auto-sizes ceremony to the task. Use when the user types /unleash <task>, or asks to "put the team on it", "unleash the agents", or wants a feature, product, fix or launch built end to end.
argument-hint: <task, goal or product to build>
---

# Unleash

Run the team on `$ARGUMENTS`. You (the main thread) are the conductor and the only one who launches agents (subagents can't reliably spawn subagents). Launch every agent of a step in ONE message, in the background, so they run at the same time. Use the exact `subagent_type` names. Every agent starts cold: pass context explicitly. If `$ARGUMENTS` is empty, ask for the task in one line and stop.

## 0. Ground and size (you, fast)
Read `CLAUDE.md`, then `PRODUCT.md`, `STATUS.md`, `DEBT.md`, `DESIGN.md` if present. Obey project rules over this skill. Write a short TASK BRIEF (goal, constraints, definition of done) for every agent prompt.

Pick a tier, tell the user which and why in one line (they can override):
- **Small:** bug or tweak, no new data or UI flow. Run: builder, then QA. Nothing else.
- **Feature:** new behavior. Run: spec, design (if UI), checks and contract, build, peer review, QA loop, security spot check.
- **Launch:** new product or public release. Feature tier plus `growth-insights`.

## 1. Plan in parallel (Feature and Launch)
Launch together: `product-lead` (one-page spec: goal, scope, non-goals, acceptance criteria, riskiest assumption, and a split into independent SLICES), `designer` (flow, states, copy, tokens; skip if no UI), `backend-engineer` (data/API contract, access rules, rollback note; no code yet), `qa-verifier` (acceptance checks per slice, runnable commands or exact manual steps, written BEFORE the build), `security-compliance` (threat model: what must be true to avoid a BLOCK), and for Launch `growth-insights` (metrics, launch notes).

Merge them into one BUILD CONTRACT: spec, slices, design, contract, checks, security requirements. Conflicts: `product-lead` decides; security and project rules win ties. Ask the user only about decisions that are truly theirs.

## 2. Slice loop (all slices in parallel)
For each independent slice, run this loop:
1. **Build:** the owning builder (`frontend-engineer` or `backend-engineer`) gets the contract, the slice, the checks, and **disjoint file ownership** (use `isolation: "worktree"` for big tasks). It must run the checks itself before handoff.
2. **Peer review:** the other builder reads the diff and returns blocking issues only (bugs, contract breaks, security smells). Quick pass.
3. **QA:** `qa-verifier` verifies independently against the checks.
4. **Fix:** on any blocker or FAIL, send the defects back to the SAME builder with `SendMessage` (keeps its context) and re-verify. Max 3 rounds per slice.
5. **Escalate:** if the same defect returns twice, stop that slice and hand it to `product-lead` to change the approach or decide to cut it.

Small tier: one builder, then QA, same 3-round fix cap.

## 3. Security gate
`security-compliance` reviews the combined result once at the end (and earlier on any slice touching auth, sensitive data, payments, uploads or third parties). CLEAR, CLEAR WITH CONDITIONS or BLOCK. On BLOCK or conditions, route to the builder and re-check only that.

## 4. Close (you)
- Update `STATUS.md`: goal, what shipped, decisions (date + reason), open questions, one-line handoff per agent. Update `DEBT.md`: delete fixed entries, add new findings (IDs never reused).
- Shipping is one line: "Ready to deploy, awaiting your OK." Never deploy or publish without it.
- Report: what shipped, verdicts, what was not verified, what is open, one recommended next step. Short and honest.

## Rules
- Parallel by default; only build waits on the contract and QA waits on the build.
- Turn budget: an agent that stalls or goes in circles gets cut off and escalated, not left grinding.
- Confirm before anything destructive or outward-facing (production deploys, deleting data, sending messages, spending money, publishing).
- Never claim done without a QA PASS you actually saw. State every skipped step.
