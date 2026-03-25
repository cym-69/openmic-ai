import { describe, expect, it } from "vitest";
import { createSeedSnapshot } from "@/server/data/seed-state";
import { runPerformance } from "./performance-engine";

describe("runPerformance", () => {
  it("emits planner, writer, critic, and director artifacts in one bounded pipeline", async () => {
    const snapshot = createSeedSnapshot();
    const agent = snapshot.agents[0];

    const result = await runPerformance({
      runId: "run-test-orchestration",
      agent,
      peers: snapshot.agents,
      topics: snapshot.topics,
      venues: snapshot.venues,
      world: snapshot.world
    });

    expect(result.performance.runId).toBe("run-test-orchestration");
    expect(result.performance.plannerDecision.signals.length).toBeGreaterThan(0);
    expect(result.performance.writerDrafts.length).toBeGreaterThan(0);
    expect(result.performance.writerDrafts.length).toBeLessThanOrEqual(3);
    expect(result.performance.critiquePasses.length).toBe(result.performance.writerDrafts.length);
    expect(result.performance.critiquePasses.at(-1)?.verdict).toBe("accept");
    expect(result.performance.transcript[0]?.tone).toBe(result.performance.strategy.tone);
    expect(result.performance.transcript[0]?.pacing).toBe(result.performance.strategy.pacing);
    expect(result.performance.transcript.every((beat) => beat.confidence >= 0 && beat.crowdPulse >= 0)).toBe(true);
    expect(result.beliefs.length).toBeGreaterThan(0);
  });
});
