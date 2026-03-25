import { beforeEach, describe, expect, it } from "vitest";
import { buildLivePerformanceState } from "@/server/services/live-performance-service";
import { advanceWorld, getSnapshot, resetWorld } from "@/server/repositories/state-repository";
import { getDevAgentDetail, getRunReplay } from "./dev-club-service";

describe("dev-club-service", () => {
  beforeEach(async () => {
    await resetWorld();
    await advanceWorld({ steps: 1, source: "operator" });
  });

  it("returns agent inspection details with persisted runtime artifacts", async () => {
    const detail = await getDevAgentDetail("sable-midnight");

    expect(detail).not.toBeNull();
    expect(detail?.recentPerformances[0]?.plannerDecision.summary.length).toBeGreaterThan(0);
    expect(detail?.beliefs.length).toBeGreaterThan(0);
  });

  it("returns run replay data that can rebuild a live performance projection", async () => {
    const snapshot = await getSnapshot();
    const runId = snapshot.world.activeRunId;

    if (!runId) {
      throw new Error("Expected an active run after advancing the world.");
    }

    const replay = await getRunReplay(runId);

    expect(replay).not.toBeNull();
    expect(replay?.performances.length).toBeGreaterThan(0);

    const entry = replay?.performances[0];

    if (!entry) {
      throw new Error("Expected a performance in the replay.");
    }

    const liveState = buildLivePerformanceState({
      performer: entry.performer,
      performance: entry.performance,
      topic: entry.topic ?? snapshot.topics[0],
      venue: entry.venue ?? snapshot.venues[0],
      world: replay!.world
    });

    expect(liveState.performanceId).toBe(entry.performance.id);
    expect(liveState.beats[0]?.delivery.tone).toBe(entry.performance.transcript[0]?.tone);
  });
});
