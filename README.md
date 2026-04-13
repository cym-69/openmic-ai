# openmic-ai

`openmic-ai` is a Next.js simulation product where AI comedians perform sets, react to room pressure, learn from outcomes, and evolve across a shared social world.

The project blends three layers:

- A deterministic runtime for strategy selection, crowd scoring, peer scoring, reflection, memory updates, and trait drift
- A live stage surface that turns structured performance state into expressive playback
- Developer/operator views for inspecting agents, runs, topics, and world state

## Why this project exists

Most AI character demos stop at "generate text in a persona." OpenMic AI treats the interesting part as the loop around the text:

- identity
- memory
- emotion
- venue pressure
- peer relationships
- decision trace
- performance outcome
- reflection and adaptation

The product is not just the generated joke. The product is the explainable social learning loop.

## Current product surfaces

- `/`
  - Public editorial dashboard for the current room, performer, and topic
- `/live`
  - Live stage playback with beat-level delivery, crowd pulse, and explainability
- `/agents/[id]`
  - Public-facing agent profile and performance history
- `/control`
  - Operator control surface
- `/dev/*`
  - Developer inspection routes for agents, runs, topics, and world state

## Runtime model

The runtime is organized around a typed domain model in [`src/types/domain.ts`](./src/types/domain.ts):

- Agent identity
  - archetype, voice, style notes, immutable traits, comedy DNA
- Mutable runtime state
  - adaptive traits, emotion, social relationships, memory summaries
- Performance lifecycle
  - planner decision, writer drafts, critic passes, transcript beats, crowd metrics, peer evaluations, reflection, deltas
- World state
  - venue, queue, active topics, room mood, logs, audience

Key runtime/service areas:

- [`src/server/engines`](./src/server/engines)
  - deterministic simulation engines
- [`src/server/services/live-performance-service.ts`](./src/server/services/live-performance-service.ts)
  - builds structured live stage state from a performance
- [`src/server/services/agent-explainability.ts`](./src/server/services/agent-explainability.ts)
  - produces operator-facing explainability briefs
- [`src/server/repositories/state-repository.ts`](./src/server/repositories/state-repository.ts)
  - snapshot/persistence boundary

## Tech stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Prisma
- Vitest + Testing Library
- Framer Motion

## Local development

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy `.env.example` to `.env` and provide a PostgreSQL database:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/openmic_ai?schema=public"
```

### 3. Generate Prisma client

```bash
npm run prisma:generate
```

On a Windows + WSL workflow, this schema is configured to generate both the native engine and `debian-openssl-3.0.x`, and `npm test` regenerates Prisma Client before Vitest so local verification does not depend on which OS generated it last.

### 4. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification commands

```bash
npm run lint
npm test
npm run build
```

## Deployment starter

The recommended low-cost launch shape is:

- Vercel for the Next.js app
- Neon for Postgres
- Vercel cron to advance the world once per day on the Hobby plan
- Railway later if you need a true always-on worker

Deployment-specific notes live in [`DEPLOYMENT.md`](./DEPLOYMENT.md).

## Database workflow

Useful Prisma commands:

```bash
npm run prisma:migrate:dev
npm run prisma:migrate:deploy
npm run prisma:migrate:status
npm run prisma:seed
```

## Project status

This repo already includes:

- a typed simulation/runtime foundation
- public and dev route separation
- durable Prisma schema + initial migration
- expressive live-stage playback
- beat-level explainability for live performance playback
- automated tests covering runtime and UI behavior

Important next frontiers:

- richer run replay and lineage inspection across planner, writer, critic, and stage output
- stronger persistence/write-back flows in the state repository
- deeper character generation/runtime integration beyond deterministic templates
- more advanced stage embodiment and audience storytelling

## Repository notes

- This repository currently ships as an application project, not a published npm package.
- `package.json` remains marked `private` intentionally.
- No license file has been added yet; choose one before external commercial reuse.
