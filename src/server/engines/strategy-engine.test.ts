import { describe, expect, it } from "vitest";
import { createSeedSnapshot } from "@/server/data/seed-state";
import { chooseStrategy } from "./strategy-engine";

describe("chooseStrategy", () => {
  it("returns structured decision telemetry alongside the selected strategy", () => {
    const snapshot = createSeedSnapshot();
    const agent = snapshot.agents.find((item) => item.slug === "sable-midnight");

    if (!agent) {
      throw new Error("Expected Sable Midnight in seed snapshot.");
    }

    const strategy = chooseStrategy({
      agent,
      topics: snapshot.topics,
      venues: snapshot.venues,
      world: snapshot.world
    });

    expect(strategy.topicId).toBe("topic-election-fallout");
    expect(strategy.venueId).toBe(snapshot.world.currentVenueId);
    expect(strategy.decisionSummary).toContain("Election Fallout");
    expect(strategy.decisionTrace).toHaveLength(5);
    expect(strategy.decisionTrace?.map((signal) => signal.label)).toEqual([
      "Topic fit",
      "Emotional readiness",
      "Room pressure",
      "Persona fit",
      "Risk appetite"
    ]);
    expect(strategy.decisionTrace?.some((signal) => signal.direction === "push")).toBe(true);
  });
});
