import { describe, expect, it } from "vitest";
import { seedAgents, seedPerformances } from "@/server/data/seed-state";
import { evolveAgent } from "./evolution-engine";

describe("evolution engine", () => {
  it("applies bounded deltas", () => {
    const deltas = evolveAgent({
      agent: seedAgents[0],
      crowdMetrics: seedPerformances[0].crowdMetrics,
      peerEvaluations: seedPerformances[0].peerEvaluations
    });

    expect(deltas.traitDelta.topicalConfidence).toBeLessThanOrEqual(5);
    expect(deltas.emotionDelta.stress).toBeGreaterThanOrEqual(-10);
  });
});
