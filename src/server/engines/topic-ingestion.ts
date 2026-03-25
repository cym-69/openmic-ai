import type { Topic } from "@/types/domain";
import { clamp } from "@/lib/utils";

export function normalizeSeedTopic(topic: Topic): Topic {
  return {
    ...topic,
    freshness: clamp(topic.freshness),
    controversy: clamp(topic.controversy),
    fatigue: clamp(topic.fatigue)
  };
}

export function rankTopicsForAgent(topics: Topic[], topicality: number, preferences: Record<string, number>) {
  return [...topics].sort((left, right) => {
    const leftScore = left.freshness * 0.45 + (preferences[left.category] ?? 50) * 0.35 + topicality * 0.2 - left.fatigue * 0.15;
    const rightScore = right.freshness * 0.45 + (preferences[right.category] ?? 50) * 0.35 + topicality * 0.2 - right.fatigue * 0.15;

    return rightScore - leftScore;
  });
}
