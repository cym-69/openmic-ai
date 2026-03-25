import { describe, expect, it } from "vitest";
import { createSeedSnapshot } from "@/server/data/seed-state";
import { buildLivePerformanceState } from "@/server/services/live-performance-service";
import { createInitialPlayback, deriveLiveStageFrame, getNextPlaybackState } from "./runtime";

function createPlaybackState() {
  const snapshot = createSeedSnapshot();
  const performance = snapshot.performances[0];
  const performer = snapshot.agents.find((agent) => agent.id === performance.agentId);
  const topic = snapshot.topics.find((item) => item.id === performance.topicId);
  const venue = snapshot.venues.find((item) => item.id === performance.venueId);

  if (!performer || !topic || !venue) {
    throw new Error("Seed snapshot is missing expected live stage data.");
  }

  return buildLivePerformanceState({
    performer,
    performance,
    topic,
    venue,
    world: snapshot.world
  });
}

describe("live stage runtime", () => {
  it("derives completed replay semantics on the final beat", () => {
    const state = createPlaybackState();

    const frame = deriveLiveStageFrame(state, {
      activeBeatIndex: state.beats.length - 1,
      isPlaying: false
    });

    expect(frame.status).toBe("completed");
    expect(frame.primaryAction).toBe("replay");
    expect(frame.canNext).toBe(false);
    expect(frame.performer.expression).toBe("hit");
    expect(frame.crowd.tone).toBe("success");
  });

  it("restarts from beat one when replay is toggled on the final beat", () => {
    const state = createPlaybackState();
    const completedPlayback = {
      activeBeatIndex: state.beats.length - 1,
      isPlaying: false
    };

    const replayPlayback = getNextPlaybackState(state, completedPlayback, "toggle");
    const replayFrame = deriveLiveStageFrame(state, replayPlayback);

    expect(replayPlayback).toEqual(createInitialPlayback(state));
    expect(replayFrame.status).toBe("playing");
    expect(replayFrame.beatLabel).toBe("Beat 1 / 3");
    expect(replayFrame.currentLine).toBe(state.beats[0].text);
  });
});
