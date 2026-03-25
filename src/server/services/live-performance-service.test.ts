import { describe, expect, it } from "vitest";
import { seedAgents, seedPerformances, seedTopics, seedVenues, seedWorld } from "@/server/data/seed-state";
import { buildLivePerformanceState } from "./live-performance-service";

describe("buildLivePerformanceState", () => {
  it("derives beat-level delivery data from the current performance", () => {
    const performance = {
      ...seedPerformances[0],
      relationshipDeltas: [
        {
          agentId: seedAgents[1].id,
          targetAgentId: seedAgents[0].id,
          respectDelta: 1.76,
          rivalryDelta: 2.97,
          cause: "peer-score" as const,
          summary: "Neon Vega raised respect after a convincing set."
        }
      ]
    };

    const liveState = buildLivePerformanceState({
      performer: seedAgents[0],
      performance,
      topic: seedTopics[0],
      venue: seedVenues[0],
      world: seedWorld
    });

    expect(liveState.performanceId).toBe(performance.id);
    expect(liveState.performer.name).toBe("Sable Midnight");
    expect(liveState.topic.title).toBe("Election Fallout");
    expect(liveState.venue.stageType).toBe("main-stage");
    expect(liveState.beats).toHaveLength(3);
    expect(liveState.beats[0].delivery.intent).toBe("setup");
    expect(liveState.beats[1].delivery.intent).toBe("turn");
    expect(liveState.beats[2].delivery.intent).toBe("punch");
    expect(liveState.beats[0].delivery.confidence).toBe(79);
    expect(liveState.beats[2].delivery.intensity).toBe(89);
    expect(liveState.beats[2].stageCue.reactionTone).toBe("success");
    expect(liveState.beats[2].stageCue.expression).toBe("hit");
    expect(liveState.beats[0].explainability.headline).toBe("Why the opener starts here");
    expect(liveState.beats[0].explainability.reasons.length).toBeGreaterThanOrEqual(3);
    expect(liveState.beats[0].explainability.reasons.join(" ")).toContain("Policy Roast Test");
    expect(liveState.beats[2].explainability.headline).toBe("Why the closer hits here");
    expect(liveState.beats[2].explainability.reasons.join(" ")).toContain("stage posture stays expansive");
    expect(liveState.peerLayer.averageScore).toBe(70.5);
    expect(liveState.peerLayer.relationshipDeltas).toEqual(performance.relationshipDeltas);
    expect(liveState.stage.aftershockTone).toBe("success");
    expect(liveState.stage.socialFocus).toEqual(performance.relationshipDeltas[0]);
    expect(liveState.learning.reflection.nextAdjustment).toBe(seedPerformances[0].reflection.nextAdjustment);
  });
});
