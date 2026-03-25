import { beforeEach, describe, expect, it } from "vitest";
import { advanceWorld, getSnapshot, resetWorld } from "./state-repository";

describe("state-repository orchestration persistence", () => {
  beforeEach(async () => {
    await resetWorld();
  });

  it("preserves runtime artifacts through the repository persistence cycle", async () => {
    const advanced = await advanceWorld({ steps: 1, source: "operator" });
    const reloaded = await getSnapshot();
    const latest = reloaded.performances[0];

    expect(advanced.result?.runId).toBeTruthy();
    expect(reloaded.world.activeRunId).toBe(advanced.result?.runId ?? null);
    expect(latest.runId).toBe(advanced.result?.runId);
    expect(latest.plannerDecision.summary.length).toBeGreaterThan(0);
    expect(latest.writerDrafts.length).toBeGreaterThan(0);
    expect(latest.critiquePasses.length).toBeGreaterThan(0);
    expect(latest.transcript[0]?.tone).toBeTruthy();
    expect(reloaded.runs.some((run) => run.id === advanced.result?.runId)).toBe(true);
    expect(reloaded.agentBeliefs.length).toBeGreaterThan(0);
    expect(reloaded.relationshipEvents.length).toBeGreaterThanOrEqual(0);
  });
});
