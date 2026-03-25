import { describe, expect, it } from "vitest";
import { seedAgents, seedTopics, seedWorld } from "@/server/data/seed-state";
import { scoreCrowd } from "./reaction-engine";

describe("reaction engine", () => {
  it("returns stable crowd metrics for aligned performer and topic", () => {
    const metrics = scoreCrowd({
      agent: seedAgents[1],
      selectedBits: [
        {
          id: "cand",
          angle: "policy theater",
          setup: "setup",
          punchline: "punchline",
          tag: "story",
          projectedScore: 82
        }
      ],
      topic: seedTopics[0],
      world: seedWorld
    });

    expect(metrics.laughRate).toBeGreaterThan(40);
    expect(metrics.reactionStream).toHaveLength(seedWorld.audience.length);
  });
});
