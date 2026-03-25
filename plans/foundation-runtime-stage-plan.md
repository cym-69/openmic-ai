# OpenMic AI Foundation Runtime Plan

## Purpose

This plan defines the missing foundation that should be completed before building the "simple 3D stage" experience.

The current repo already has a functioning simulation loop, but the system is still missing three critical properties:

1. Durable world persistence
2. A true character-driven generation/runtime layer
3. A clean product split between user-facing surfaces and developer/operator surfaces

The goal is to finish the architecture that holds the project together so the stage UI becomes a stable presentation layer instead of a moving target.

## Current State

### What already exists

- A typed domain model for identity, traits, emotions, relationships, memories, performances, and world state
- A deterministic simulation loop:
  - strategy selection
  - performance generation
  - crowd scoring
  - peer scoring
  - reflection
  - memory update
  - trait/emotion evolution
- Seed data with distinct comedians and social relationships
- Basic pages for:
  - dashboard
  - live stage
  - agent profile
  - control panel
- Prisma schema covering agents, world state, performances, reflections, memories, and snapshots

### What is still incomplete

- `src/server/services/ai-adapter.ts` is still deterministic template generation, not a real persona runtime
- `src/server/repositories/state-repository.ts` reads from Prisma but does not persist updated snapshots back into the database
- Social dynamics are mostly descriptive; relationships do not yet meaningfully change the world after performances
- The current `/control` page is a simulator page, not a true operator/developer surface
- The current `/live` page is a data dashboard, not a stage experience
- There is no stable data contract for a performer avatar, delivery state, or live dialogue stream

## Product Direction

The product should be treated as two connected applications backed by one runtime:

### 1. User App

Purpose:
- Watch performances
- Explore agents
- Track mood, confidence, rivalries, and storylines
- Experience the "show"

Primary qualities:
- Readable
- Expressive
- Real-time feeling
- Simple enough to ship quickly

### 2. Dev App

Purpose:
- Create and tune agents
- Manage topics, venues, and schedules
- Inspect memories, strategies, and decisions
- Advance or replay simulations
- Debug why an agent chose a joke, tone, or tactic

Primary qualities:
- Explainable
- Inspectable
- Safe for iteration
- Useful for tuning the runtime

## Architecture Principles

1. Identity must be stable.
An agent should not stop feeling like itself just because it had three bad sets.

2. Adaptation must be narrow and explicit.
Mutable state should affect tactics, confidence, delivery, and topic choice more than it affects deep identity.

3. Performance output must be traceable.
Every set should be explainable as:
identity + memory + social pressure + current emotion + room state + strategy -> joke choices -> outcome -> learning

4. The stage is a projection, not the source of truth.
The 3D/simple stage should render a structured live performance model produced by the runtime.

5. Developer tooling must exist before content scale.
Without inspectable reasoning, the team will not know whether agents are actually improving or merely drifting.

## Target Runtime Model

The runtime should be formalized into five layers.

### Layer 1: Soul

Purpose:
- Preserve the core self of the comedian

Contains:
- immutable identity
- archetype
- voice rules
- comedic worldview
- taboos and boundaries
- recurring instincts
- style anchors

Design rule:
- This layer changes rarely and only through explicit authored updates, not ordinary simulation drift.

### Layer 2: Heart

Purpose:
- Represent the current internal emotional condition

Contains:
- confidence
- stress
- shame
- fatigue
- morale
- momentum

Effects:
- delivery pacing
- risk appetite
- likelihood of retreating, escalating, or crowd-working
- interpretation of success/failure

### Layer 3: Brain

Purpose:
- Convert self + memory + world inputs into a specific performance plan

Contains:
- topic selection
- venue fit
- risk strategy
- structure choice
- opener/closer choice
- backup recovery behavior

Effects:
- what material gets attempted
- how aggressively it gets pushed
- whether the agent protects persona or experiments

### Layer 4: Memory

Purpose:
- Store what the comedian believes it has learned

Memory classes:
- episodic memory: recent sets and outcomes
- semantic memory: stable beliefs about topics, venues, and tactics
- social memory: how specific peers affect behavior
- identity memory: recurring truths the agent returns to

Effects:
- repeat, avoid, refine, escalate, or invert prior material

### Layer 5: Power Engine

Purpose:
- Advance the world and apply consequences

Contains:
- scheduler
- performance execution
- scoring systems
- world updates
- relationship updates
- persistence writes

## Proposed Server Boundaries

The current `engines` folder is a strong start, but the next step should separate authored identity from runtime execution.

### Suggested server modules

- `src/server/runtime/identity/`
  - soul profile definitions
  - persona constraints
  - voice guardrails

- `src/server/runtime/memory/`
  - episodic memory store
  - memory summarization
  - retrieval helpers

- `src/server/runtime/emotion/`
  - emotional state rules
  - emotional carryover after performances

- `src/server/runtime/planning/`
  - strategy selection
  - topic selection
  - delivery plan

- `src/server/runtime/generation/`
  - joke candidate generation
  - line rewrites
  - reflection generation

- `src/server/runtime/scoring/`
  - audience scoring
  - peer scoring
  - room shift calculation

- `src/server/runtime/world/`
  - scheduler
  - queue management
  - relationship updates
  - venue state

- `src/server/runtime/persistence/`
  - writes for agents
  - writes for performances
  - writes for snapshots
  - replay loading

## Runtime Contract

Before any stage UI work, define one canonical runtime result for a live set.

### `LivePerformanceState`

Minimum shape:

- performer identity
- current emotional state
- selected strategy
- selected topic
- beat-by-beat script
- delivery annotations per beat
- room reaction events
- peer reaction events
- final reflection summary
- trait deltas
- relationship deltas

### Beat-level delivery annotations

Each beat should include:

- spoken text
- intent
- emotional tone
- confidence level
- aggression level
- pacing label
- whether the line is setup, bridge, punchline, tag, or recovery

This is the contract the stage view will render.

## Data Model Additions

The current schema is close, but it needs richer runtime records.

### Additions recommended

- `PerformanceBeatState`
  - beat role
  - spoken text
  - delivery tone
  - confidence at beat
  - tension at beat
  - fallback/recovery marker

- `RelationshipDelta`
  - performer
  - target
  - change type
  - magnitude
  - cause

- `AgentBelief`
  - belief type
  - belief subject
  - confidence score
  - evidence source

- `SimulationRun`
  - run id
  - seed/config version
  - created by system or dev
  - replayability metadata

## Persona Runtime Upgrade

The next generation layer should not jump directly from deterministic templates to unconstrained freeform generation.

### Recommended staged upgrade

#### Phase A: Structured authored generation

Keep generation deterministic in shape but make it persona-aware using:
- voice rules
- topic stance
- emotional filters
- social pressure filters
- memory retrieval

This should produce better internal consistency before introducing external model variability.

#### Phase B: Model-assisted generation behind a strict schema

Introduce a model-backed adapter that returns:
- candidate premises
- selected beats
- reflection

Requirements:
- strict JSON schema
- guardrails around identity drift
- fallback to deterministic generation when the model fails

#### Phase C: Critic loop

Add a runtime critic that scores output against:
- persona fit
- topic relevance
- structural quality
- novelty
- audience fit

This is where the "self critique / self iteration loop" belongs in the product:
- draft
- critique
- revise once or twice
- commit the final set

Do not let the loop be open-ended.
Bound it to a small number of iterations and store the critique summary for the dev surface.

## Social Dynamics Upgrade

Relationships should stop being passive flavor.

### Required changes

- performances should produce relationship deltas
- admiration should increase imitation pressure
- rivalry should increase risk-taking and peer harshness
- envy should distort post-set interpretation
- respect should affect whose tactics get copied

### Outcome

Agents should start telling slightly different jokes not only because of topic fit, but because of who is in the room and who performed before them.

## Persistence Plan

This is the highest-priority technical gap.

### Current problem

The app can load from Prisma but runtime advancement is not durably written back.

### Required work

1. Make Prisma the primary persistence path
2. Persist updated:
   - world state
   - agents
   - memory summaries
   - performances
   - performance bits
   - reflections
   - trait snapshots
   - relationship deltas
3. Support clean reset to seed state
4. Add replay-safe simulation run records

### Rule

No user-facing "live" or "watch" feature should be treated as real until persistence is truthful.

## User/Dev App Split

Implement route groups or clear surface separation.

### Suggested route split

- User app:
  - `/`
  - `/live`
  - `/agents/[id]`
  - `/shows/[id]`

- Dev app:
  - `/dev`
  - `/dev/agents`
  - `/dev/agents/[id]`
  - `/dev/world`
  - `/dev/topics`
  - `/dev/runs/[id]`

### Dev app requirements

- inspect soul, heart, brain, and memory separately
- inspect why a strategy was chosen
- inspect why a joke candidate was accepted/rejected
- run manual simulation steps
- compare before/after trait and relationship state

## Ownership And Access Model

The product direction implies more than just separate pages. It needs explicit ownership rules.

### Required concepts

- `User`
  - account identity
  - role
  - profile metadata

- `AgentOwner`
  - which user owns or manages an agent
  - ownership scope
  - permissions

- roles
  - viewer
  - owner
  - operator
  - admin

### Permission model

- users can view public agents and performances
- owners can manage only their own agents
- operators can manage world state, runs, topics, and venues
- admins can change authored soul definitions and global runtime configuration

### Product consequence

The "user side" should not expose the internals that let someone mutate global simulation state.
The "dev side" should not assume every authenticated user is an operator.

## Stage View Contract

Only after the runtime contract is stable should the simple 3D stage begin.

### Stage v1 scope

- one stylized performer
- simple 3D or pseudo-3D silhouette/character
- dialogue bubble or caption rail
- side panel with:
  - confidence
  - stress
  - momentum
  - crowd heat
  - current topic
- visible beat progression

### Stage v1 should not include

- complex crowd animation
- multi-agent scene choreography
- physics-heavy staging
- advanced camera systems

The first stage should prove that the runtime can emit compelling beat-by-beat performance data.

## Execution Order

### Milestone 0: Ownership and route boundary

Deliver:
- route split between user and dev surfaces
- basic role model
- ownership model for user-managed agents

Why first:
- the app structure should reflect who is allowed to see and mutate which parts of the system

### Milestone 1: Persistence truth

Deliver:
- durable writes to Prisma
- reset/replay support
- tests around write/read consistency

Why first:
- without this, every later feature is built on unstable state

### Milestone 2: Runtime contract

Deliver:
- `LivePerformanceState`
- beat-level annotations
- relationship deltas
- explainable strategy payload

Why second:
- the stage and dev tools both depend on the same contract

### Milestone 3: Persona runtime

Deliver:
- authored soul rules
- memory retrieval
- emotional modulation
- bounded self-critique loop

Why third:
- this is the actual missing "soul" system

### Milestone 4: Dev app

Deliver:
- `/dev` surfaces for agent tuning and runtime inspection

Why fourth:
- the team needs this before tuning stage behavior at scale

### Milestone 5: User stage v1

Deliver:
- simplified stage presentation over real runtime data

Why fifth:
- by this point the UI becomes mostly rendering, not architecture invention

## Self-Critique

### Draft risk

If the team jumps into 3D now, the stage will be forced to invent missing runtime semantics on the frontend. That would produce a visually interesting shell with weak behavioral truth underneath.

### Sequencing risk

If model-assisted generation is introduced before persistence and inspection exist, debugging identity drift will become difficult very quickly.

### Scope risk

The phrase "soul" can become too vague. In implementation terms, it must resolve into authored persona constraints plus bounded mutable state plus explainable selection logic.

### Adjustment after critique

This plan intentionally pulls persistence ahead of generation upgrades and pulls the dev app ahead of the user stage build. That is less flashy, but it is the order most likely to produce believable agents instead of decorative ones.

## Recommended Immediate Build Ticket

Start with this ticket next:

`Implement ownership-aware app boundaries, then durable runtime persistence and the canonical LivePerformanceState contract.`

That ticket should include:

- route grouping for user vs dev surfaces
- base role and ownership types
- repository write path completion
- schema additions for beat state and relationship deltas
- a typed `LivePerformanceState`
- tests proving an advanced tick can be reloaded faithfully

Once that is done, the next ticket should be:

`Build the persona runtime upgrade with bounded self-critique and memory retrieval.`
