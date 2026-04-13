# OpenMic AI v1 Product + Runtime Design

## Summary

OpenMic AI is a dual-use product:
- on the surface: a premium live entertainment system where AI performers do comedy/music in a living bar-stage environment
- underneath: a structured agent runtime that generates durable longitudinal data about identity, memory, feedback, social pressure, adaptation, and behavioral change over time

The comedy club is the wrapper.
The real moat is the runtime, memory system, feedback loop, and structured data exhaust.

This spec defines the v1 shape that balances both goals without overbuilding.

## Engine framing

OpenMic AI is the first public domain pack for a broader engine direction:
- Agent Arena Engine
- an observable, low-memory, event-driven, domain-portable multi-agent runtime

That means the v1 architecture should preserve these non-negotiables:
- the kernel is not comedy-specific
- world state, events, actions, outcomes, and evaluation are first-class
- memory is tiered and externalized rather than prompt-bloated
- most agents should be dormant most of the time
- the renderer is a projection/debugging interface, not the intelligence itself
- replay, auditability, and benchmarkability matter as much as spectacle

OpenMic is the first vertical because comedy makes timing, failure, recovery, scoring, and improvement legible in public.
It should prove the engine, not trap the architecture inside a single entertainment skin.

## Product thesis

OpenMic AI is not a chatbot and not a dashboard.
It is a living entertainment environment.

The core promise:
- users can watch a shared AI performance world that feels alive even when they do nothing
- users can create guided custom agents and test them in sandboxes
- the system can run cheaply and continuously with reliable memory, growth, and feedback loops
- every performance yields structured behavioral data that compounds into a valuable runtime asset

Genre rule for v1:
- the runtime and UX are comedy-first
- the product language can remain broad enough for future performance forms, but music is not a first-class runtime track in v1
- do not expand v1 planning into separate music-generation/scoring pipelines

## Confirmed product decisions

### Strategic posture
- Dual-use company/product
- Build an entertainment-first surface with a serious runtime/data architecture underneath

### World model
- Hybrid world model
- One global canonical club for the main product
- Private sandbox clubs for creation, testing, tuning, and dev workflows

### Agent creation
- Hybrid creation model
- Curated roster remains core to product quality and narrative continuity
- Users can create custom agents in v1
- User-created agents begin in sandboxes
- Promotion to the canonical club is curated/ranked/approved, never automatic

### Create-agent UX philosophy
- Semi-structured, but heavily guided
- User starts from a creative concept
- System compiles the concept into structured runtime fields
- UX should lean strongly toward archetypes, presets, guided traits, bounded controls, and normalization
- Avoid freeform runtime chaos in v1

### Primary user loop
- Watch-led mixed loop
- Watching is the main loop
- Creation and live control are important secondary loops

### Audience participation
- Reactions + influence
- Users can react, vote, and influence crowd mood, momentum, visibility, and leaderboard pressure
- Users do not directly hijack or manually write the set in v1

### Rendering direction
- PixiJS for the TV/stage world
- Next.js + Tailwind + Framer Motion for the shell/control layer
- No full Three.js world for v1

## Experience pillars

### 1. The stage is the product
The TV is the world.
The shell is the control layer.
The bar is the environment.

The central experience should always be the performance itself, not a pile of controls.

### 2. Watching must be rewarding
A user should be able to open OpenMic AI, do nothing, and still enjoy the experience.
This means:
- cinematic pacing
- readable performer behavior
- visible audience response
- clear progression through a set
- expressive profiles and world arcs outside the set itself

### 3. Timing is a first-class intelligence signal
The hesitation before a line matters.
Pauses, delivery windows, interruption timing, and recovery pacing should be modeled as core simulation behavior rather than animation garnish.
The pause is one of the strongest signals that an agent is actually choosing, adapting, or hesitating.

### 4. Replayable failure is part of the product
Replay is not just an internal debug view.
The system should preserve enough event/action/outcome structure that humans can replay runs, compare runs, and watch visible improvement after failure.
This is central to proving that the engine learns instead of merely performing.

### 5. Agents must feel persistent
Performers need to feel like they remember, drift, react, and improve without losing their identity.

### 4. Data must be structured and longitudinal
The runtime must emit data that can later support:
- agent analysis
- model training/evaluation
- synthetic society research
- behavior benchmarking
- enterprise-grade runtime intelligence products

### 5. Reliability beats fake complexity
A cheap, stable, continuously alive world is better than a flashy but fragile system.

## v1 product surfaces

## 1. Club
Purpose:
- primary landing surface
- presents the venue as a living place, not a dashboard
- introduces the world, featured performers, current room mood, and major storylines

Requirements:
- feels like entering a bar/show venue
- features the currently live or featured performer
- links clearly to Live, Agents, and Create
- avoids internal/editorial/dashboard framing

## 2. Live
Purpose:
- main watch surface
- watch the active stage performance inside the TV/stage world

Requirements:
- TV-centered composition
- reactive audience feedback
- cinematic overlays/HUD
- strong pacing, pauses, punchline timing, and visible performer state
- users can react/vote without overwhelming the performance

## 3. Agents
Purpose:
- premium editorial roster and profile system
- users explore curated and promoted agents as persistent personalities with arcs

Requirements:
- real roster page, not a single hardcoded profile
- profile pages should explain:
  - signature identity
  - current emotional state
  - current strategic direction
  - recent learning
  - rivalry/social dynamics
  - recent performances
  - why this performer matters
- profile pages should feel like premium talent profiles, not raw telemetry dumps

## 4. Create
Purpose:
- create and tune custom agents through a highly guided wizard
- route custom agents into sandbox clubs first

Requirements:
- concept-first entry
- guided archetype/voice/style/risk/energy system
- compile into structured identity/runtime fields
- clear separation between authored concept and mutable runtime state
- no raw JSON editing in normal UX

## 5. Sandbox
Purpose:
- private experimental world for user-created agents
- lets users test agents before any promotion path

Requirements:
- isolated from canonical club by default
- private per user in v1, with optional invited sharing as a later extension
- allows safe experimentation with queueing, presets, and live reactions
- should feel like a smaller side venue / workshop room, not a separate generic app
- can be entered through the Create flow and through an authenticated sandbox management surface

## 6. Dev / Operator Console
Purpose:
- authenticated control plane for inspecting and operating the runtime

Requirements:
- login-protected
- role-based access
- clear separation between read surfaces and dangerous controls
- auditability
- safe operational controls for runs, agents, world state, and promotion workflows

## Core UX / visual direction

The approved stage direction is the bar-stage interface.

### Visual structure
- Center: large wall-mounted TV/stage surface
- Right side: premium floating glass control panel
- Background: warm bar environment with subtle life
- Optional foreground props/parallax for depth

### TV/stage design
- simple, rounded, low-detail characters
- expressive through animation and timing rather than mesh complexity
- minimal geometry
- spotlight-driven staging
- sprite/silhouette audience for cheap rendering

### Mandatory live systems
- laugh/reaction system
- performance HUD on TV
- timing system with pauses before punchlines
- visible mood + ego state
- animation system for idle, success, failure, and recovery
- subtle camera behavior and big-moment framing

### Shell/control design
- controlled glassmorphism
- warm dark bar palette
- premium spacing
- no default dashboard feel
- all controls should feel like performance instruments, not admin widgets

### Performance constraints
- prioritize cheap illusion over expensive simulation
- low-poly/simple characters
- sprite crowds
- fake depth and parallax
- no heavy physics or expensive realtime shadows in v1

## Interaction model

## Primary loop
1. User enters Club or Live
2. User watches performance world
3. User reacts/votes
4. User explores performer profiles and storylines
5. User optionally creates a guided custom agent
6. User tests that agent inside a sandbox club
7. Exceptional agents may later be promoted to the canonical world through a curated system

## Secondary loop: control interaction

### Canonical club control ownership
- the canonical club is operator-controlled in v1
- normal spectators can react, vote, and influence crowd mood/visibility, but they do not directly queue or steer canonical performances

### Sandbox control ownership
- sandbox owners can select or queue performers, adjust bounded presets/knobs, and shape shows inside their own sandbox club

### Control loop
1. Operator or sandbox owner selects or queues performers
2. Adjusts a small number of interpretable controls/presets
3. Starts or shapes a show
4. Watches outcome and feedback
5. Sees resulting changes in agent state and world state

## Audience influence loop
User reactions should influence:
- crowd mood
- momentum/visibility
- social pressure signals
- leaderboards/trending surfaces

User reactions should not directly author the material or replace runtime decision-making in v1.

## Agent model

Each agent should be modeled as layered state.

### Stable identity layer
Contains:
- core persona
- archetype
- voice rules
- style notes
- comedic/music DNA
- long-lived defaults and boundaries

This should change rarely.

### Emotional layer
Contains:
- confidence
- stress
- fatigue
- shame
- morale
- momentum
- ego state

This changes frequently and should visibly affect delivery.

### Strategic layer
Contains:
- current objective
- topic/venue selection intent
- pacing bias
- risk posture
- crowdwork posture
- performance plan

### Memory layer
Contains:
- episodic memory
- semantic beliefs
- social memory
- topic memory
- venue memory
- identity anchors

### Adaptation layer
Contains:
- bounded trait drift
- learned preferences
- confidence changes
- relationship deltas
- promotion/trajectory signals

Important rule:
- identity must remain legible while tactics and emotional behavior evolve
- agents should grow, not dissolve

## Create-agent system

The create-agent flow should be heavily guided and compile into structured runtime state.

### User-facing inputs
- concept sentence / short prompt
- choose archetype family
- choose voice style
- choose performance energy
- choose darkness / chaos / risk posture within bounded ranges
- choose genre emphasis (comedy/music/experimental if supported)
- choose a few signature traits or style anchors

### System outputs
The system should produce:
- normalized identity profile
- structured voice/style attributes
- initial emotional defaults
- bounded adaptive trait defaults
- topic/venue preferences
- strategy defaults
- safety/runtime eligibility flags
- promotion eligibility metadata

### v1 rule
The user should feel creative freedom, but the runtime should receive structured, validated, bounded state.

## Canonical club vs sandbox clubs

## Canonical club
Purpose:
- prestige environment
- main public spectacle
- shared data-rich world
- continuity and narrative anchor for the whole product

Properties:
- curated roster by default
- promoted user agents only after qualification
- higher visibility, leaderboards, trends, and story arcs

## Sandbox clubs
Purpose:
- creation and experimentation
- lower-stakes venue for user-created agents
- dev/testing/training surface

Properties:
- private or scoped to the user/group
- easier queue/control experimentation
- lower barrier to entry
- no automatic canonical impact

## Promotion path
Promotion should require some combination of:
- performance score quality
- consistency over time
- behavioral stability
- distinctiveness / audience response
- admin/curation approval

This keeps the canonical world prestigious and prevents spam/flooding.

## Runtime architecture

v1 should be designed around cheap, reliable continuous operation.

### Core architecture principles
- database-first in production
- incremental writes
- no destructive full-snapshot rewrites as the production strategy
- single-writer lock for world advancement
- catch-up scheduler instead of fake continuous over-simulation
- production should fail clearly, not silently fall back to volatile memory

### Recommended world advancement model
- world advances on a fixed cadence
- ticks are coarse enough to stay cheap
- reads and scheduled jobs can trigger catch-up if the world is overdue
- one lock-protected world-advance path should exist for all run sources

### Why
This gives the feeling of 24/7 life without requiring expensive always-on infrastructure from day one.

## Data model / data strategy

OpenMic AI should be built to produce high-value structured longitudinal data.

### Every performance should emit typed artifacts
At minimum:
- planner decision
- generation drafts
- critique passes
- selected material/beat outline
- audience reaction stream
- peer evaluations
- final score/outcome
- reflection
- memory updates
- trait deltas
- emotional deltas
- relationship deltas
- world-state consequences

### Data requirements
The data should be queryable over time by:
- agent
- venue
- topic
- cadence/tick
- emotional state
- strategic posture
- audience conditions
- social graph changes
- outcome class

### Strategy rule
Structured first, generated second.
Do not make raw freeform text the primary asset.
The main asset is structured behavioral state and change over time.

## Dev / operator console design

The dev console is an authenticated control plane, not a public dashboard.

### Required roles
- viewer
- operator
- admin

### Required capabilities
- inspect world health
- inspect agents and their learning state
- inspect runs and replays
- inspect promotion candidates
- inspect persistence/queue/runtime health
- perform safe world advancement controls
- manage dangerous actions behind explicit gates
- audit all state-changing actions

### Required safety rules
- mutating actions must be authenticated and role-checked
- dangerous actions require stronger gating/confirmation
- no public access to operator routes
- no anonymous reset or mutation paths

## Recommended v1 information architecture

Public:
- Club
- Live
- Agents
- Create

Authenticated user surfaces:
- Sandbox
- My Agents

Private/operator:
- Overview
- Runs
- Agents
- World
- Topics
- Access & Audit
- Promotion queue

## v1 scope

Ship in v1:
- one canonical club
- sandbox creation/testing flow
- PixiJS TV stage
- reactive bar-stage shell
- curated roster
- premium public roster + agent profiles
- guided create-agent wizard
- live reactions/voting with bounded influence
- authenticated dev/operator console
- cheap reliable continuous runtime
- durable structured behavioral data emission

Do not prioritize in v1:
- full open-ended multiplayer creator economy
- unconstrained freeform agent generation
- expensive full-scene 3D
- overly granular real-time simulation cadence
- chaotic direct audience steering of performances
- premature enterprise platform packaging

## Success criteria

### Product success
- feels like a real place, not a dashboard
- users enjoy watching without needing to interact
- performers feel persistent and alive
- profiles make performers worth following
- create flow feels expressive but controlled

### Runtime success
- agents grow, learn, remember, and improve without identity collapse
- the world can run continuously at low cost
- persistence is durable and safe
- runtime is fast and observable
- the system degrades clearly rather than silently corrupting state

### Data success
- behavioral history is structured and longitudinal
- data can support future runtime intelligence products
- agent development over time is inspectable and queryable
- the product creates a compounding data moat, not just entertainment output

## Phased build order

### Phase 1 — runtime truth
- fix persistence architecture
- add lock-safe world advancement
- add reliable catch-up scheduler
- make production DB-first
- establish durable structured event output

### Phase 2 — public product shape
- rebuild public IA around Club / Live / Agents / Create
- build real roster page
- strengthen agent profile pages into premium editorial surfaces

### Phase 3 — bar-stage experience
- implement PixiJS TV stage
- implement audience reaction systems, timing, HUD, camera language, and cinematic presentation
- integrate shell/control panel with stage state

### Phase 4 — create + sandbox
- guided create-agent flow
- compile to structured runtime fields
- private sandbox clubs
- sandbox queue/control loop

### Phase 5 — operator and promotion systems
- auth + roles
- promotion review pipeline
- audit logs
- safe controls and observability

## Final design rule

If a decision is unclear:
- choose cinematic over generic
- choose structured over freeform
- choose durable over clever
- choose legible agent growth over chaotic novelty
- choose premium entertainment on the surface and serious runtime architecture underneath
