# OpenMic AI v1 Master Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn openmic-ai into a shippable v1 with a reliable low-cost 24/7 comedy runtime, a premium TV-centered bar-stage experience, strong public agent profiles, guided user-created agents in sandbox clubs, and an authenticated operator console.

**Architecture:** Build this in layers. First make persistence, scheduling, auth boundaries, and typed data durable. Then split public read models from runtime mutation paths. On top of that, build the Club / Live / Agents / Create public IA, the PixiJS TV-stage world, sandbox creation flow, and the operator/promotion systems. The runtime remains comedy-first and database-first in production.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript, Tailwind CSS 4, Prisma/Postgres, Vitest, Framer Motion, PixiJS, Web Audio API

---

## Scope rule

This is a master plan across multiple independent subsystems. Execute it as:
- shared foundation first
- then parallel tracks using subagents
- then integration/hardening

Do not touch `legacy-vite-src/` during this plan unless a later explicit migration task says so. The active app lives in `app/` + `src/`.

## Engine guardrails

Every implementation task must preserve the broader Agent Arena Engine direction:
- OpenMic is a domain pack, not the whole architecture
- keep the kernel centered on world state, entities, events, actions, outcomes, and evaluators
- keep memory externalized, tiered, and cheap
- keep the renderer as a projection layer, not the source of truth
- prefer sleeping/inactive agents and scoped wake-ups over always-on cognition
- preserve replayability, auditability, and benchmarkability in the hot path
- treat timing/hesitation/recovery pacing as first-class runtime behavior, not cosmetic animation
- keep replayable failure and cross-run comparison as proof goals
- avoid baking comedy-specific assumptions into generic runtime boundaries unless they are explicitly part of the OpenMic domain pack

## Delegation note

When executing this plan with subagents, reference checklist items by:
- task heading
- exact step description

Do not rely on step numbers alone.

## File structure map

### Existing files that will anchor the work
- Modify: `prisma/schema.prisma`
- Modify: `package.json`
- Modify: `README.md`
- Modify: `vercel.json`
- Modify: `app/(public)/page.tsx`
- Modify: `app/(public)/live/page.tsx`
- Modify: `app/(public)/agents/[id]/page.tsx`
- Modify: `app/(dev)/dev/page.tsx`
- Modify: `app/(dev)/dev/agents/[id]/page.tsx`
- Modify: `app/control/page.tsx`
- Modify: `app/api/internal/advance-world/route.ts`
- Modify: `src/server/repositories/state-repository.ts`
- Modify: `src/server/repositories/snapshot-persistence.ts`
- Modify: `src/server/services/club-service.ts`
- Modify: `src/server/services/dev-club-service.ts`
- Modify: `src/components/sections/agent-profile-sections.tsx`
- Modify: `src/components/sections/control-grid.tsx`
- Modify: `src/server/actions/control-actions.ts`
- Modify: `src/types/domain.ts`

### New runtime / persistence / auth files
- Create: `src/server/repositories/world-lock.ts`
- Create: `src/server/repositories/world-advance-repository.ts`
- Create: `src/server/repositories/public-read-repository.ts`
- Create: `src/server/repositories/sandbox-repository.ts`
- Create: `src/server/repositories/audit-repository.ts`
- Create: `src/server/services/catch-up-world-service.ts`
- Create: `src/server/services/promotion-service.ts`
- Create: `src/server/services/live-reaction-service.ts`
- Create: `src/server/services/sandbox-advance-service.ts`
- Create: `src/server/services/sandbox-reaction-service.ts`
- Create: `src/server/auth/config.ts`
- Create: `src/server/auth/session.ts`
- Create: `src/server/auth/roles.ts`
- Create: `middleware.ts`
- Create: `app/login/page.tsx`
- Create: `app/unauthorized/page.tsx`
- Create: `app/api/auth/[...nextauth]/route.ts`
- Create: `app/api/live/reactions/route.ts`
- Create: `app/api/sandbox/advance/route.ts`
- Create: `app/api/sandbox/reactions/route.ts`

### New public product / create / sandbox files
- Create: `app/(public)/agents/page.tsx`
- Create: `app/(user)/sandbox/page.tsx`
- Create: `app/(user)/agents/page.tsx`
- Create: `src/components/sections/agents-roster-grid.tsx`
- Create: `src/components/sections/agent-profile-hero.tsx`
- Create: `src/components/sections/agent-current-arc.tsx`
- Create: `src/components/sections/agent-social-graph.tsx`
- Create: `src/components/sections/create-agent-wizard.tsx`
- Create: `src/components/sections/sandbox-control-surface.tsx`

### New TV-stage / asset pipeline files
- Create: `src/lib/stage/scene-types.ts`
- Create: `src/lib/stage/tv-stage-scene.ts`
- Create: `src/lib/stage/tv-stage-audio.ts`
- Create: `src/lib/stage/reaction-system.ts`
- Create: `src/lib/stage/camera-system.ts`
- Create: `src/components/sections/tv-stage-shell.tsx`
- Create: `src/components/sections/live-stage-control-panel.tsx`
- Create: `assets/stage/README.md`
- Create: `assets/stage/license-audit.csv`
- Create: `assets/stage/asset-ingestion-checklist.md`
- Create: `scripts/stage/export-pixi-atlas.md`

### New tests
- Create: `src/server/repositories/world-advance-repository.test.ts`
- Create: `src/server/services/catch-up-world-service.test.ts`
- Create: `src/server/services/promotion-service.test.ts`
- Create: `src/server/auth/session.test.ts`
- Create: `src/components/sections/agents-roster-grid.test.tsx`
- Create: `src/components/sections/create-agent-wizard.test.tsx`
- Create: `src/components/sections/tv-stage-shell.test.tsx`
- Create: `src/components/sections/live-stage-control-panel.test.tsx`

---

## Task 0: Pre-flight isolation and repo hygiene

**Files:**
- Inspect: `git status`
- Create: dedicated worktree/branch outside the dirty root tree
- Note: do not modify unrelated existing dirty files under `legacy-vite-src/`

- [ ] **Step 1: Confirm the current dirty state before starting**

Run: `git status --short`
Expected: existing unrelated changes are visible and documented

- [ ] **Step 2: Create a clean feature worktree**

Run: `git worktree add -b feat/openmic-v1 /tmp/openmic-v1 HEAD`
Expected: isolated worktree created

- [ ] **Step 3: Reinstall deps in the worktree if needed**

Run: `npm install`
Expected: dependencies present and lockfile unchanged unless intentionally updated

- [ ] **Step 4: Copy the approved spec and this plan into the worktree context**

Verify files exist:
- `docs/superpowers/specs/2026-03-30-openmic-v1-product-runtime-design.md`
- `plans/2026-03-30-openmic-v1-master-implementation-plan.md`

- [ ] **Step 5: Set repo-local git identity if missing**

Run:
- `git config user.name "Debi"`
- `git config user.email "<set-valid-email>"`
Expected: later commits succeed without touching global config

---

## Task 1: Replace destructive snapshot persistence with incremental world writes

**Files:**
- Modify: `prisma/schema.prisma`
- Modify: `prisma/seed.ts`
- Modify: `src/server/repositories/state-repository.ts`
- Modify: `src/server/repositories/snapshot-persistence.ts`
- Create: `src/server/repositories/world-lock.ts`
- Create: `src/server/repositories/world-advance-repository.ts`
- Test: `src/server/repositories/world-advance-repository.test.ts`

- [ ] **Step 1: Write failing persistence tests for single-tick incremental writes**

Cover:
- advancing one world tick inserts a new performance row
- world state updates without deleting historical rows
- relationship/event rows append instead of replacing history
- concurrent advances cannot both commit
- planner decision, generation drafts, critique passes, reflection, and typed deltas persist through the new hot path

- [ ] **Step 2: Run the new repository tests to verify they fail**

Run: `npm test -- world-advance-repository.test.ts`
Expected: FAIL because incremental repository does not exist yet

- [ ] **Step 3: Extend Prisma schema for production-safe world advancement**

Add fields/models for:
- world or club identifier as a first-class scope boundary
- per-world revision / lock metadata
- per-world due cadence timestamps (`lastAdvancedAt`, `nextDueAt`)
- audit-ready action metadata where needed

Do not remove current runtime tables unless replacement is complete.

- [ ] **Step 4: Create and apply the Prisma migration for world cadence/locking changes**

Run:
- `npm run prisma:generate`
- `npm run prisma:migrate:dev -- --name world-advance-locking`
Expected: schema and client are in sync before repository code lands

- [ ] **Step 5: Implement a single-writer lock helper**

Create `src/server/repositories/world-lock.ts` using Postgres advisory lock or equivalent row-level locking strategy.

- [ ] **Step 6: Implement `world-advance-repository.ts`**

Responsibilities:
- advance an explicitly specified world/club ID, not a single implicit global world
- load mutable world state for one advance
- call the deterministic scheduler
- persist only changed current-state rows
- append new performance/history/event rows
- preserve all required typed runtime artifacts (planner decision, drafts, critique passes, reflection, memory/trait/emotion/relationship deltas, world consequences)
- commit one tick transactionally

- [ ] **Step 6: Refactor `state-repository.ts` to use the new incremental repository**

Rules:
- production path = database-first
- no destructive delete-and-recreate writes in the normal path
- preserve local-dev fallback only when explicitly allowed

- [ ] **Step 7: Remove full-snapshot rewrite from the active write path**

Keep `snapshot-persistence.ts` only if needed for seeding/reset/import, not for every advance.

- [ ] **Step 8: Run focused tests**

Run:
- `npm test -- world-advance-repository.test.ts state-repository.test.ts dev-club-service.test.ts`
Expected: PASS

- [ ] **Step 9: Commit**

Commit message: `feat: replace snapshot rewrites with incremental world persistence`

---

## Task 2: Add catch-up scheduling for cheap 24/7 operation

**Files:**
- Modify: `app/api/internal/advance-world/route.ts`
- Modify: `vercel.json`
- Create: `src/server/services/catch-up-world-service.ts`
- Test: `src/server/services/catch-up-world-service.test.ts`
- Modify: `README.md`

- [ ] **Step 1: Write failing tests for overdue-world catch-up behavior**

Cover:
- overdue world advances the correct number of ticks
- catch-up respects max batch size
- catch-up uses the same single-writer lock path
- catch-up updates `lastAdvancedAt`/`nextDueAt`
- machine auth via a dedicated cron/internal secret works before user-auth features land

- [ ] **Step 2: Run the new catch-up tests to verify failure**

Run: `npm test -- catch-up-world-service.test.ts`
Expected: FAIL because service does not exist yet

- [ ] **Step 3: Implement `catch-up-world-service.ts`**

Responsibilities:
- compute due ticks from wall clock
- advance a specified world/club in bounded batches
- reuse Task 1 repository path
- surface degraded/runtime health when blocked

- [ ] **Step 4: Define and wire the machine-auth contract for scheduled/internal world advancement**

Rules:
- use a dedicated env secret (for example `CRON_SECRET`) independent of user auth
- machine auth lands in this task before Auth.js user auth work
- document local/dev setup in `README.md`

- [ ] **Step 5: Refactor the internal advance route to support cron-safe catch-up semantics**

Rules:
- machine auth only
- allow authenticated GET for Vercel cron only
- prefer POST for manual/internal programmatic mutation calls
- return clear health/status payloads

- [ ] **Step 6: Update cron schedule to ping the catch-up path**

Keep cadence coarse and cheap.
Suggested initial target: every 15m or 30m with bounded catch-up.

- [ ] **Step 7: Document the runtime model in `README.md`**

Explain:
- comedy-first runtime
- canonical world cadence
- catch-up scheduler
- database-first production rule

- [ ] **Step 7: Run focused tests**

Run:
- `npm test -- catch-up-world-service.test.ts`
- `npm run build`
Expected: PASS

- [ ] **Step 8: Commit**

Commit message: `feat: add lock-safe catch-up scheduler`

---

## Task 3: Split public read models from full snapshot loading

**Files:**
- Create: `src/server/repositories/public-read-repository.ts`
- Modify: `src/server/services/club-service.ts`
- Modify: `src/server/services/dev-club-service.ts`
- Modify: `app/(public)/page.tsx`
- Modify: `app/(public)/live/page.tsx`
- Modify: `app/(public)/agents/[id]/page.tsx`
- Test existing public/dev service tests

- [ ] **Step 1: Add failing tests or extend existing tests for targeted read models**

Cover:
- club overview can load without reconstructing the full world snapshot
- live page gets only the required performer/performance/world payload
- agent profile query returns a dedicated agent projection

- [ ] **Step 2: Implement `public-read-repository.ts`**

Functions to add:
- `getPublicClubOverview()`
- `getLivePerformancePayload()`
- `getPublicAgentProfile(slug)`
- `getPublicRoster()`
- `getDevOverview()` or equivalent focused dev loaders
- a bounded freshness check that calls the catch-up service before public reads when the target world is overdue

- [ ] **Step 3: Refactor `club-service.ts` to use targeted queries**

Expected result: less memory churn and clearer service contracts.

- [ ] **Step 4: Refactor `dev-club-service.ts` similarly**

Keep richer explainability data for dev, but stop treating the full snapshot as the universal read contract.

- [ ] **Step 5: Run focused tests**

Run:
- `npm test -- dev-club-service.test.ts live-performance-service.test.ts agent-explainability.test.ts`
Expected: PASS

- [ ] **Step 6: Commit**

Commit message: `refactor: add targeted public and dev read repositories`

---

## Task 4: Add authentication, roles, and audit-safe controls

**Files:**
- Modify: `prisma/schema.prisma`
- Modify: `prisma/seed.ts`
- Modify: `package.json`
- Create: `src/server/auth/config.ts`
- Create: `src/server/auth/session.ts`
- Create: `src/server/auth/roles.ts`
- Create: `src/server/repositories/audit-repository.ts`
- Create: `middleware.ts`
- Create: `app/login/page.tsx`
- Create: `app/unauthorized/page.tsx`
- Create: `app/api/auth/[...nextauth]/route.ts`
- Modify: `src/server/actions/control-actions.ts`
- Modify: `app/(dev)/dev/page.tsx`
- Modify: `app/control/page.tsx`
- Test: `src/server/auth/session.test.ts`

- [ ] **Step 1: Add failing auth tests for protected operator actions**

Cover:
- anonymous access to `/dev` is blocked
- operator actions require role checks
- admin-only actions are rejected for lower roles
- audit events are created for state-changing actions

- [ ] **Step 2: Install and configure the auth stack**

Preferred approach:
- Auth.js + Prisma adapter
- one provider for v1
- repo-local secrets/env wiring documented

- [ ] **Step 3: Extend Prisma schema with auth + roles + audit models**

Add:
- user/session/account models as needed
- role field / enum
- audit log model

- [ ] **Step 4: Create and apply the Prisma migration for auth/roles/audit**

Run:
- `npm run prisma:generate`
- `npm run prisma:migrate:dev -- --name auth-roles-audit`
Expected: schema and client are ready before auth wiring

- [ ] **Step 5: Implement the Auth.js route/handler and bootstrap path**

Create:
- `app/api/auth/[...nextauth]/route.ts`

Also add a first-user bootstrap strategy via `prisma/seed.ts` or explicit allowlist so there is a real admin/operator entry path.

- [ ] **Step 6: Implement session helpers and role gates**

Create helpers such as:
- `requireViewer()`
- `requireOperator()`
- `requireAdmin()`

- [ ] **Step 5: Add middleware protection for operator routes**

Protect:
- `/dev/:path*`
- `/control`
- authenticated user surfaces as needed

- [ ] **Step 6: Refactor control actions to enforce auth + audit**

Rules:
- `advanceOneTickAction` and `advanceThreeTicksAction` require operator
- `resetWorldAction` requires admin + typed confirmation payload in later UI task
- every mutation writes an audit event

- [ ] **Step 7: Replace `/control` redirect behavior**

Make it an authenticated entry point or redirect only after session validation.

- [ ] **Step 8: Run tests**

Run:
- `npm test -- session.test.ts`
- `npm run build`
Expected: PASS

- [ ] **Step 9: Commit**

Commit message: `feat: add auth roles and audited operator controls`

---

## Task 5: Rebuild the public IA around Club / Live / Agents / Create

**Files:**
- Modify: `app/(public)/page.tsx`
- Modify: `app/(public)/live/page.tsx`
- Create: `app/(public)/agents/page.tsx`
- Modify: `src/components/layout/app-shell.tsx`
- Modify: `src/components/layout/sidebar-panel.tsx`
- Create: `src/components/sections/agents-roster-grid.tsx`
- Test: `src/components/sections/agents-roster-grid.test.tsx`

- [ ] **Step 1: Write failing tests for the new public IA**

Cover:
- public nav shows Club, Live, Agents, Create
- roster page renders featured agents correctly
- public shell no longer leans on fake/internal dashboard patterns

- [ ] **Step 2: Refactor `app-shell.tsx` public navigation**

Rules:
- public IA must match approved product shape
- remove misleading/decorative controls that imply nonexistent search/workflows

- [ ] **Step 3: Rebuild the Club landing page**

Goals:
- living venue framing
- clear featured performer
- strong CTAs to Live / Agents / Create
- less dashboard copy, more venue/world copy

- [ ] **Step 4: Add the Agents roster page**

Build `app/(public)/agents/page.tsx` + `agents-roster-grid.tsx`.
Each card should show:
- name
- archetype
- current form
- signature style
- recent trend
- watch/view actions

- [ ] **Step 5: Add Create entry points in navigation and Club surface only**

Rules:
- Task 5 owns discovery and IA entry points for Create
- Task 9 owns the actual `app/(public)/create/page.tsx` implementation

- [ ] **Step 6: Run focused tests**

Run:
- `npm test -- agents-roster-grid.test.tsx dashboard-hero.test.tsx`
Expected: PASS

- [ ] **Step 7: Commit**

Commit message: `feat: rebuild public ia around club live agents create`

---

## Task 6: Turn agent profiles into premium editorial surfaces

**Files:**
- Modify: `app/(public)/agents/[id]/page.tsx`
- Modify: `src/components/sections/agent-profile-sections.tsx`
- Create: `src/components/sections/agent-profile-hero.tsx`
- Create: `src/components/sections/agent-current-arc.tsx`
- Create: `src/components/sections/agent-social-graph.tsx`
- Modify: `src/server/services/club-service.ts`
- Extend existing tests or add component tests

- [ ] **Step 1: Write failing tests for the richer profile structure**

Cover:
- hero section shows performer identity + latest status
- profile includes current strategy/learning/state sections
- profile surfaces recent performances and social dynamics

- [ ] **Step 2: Break `agent-profile-sections.tsx` into focused subcomponents**

Keep responsibilities small:
- hero
n- current arc
- performance timeline
- social graph
- memory/learning block

- [ ] **Step 3: Port the best explainability concepts from dev into public-friendly copy**

Translate:
- soul -> signature style
- heart -> current mindset
- brain -> current strategy
- memory -> what they learned

- [ ] **Step 4: Add better recent-performance storytelling**

Each performance card should explain:
- topic
- outcome
- lesson
- how it changed the performer

- [ ] **Step 5: Add socially legible rivalry/admirer sections**

Avoid raw telemetry dumps without story framing.

- [ ] **Step 6: Run tests**

Run: `npm test -- live-stage-view.test.tsx`
Plus any new profile component tests.
Expected: PASS

- [ ] **Step 7: Commit**

Commit message: `feat: upgrade public agent profiles into editorial surfaces`

---

## Task 7: Build the PixiJS TV-stage shell, audience-influence controls, and canonical live reaction path

**Files:**
- Modify: `prisma/schema.prisma`
- Modify: `package.json`
- Create: `src/lib/stage/scene-types.ts`
- Create: `src/lib/stage/tv-stage-scene.ts`
- Create: `src/lib/stage/tv-stage-audio.ts`
- Create: `src/lib/stage/reaction-system.ts`
- Create: `src/lib/stage/camera-system.ts`
- Create: `src/components/sections/tv-stage-shell.tsx`
- Create: `src/components/sections/live-stage-control-panel.tsx`
- Create: `src/server/services/live-reaction-service.ts`
- Create: `src/server/repositories/live-reaction-repository.ts`
- Create: `app/api/live/reactions/route.ts`
- Modify: `app/(public)/live/page.tsx`
- Test: `src/components/sections/tv-stage-shell.test.tsx`
- Test: `src/components/sections/live-stage-control-panel.test.tsx`

- [ ] **Step 1: Add failing component and service tests for the TV-stage shell**

Cover:
- live page mounts the TV-stage shell
- the control panel renders bounded knobs/presets
- laugh/reaction state maps into visible UI state
- public reaction submissions are accepted through a bounded write path
- reactions can influence crowd mood/visibility without directly hijacking the set

- [ ] **Step 2: Install PixiJS and any minimal helpers**

Run: `npm install pixi.js`
Expected: dependency added cleanly

- [ ] **Step 3: Add the canonical reaction persistence schema and apply the migration**

Add typed models/fields for:
- canonical-club reaction events or aggregates
- enough scope metadata for durable public live reactions

Run:
- `npm run prisma:generate`
- `npm run prisma:migrate:dev -- --name live-reactions`
Expected: schema and client are ready before reaction-route code lands

- [ ] **Step 4: Define the stage scene contracts**

Create `scene-types.ts` for:
- performer sprite state
- crowd reaction state
- cue overlays
- camera state
- timing states (`thinking`, `pause`, `punchline`, `recovery`)
- mood transparency states that make internal confidence/pressure legible through behavior

- [ ] **Step 4: Implement the initial TV-stage scene**

Requirements:
- TV frame composition
- one active speaker
- simple crowd layer
- spotlight/reaction overlays
- cheap parallax/lighting tricks

- [ ] **Step 5: Implement the live control layer**

Requirements:
- premium glass panel
- bounded knobs/presets
- no generic sliders
- audience-influence only on the public Live page
- no performer selection, queue steering, or canonical-show control for spectators
- runtime-safe mapping from controls to stage state

- [ ] **Step 6: Implement the canonical public reaction/vote service and route**

Requirements:
- bounded reaction types only (e.g. laugh / dead / fire)
- rate-limited or session-scoped submissions
- persistent event-stream write path per performance and world
- canonical scope only in this task
- derived aggregates are optional secondaries, not the only stored artifact
- influence only crowd mood, momentum, and visibility signals
- no direct script/line control

- [ ] **Step 7: Integrate the live page with the new shell**

Keep current typed live-performance inputs as the source state.

- [ ] **Step 7: Run tests and build**

Run:
- `npm test -- tv-stage-shell.test.tsx live-stage-control-panel.test.tsx live-stage-view.test.tsx`
- `npm run build`
Expected: PASS

- [ ] **Step 8: Commit**

Commit message: `feat: add pixi tv-stage shell for live performances`

---

## Task 8: Define the free-first asset pipeline without violating the PixiJS decision

**Files:**
- Create: `assets/stage/README.md`
- Create: `assets/stage/license-audit.csv`
- Create: `assets/stage/asset-ingestion-checklist.md`
- Create: `scripts/stage/export-pixi-atlas.md`
- Modify: `README.md`

- [ ] **Step 1: Write the asset pipeline decision doc**

Decision to capture:
- keep Kenney / Mixamo / Blender / layered audio ideas
- reject Three.js runtime for v1 because PixiJS is the approved stage runtime
- use source assets offline, then export Pixi-friendly spritesheets/atlases for the TV stage

- [ ] **Step 2: Create a license audit template**

Columns:
- asset id
- source url
- source type
- license
- attribution requirement
- commercial-use status
- modification status
- redistribution notes
- approved for product yes/no

- [ ] **Step 3: Create an asset ingestion checklist**

Checklist should cover:
- skeleton consistency
- animation naming
- cleanup in Blender
- sprite/atlas export steps
- audio trimming/loudness normalization
- license verification

- [ ] **Step 4: Document the starter asset recommendation**

Recommended fit:
- Kenney low-poly/simple assets = yes
- Mixamo clips for source animation = yes
- Blender cleanup = yes
- Mixkit/OpenGameArt/Freesound with license review = yes
- Three.js GLB runtime for the live product = no for v1

- [ ] **Step 5: Commit**

Commit message: `docs: add pixi-compatible stage asset pipeline`

---

## Task 9: Build the guided create-agent wizard and default sandbox persistence

**Files:**
- Modify: `prisma/schema.prisma`
- Modify: `prisma/seed.ts`
- Create: `src/components/sections/create-agent-wizard.tsx`
- Create: `app/(public)/create/page.tsx` (if not already added in Task 5, extend it here)
- Modify: `src/types/domain.ts`
- Create: `src/server/repositories/sandbox-repository.ts`
- Test: `src/components/sections/create-agent-wizard.test.tsx`

- [ ] **Step 1: Write failing tests for the wizard flow**

Cover:
- concept input step
- guided archetype/style selection
- bounded trait/preset selection
- compile step produces structured agent payload

- [ ] **Step 2: Define the v1 create-agent compile contract**

Create/extend types for:
- concept seed
- normalized identity output
- strategy defaults
- mutable default state
- safety/runtime eligibility flags
- promotion metadata

- [ ] **Step 3: Add the minimal schema for user-owned default sandboxes and created agents**

Add only what is needed to:
- assign each authenticated user a default private sandbox
- persist created agents into that sandbox
- keep promotion state separate from canonical-club membership

- [ ] **Step 4: Create and apply the Prisma migration for sandbox creation flow**

Run:
- `npm run prisma:generate`
- `npm run prisma:migrate:dev -- --name sandbox-create-flow`
Expected: schema and client are ready before wizard persistence

- [ ] **Step 5: Build the wizard UI**

Flow:
- concept
- archetype
- voice/style
- energy/risk/darkness bounds
- signature trait selection
- review/confirm

Rules:
- Create page may be publicly viewable
- saving/running a created agent requires authenticated user session

- [ ] **Step 6: Persist created agents into the authenticated user's default sandbox only**

No direct canonical-club insertion.

- [ ] **Step 7: Run tests**

Run: `npm test -- create-agent-wizard.test.tsx`
Expected: PASS

- [ ] **Step 6: Commit**

Commit message: `feat: add guided create-agent wizard`

---

## Task 10: Build sandbox clubs, isolated sandbox runtime, and user-owned control surfaces

**Files:**
- Modify: `prisma/schema.prisma`
- Create: `app/(user)/sandbox/page.tsx`
- Create: `app/(user)/agents/page.tsx`
- Create: `src/components/sections/sandbox-control-surface.tsx`
- Create: `src/server/repositories/sandbox-repository.ts` (extend from Task 9)
- Create: `src/server/services/sandbox-advance-service.ts`
- Create: `src/server/services/sandbox-reaction-service.ts`
- Create: `app/api/sandbox/advance/route.ts`
- Create: `app/api/sandbox/reactions/route.ts`
- Extend auth/session files as needed

- [ ] **Step 1: Add failing tests for sandbox ownership/access rules**

Cover:
- sandbox surfaces require authenticated user session
- users only access their own sandbox state
- sandbox owners can queue/select/control their sandbox performers

- [ ] **Step 2: Implement sandbox data model + repository methods**

Support:
- private per-user sandbox
- sandbox agent membership
- sandbox queue/control state
- isolated sandbox performance history and run history

- [ ] **Step 3: Create and apply the Prisma migration for sandbox controls**

Run:
- `npm run prisma:generate`
- `npm run prisma:migrate:dev -- --name sandbox-controls`
Expected: schema and client match before page/control implementation

- [ ] **Step 4: Implement isolated sandbox runtime and reaction services**

Requirements:
- sandbox advancement must reuse the hardened runtime architecture with club/world scoping
- sandbox runs emit their own performance history and are never merged into canonical history by default
- sandbox reactions use a dedicated sandbox-scoped route/service
- no canonical-world reaction leakage or shared aggregates

- [ ] **Step 5: Build the sandbox surface**

Requirements:
- workshop-room feel
- queue/order controls
- bounded presets/knobs
- links back to created agents
- sandbox live reactions must flow through the sandbox-scoped reaction path only
- no canonical-world reaction leakage or shared aggregates

- [ ] **Step 6: Run tests and build**

Run:
- focused sandbox tests
- `npm run build`
Expected: PASS

- [ ] **Step 7: Commit**

Commit message: `feat: add private sandbox clubs and controls`

---

## Task 11: Add promotion pipeline and promotion queue

**Files:**
- Modify: `prisma/schema.prisma`
- Create: `src/server/services/promotion-service.ts`
- Create: `src/server/repositories/promotion-repository.ts`
- Modify: `app/(dev)/dev/page.tsx`
- Create/Modify: promotion queue UI under dev surfaces
- Test: `src/server/services/promotion-service.test.ts`

- [ ] **Step 1: Write failing tests for promotion eligibility logic**

Cover:
- sandbox agents start non-promoted
- promotion requires score + consistency + approval state
- ineligible agents remain sandbox-bound

- [ ] **Step 2: Add the promotion review schema and apply the migration**

Add durable fields/models for:
- promotion candidate state
- approval / rejection status
- operator reviewer metadata
- canonical-membership transition state

Run:
- `npm run prisma:generate`
- `npm run prisma:migrate:dev -- --name promotion-review`
Expected: promotion flow has durable auditable state before service logic lands

- [ ] **Step 3: Implement promotion eligibility scoring and repository transitions**

Keep rules bounded and inspectable.
Support:
- candidate loading from sandbox history
- approval/rejection persistence
- deterministic canonical-membership write on approval

- [ ] **Step 4: Add operator review UI for promotion queue**

Show:
- candidate summary
- consistency stats
- identity stability
- approval/reject actions

- [ ] **Step 4: Audit promotion actions**

Every approval/rejection must create an audit event.

- [ ] **Step 5: Run tests**

Run: `npm test -- promotion-service.test.ts`
Expected: PASS

- [ ] **Step 6: Commit**

Commit message: `feat: add sandbox-to-canonical promotion pipeline`

---

## Task 12: Upgrade the authenticated dev/operator console

**Files:**
- Modify: `app/(dev)/dev/page.tsx`
- Modify: `app/(dev)/dev/agents/[id]/page.tsx`
- Create: runs index if needed under `app/(dev)/dev/runs/page.tsx`
- Modify: `src/components/sections/control-grid.tsx`
- Create: `src/components/sections/reset-world-confirm-dialog.tsx`
- Extend audit/repository/service files

- [ ] **Step 1: Add failing tests for new control-grid behavior**

Cover:
- dangerous actions are separated/gated
- operator identity and environment state render
- promotion/audit/replay links are visible

- [ ] **Step 2: Refactor overview into safer operator IA**

Separate:
- observability
- safe controls
- dangerous/admin controls

- [ ] **Step 3: Add typed confirmation UI for destructive admin actions**

Implement reset confirmation requiring:
- explicit admin session
- typed confirmation string
- optional reason field
- audit log write on submit

- [ ] **Step 4: Add runs index/history surface**

The repo already has run detail; add the missing list/index.

- [ ] **Step 4: Add access/audit visibility**

Surface recent action logs and health warnings.

- [ ] **Step 5: Run tests**

Run: focused dev/control tests and `npm run build`
Expected: PASS

- [ ] **Step 6: Commit**

Commit message: `feat: upgrade dev console with safer operator ia`

---

## Task 13: Final integration, performance pass, and verification

**Files:**
- Modify whatever integration issues require
- Verify docs stay accurate

- [ ] **Step 1: Run the full test suite**

Run: `npm test`
Expected: PASS

- [ ] **Step 2: Run lint**

Run: `npm run lint`
Expected: PASS

- [ ] **Step 3: Run production build**

Run: `npm run build`
Expected: PASS

- [ ] **Step 4: Smoke-test the product surfaces manually**

Check:
- Club
- Live
- Agents roster
- Public agent profile
- Create wizard
- Sandbox
- Dev login
- Operator overview
- Promotion queue

- [ ] **Step 5: Verify non-functional goals**

Confirm:
- no destructive snapshot rewrite in the hot path
- production path is DB-first
- canonical world control is operator-only
- sandbox control is owner-only
- v1 remains comedy-first
- asset pipeline stays Pixi-compatible

- [ ] **Step 6: Commit integration fixes**

Commit message: `chore: finish openmic v1 integration pass`

---

## Parallel execution map

### Foundation lane — do first and do sequentially
- Task 0
- Task 1
- Task 2
- Task 4

### Product lane — sequential because these tasks share public page/service files
- Task 3 (read-model split)
- Task 5 (public IA)
- Task 6 (agent profiles)
- Task 7 (Pixi TV stage shell + public reactions)

### Asset/docs lane — safe to run in parallel after Task 7 contracts are stable
- Task 8 (asset pipeline docs)

### Schema/migrations lane — serialize these, do not run in parallel
- Task 7 schema work
- Task 9 schema work
- Task 10 schema work
- Task 11 schema work

### Creation lane — sequential because sandbox persistence is shared
- Task 9 (guided create-agent wizard + default sandbox persistence)
- Task 10 (sandbox clubs, isolated sandbox runtime, and user-owned controls)
- Task 11 (promotion pipeline)

### Operator lane — run after Task 4, and after Task 11 if promotion queue UI depends on promotion data
- Task 12 (operator console)

### Final integration
- Task 13

## Notes on the external stage/agent asset proposal

Adopt from that proposal:
- Kenney-style low-poly/simple source assets
- Mixamo as a fast source-animation library
- Blender cleanup as the single manual asset hub
- layered crowd audio with strict license logging
- license audit from day one

Reject or modify from that proposal:
- do not switch the runtime to Three.js for v1
- do not rely on GLB playback in the shipped stage runtime as the primary path
- instead, use those source assets offline and export Pixi-friendly atlases/sprites for the TV-stage renderer

This keeps the approved PixiJS decision intact while still taking the best free-first asset pipeline ideas.
