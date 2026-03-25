import { describe, expect, it } from "vitest";
import { createSeedSnapshot } from "@/server/data/seed-state";
import { buildAgentExplainabilityBrief } from "./agent-explainability";

describe("buildAgentExplainabilityBrief", () => {
  it("derives an operator-facing brief from identity, runtime, memory, and social state", () => {
    const snapshot = createSeedSnapshot();
    const agent = snapshot.agents.find((item) => item.slug === "sable-midnight");

    if (!agent) {
      throw new Error("Expected Sable Midnight in seed snapshot.");
    }

    const brief = buildAgentExplainabilityBrief(snapshot, agent);

    expect(brief.agentId).toBe(agent.id);
    expect(brief.headline).toContain("Sable Midnight");
    expect(brief.soul.archetype).toBe(agent.coreIdentity.archetype);
    expect(brief.soul.primaryDrive).toBe("independence");
    expect(brief.heart.state).toBe("surging");
    expect(brief.brain.topicLabel).toBe("Election Fallout");
    expect(brief.brain.venueLabel).toBe("Main Stage");
    expect(brief.brain.signals.length).toBeGreaterThan(0);
    expect(brief.brain.signals[0]?.label).toBe("Topic fit");
    expect(brief.memory.summary).toContain("Election Fallout");
    expect(brief.pressure.summary).toContain("Policy Roast Test");
    expect(brief.operatorNote.length).toBeGreaterThan(20);
  });

  it("flags fragile agents for lower-risk operator guidance", () => {
    const snapshot = createSeedSnapshot();
    const agent = snapshot.agents.find((item) => item.slug === "brick-mandolin");

    if (!agent) {
      throw new Error("Expected Brick Mandolin in seed snapshot.");
    }

    const brief = buildAgentExplainabilityBrief(snapshot, agent);

    expect(brief.heart.state).toBe("fragile");
    expect(brief.operatorNote).toContain("Reduce cognitive load");
    expect(brief.pressure.label).toContain("Rivalry");
  });
});
