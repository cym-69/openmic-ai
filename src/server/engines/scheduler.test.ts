import { describe, expect, it } from "vitest";
import { clamp } from "@/lib/utils";
import { createSeedSnapshot } from "@/server/data/seed-state";
import { advanceSnapshot } from "./scheduler";

describe("scheduler", () => {
  it("creates a new performance and advances the tick", async () => {
    const snapshot = createSeedSnapshot();
    const result = await advanceSnapshot(snapshot);
    const performerId = result.result.newPerformance.agentId;
    const targetDelta = result.result.relationshipDeltas.find((delta) => delta.agentId === snapshot.agents[0].id);
    const beforeRelationship = snapshot.agents[0].relationshipMap[performerId];
    const afterRelationship = result.snapshot.agents[0].relationshipMap[performerId];

    expect(result.snapshot.world.tick).toBe(snapshot.world.tick + 1);
    expect(result.result.newPerformance.agentId).toBeTruthy();
    expect(result.snapshot.performances[0].id).toBe(result.result.newPerformance.id);
    expect(result.result.relationshipDeltas.length).toBeGreaterThan(0);
    expect(targetDelta).toBeTruthy();
    expect(afterRelationship.respect).toBe(clamp(beforeRelationship.respect + targetDelta!.respectDelta));
    expect(afterRelationship.rivalry).toBe(clamp(beforeRelationship.rivalry + targetDelta!.rivalryDelta));
  });
});
