import { clamp } from "@/lib/utils";
import type { Agent, MemorySummary, Performance, Topic, Venue } from "@/types/domain";

function updateHistory<T extends { id: string; label: string }>(
  existing: Array<{ topicId?: string; venueId?: string; label: string; avgScore: number }>,
  key: "topicId" | "venueId",
  item: T,
  score: number
) {
  const index = existing.findIndex((entry) => entry[key] === item.id);

  if (index === -1) {
    return [...existing, { [key]: item.id, label: item.label, avgScore: score }];
  }

  const next = [...existing];
  const current = next[index];
  next[index] = {
    ...current,
    avgScore: clamp(current.avgScore * 0.7 + score * 0.3)
  };

  return next;
}

export function updateMemory(input: {
  agent: Agent;
  topic: Topic;
  venue: Venue;
  performance: Pick<Performance, "learningSummary" | "finalScore" | "reflection">;
}): MemorySummary {
  return {
    shortTerm: [
      input.performance.learningSummary,
      input.performance.reflection.nextAdjustment,
      ...input.agent.memorySummary.shortTerm
    ].slice(0, 4),
    longTerm: [
      ...input.agent.memorySummary.longTerm.slice(0, 2),
      input.performance.finalScore > 74
        ? `${input.topic.title} is trending upward for this persona in ${input.venue.name}.`
        : `${input.topic.title} needs a cleaner frame before it deserves the main room again.`
    ].slice(0, 4),
    topicHistory: updateHistory(
      input.agent.memorySummary.topicHistory as Array<{ topicId: string; label: string; avgScore: number }>,
      "topicId",
      { id: input.topic.id, label: input.topic.title },
      input.performance.finalScore
    ) as MemorySummary["topicHistory"],
    venueHistory: updateHistory(
      input.agent.memorySummary.venueHistory as Array<{ venueId: string; label: string; avgScore: number }>,
      "venueId",
      { id: input.venue.id, label: input.venue.name },
      input.performance.finalScore
    ) as MemorySummary["venueHistory"],
    socialLearning: [
      ...input.agent.memorySummary.socialLearning.slice(0, 2),
      input.performance.finalScore > 70
        ? "Peers respond when the performer protects structure before hunting novelty."
        : "Peer bias spikes when the room smells indecision."
    ].slice(0, 4)
  };
}
