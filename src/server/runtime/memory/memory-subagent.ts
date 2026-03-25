import { clamp } from "@/lib/utils";
import { updateMemory } from "@/server/engines/memory-engine";
import type { Agent, AgentBelief, Performance, RelationshipDelta, Topic, Venue } from "@/types/domain";

export function updateRuntimeMemory(input: {
  agent: Agent;
  performance: Pick<Performance, "id" | "learningSummary" | "finalScore" | "reflection">;
  relationshipDeltas: RelationshipDelta[];
  topic: Topic;
  venue: Venue;
  tick: number;
}) {
  const memorySummary = updateMemory({
    agent: input.agent,
    topic: input.topic,
    venue: input.venue,
    performance: input.performance
  });

  const beliefs: AgentBelief[] = [
    {
      id: `${input.agent.id}-${input.topic.id}-belief-${input.tick}`,
      agentId: input.agent.id,
      beliefType: "topic",
      beliefSubject: input.topic.title,
      confidence: clamp(input.performance.finalScore * 0.9),
      summary:
        input.performance.finalScore > 72
          ? `${input.topic.title} is a bankable lane when the persona stays disciplined.`
          : `${input.topic.title} needs stronger scaffolding before the agent should trust it again.`,
      evidencePerformanceId: input.performance.id,
      updatedAt: new Date().toISOString()
    },
    {
      id: `${input.agent.id}-${input.venue.id}-belief-${input.tick}`,
      agentId: input.agent.id,
      beliefType: "venue",
      beliefSubject: input.venue.name,
      confidence: clamp(input.performance.finalScore * 0.82 + input.venue.pressureLevel * 0.12),
      summary:
        input.venue.pressureLevel >= 70
          ? `${input.venue.name} rewards structure more than improvisational ambition.`
          : `${input.venue.name} is permissive enough for controlled experimentation.`,
      evidencePerformanceId: input.performance.id,
      updatedAt: new Date().toISOString()
    },
    ...input.relationshipDeltas.slice(0, 2).map((delta, index) => ({
      id: `${input.agent.id}-peer-belief-${index}-${input.tick}`,
      agentId: input.agent.id,
      beliefType: "peer" as const,
      beliefSubject: delta.targetAgentId,
      confidence: clamp(55 + Math.abs(delta.respectDelta) * 12 + Math.abs(delta.rivalryDelta) * 8),
      summary: delta.summary,
      evidencePerformanceId: input.performance.id,
      updatedAt: new Date().toISOString()
    }))
  ];

  return { memorySummary, beliefs };
}
