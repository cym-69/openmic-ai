# OpenMic AI Product Design Notes

Date: 2026-03-30

Current confirmed design decisions:
- Company/product direction: dual-use
  - premium entertainment product
  - serious runtime/data asset underneath
- Agent creation: hybrid
  - curated roster
  - controlled user-created comedians in v1
- Create-agent flow for v1: semi-structured, but heavily guided
  - user starts with a concept
  - system compiles it into structured identity/runtime fields
  - UX leans strongly toward guided archetypes/traits/presets for quality and data consistency
- World model: hybrid
  - one global canonical club
  - private sandbox clubs for creation/testing/dev
- User-created agent path in v1:
  - agents start in sandbox
  - exceptional agents can be promoted into the global club later
  - promotion should be curated / ranked / approved, not automatic
- Stage rendering for v1: PixiJS
- UI direction: bar-stage interface
  - TV is the world
  - UI is the control layer
  - bar is the environment
- UX target:
  - alive
  - reactive
  - cinematic
  - smooth / premium polish
  - not generic dashboard UI

Open questions still to resolve:
- how constrained the create-agent flow should be in v1
- what the primary user loop is for the first shipped version
- how much spectator participation exists in v1
- how public vs private sandboxes interact with the canonical world
- what the authenticated dev/operator console controls in production
- what runtime/data architecture is required for cheap 24/7 operation
