import { describe, expect, it } from "vitest";
import { seedTopics } from "@/server/data/seed-state";
import { normalizeSeedTopic, rankTopicsForAgent } from "./topic-ingestion";

describe("topic ingestion", () => {
  it("normalizes seeded topic values", () => {
    const normalized = normalizeSeedTopic({ ...seedTopics[0], freshness: 140, controversy: -6, fatigue: 101 });

    expect(normalized.freshness).toBe(100);
    expect(normalized.controversy).toBe(0);
    expect(normalized.fatigue).toBe(100);
  });

  it("ranks topical political topics first for high-topicality agents", () => {
    const ranked = rankTopicsForAgent(seedTopics, 90, { politics: 95, culture: 50, tech: 45, society: 40 });

    expect(ranked[0].category).toBe("politics");
  });
});
