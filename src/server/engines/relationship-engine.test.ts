import { describe, expect, it } from "vitest";
import { clamp } from "@/lib/utils";
import { createSeedSnapshot, seedAgents, seedPerformances } from "@/server/data/seed-state";
import { applyRelationshipDeltas, deriveRelationshipDeltas } from "./relationship-engine";

describe("relationship engine", () => {
  it("derives first-pass social deltas from peer evaluations", () => {
    const deltas = deriveRelationshipDeltas({
      performer: seedAgents[0],
      peerEvaluations: seedPerformances[0].peerEvaluations,
      finalScore: seedPerformances[0].finalScore
    });

    expect(deltas).toHaveLength(2);
    expect(deltas[0]).toMatchObject({
      agentId: seedAgents[1].id,
      targetAgentId: seedAgents[0].id,
      respectDelta: 1.76,
      rivalryDelta: 2.97,
      cause: "peer-score"
    });
    expect(deltas[1]).toMatchObject({
      agentId: seedAgents[2].id,
      targetAgentId: seedAgents[0].id,
      respectDelta: -0.4,
      rivalryDelta: -0.27,
      cause: "peer-score"
    });
  });

  it("applies deltas immutably to the agents relationship map", () => {
    const snapshot = createSeedSnapshot();
    const deltas = deriveRelationshipDeltas({
      performer: snapshot.agents[0],
      peerEvaluations: seedPerformances[0].peerEvaluations,
      finalScore: seedPerformances[0].finalScore
    });

    const nextAgents = applyRelationshipDeltas(snapshot.agents, deltas);
    const neonBefore = snapshot.agents[1].relationshipMap[seedAgents[0].id];
    const neonAfter = nextAgents[1].relationshipMap[seedAgents[0].id];
    const expectedRespect = clamp(neonBefore.respect + deltas[0].respectDelta);
    const expectedRivalry = clamp(neonBefore.rivalry + deltas[0].rivalryDelta);

    expect(neonAfter.respect).toBe(expectedRespect);
    expect(neonAfter.rivalry).toBe(expectedRivalry);
    expect(neonAfter.note).toBe(deltas[0].summary);
    expect(neonBefore.respect).toBe(77);
    expect(neonBefore.rivalry).toBe(43);
  });
});
