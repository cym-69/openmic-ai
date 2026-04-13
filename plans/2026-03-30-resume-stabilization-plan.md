# OpenMic AI Resume Stabilization Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restore a trustworthy local validation loop, identify the highest-leverage unfinished runtime/product gap, and ship one concrete improvement without disturbing existing user work.

**Architecture:** Start with environment and verification because the repo cannot currently self-validate. Once lint/test/build are trustworthy, inspect existing plans and runtime boundaries to pick a scoped improvement in the active Next.js app rather than the legacy Vite surface.

**Tech Stack:** Next.js 15, React 19, TypeScript, Prisma, Vitest, ESLint, Codex CLI

---

### Task 1: Restore validation loop

**Files:**
- Inspect: `package-lock.json`
- Verify: `package.json`
- Avoid touching unrelated dirty files in `legacy-vite-src/`

- [ ] Reproduce the current failure with `npm test`
- [ ] Confirm the missing Rollup optional dependency/root cause
- [ ] Repair local dependencies with the smallest safe action
- [ ] Re-run `npm run lint`, `npm test`, and `npm run build`
- [ ] Record any remaining failing surface before moving to feature work

### Task 2: Pick the next leverage point

**Files:**
- Inspect: `README.md`
- Inspect: `plans/foundation-runtime-stage-plan.md`
- Inspect: `plans/agent-decision-improvement-plan.md`
- Inspect: `src/server/repositories/state-repository.ts`
- Inspect: `src/server/services/live-performance-service.ts`
- Inspect: `src/server/services/dev-club-service.ts`

- [ ] Prefer active `src/` runtime work over `legacy-vite-src/`
- [ ] Choose one concrete gap with clear verification
- [ ] Keep scope compatible with current dirty worktree

### Task 3: Run Codex on the chosen task

**Files:**
- Modify only files relevant to the chosen scoped task
- Add/update tests before claiming success

- [ ] Give Codex a specific prompt with repo context, constraints, and verification commands
- [ ] Monitor execution and answer prompts if needed
- [ ] Re-run local verification after Codex finishes
- [ ] Summarize what changed and what remains
