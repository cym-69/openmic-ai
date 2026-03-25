import { average, clamp } from "@/lib/utils";
import type { Agent, PeerEvaluation, PeerEvaluationDimension, Performance, Relationship, Topic } from "@/types/domain";

function scoreDimensions(agent: Agent, topic: Topic, relationship: Relationship | undefined): PeerEvaluationDimension {
  const dna = agent.coreIdentity.comedyDna;
  const rivalryPenalty = relationship ? relationship.rivalry * 0.08 : 0;
  const admirationBoost = relationship ? relationship.admiration * 0.05 : 0;

  return {
    originality: clamp(dna.absurdity * 0.35 + agent.adaptiveTraits.originalityBias * 0.65 + admirationBoost - rivalryPenalty),
    structure: clamp(dna.storytelling * 0.4 + agent.adaptiveTraits.pacingControl * 0.6),
    timing: clamp(agent.adaptiveTraits.pacingControl * 0.72 + agent.emotion.confidence * 0.22 - agent.emotion.stress * 0.1),
    wit: clamp(dna.intellect * 0.75 + topic.freshness * 0.12),
    honesty: clamp(dna.warmth * 0.62 + agent.emotion.shame * 0.12),
    cruelty: clamp(dna.darkness * 0.7 + agent.adaptiveTraits.aggression * 0.3),
    relevance: clamp(dna.topicality * 0.68 + topic.freshness * 0.22),
    crowdControl: clamp(agent.adaptiveTraits.crowdReading * 0.74 + agent.emotion.confidence * 0.16),
    memorability: clamp(dna.storytelling * 0.31 + dna.absurdity * 0.29 + agent.adaptiveTraits.originalityBias * 0.32)
  };
}

export function scorePeers(input: {
  performer: Agent;
  peers: Agent[];
  topic: Topic;
  performance: Pick<Performance, "crowdMetrics" | "strategy">;
}): PeerEvaluation[] {
  const { performer, peers, topic, performance } = input;

  return peers
    .filter((peer) => peer.id !== performer.id)
    .slice(0, 4)
    .map((peer) => {
      const relationship = peer.relationshipMap[performer.id];
      const dimensions = scoreDimensions(performer, topic, relationship);
      const biasScore =
        (relationship?.admiration ?? 50) * 0.12 -
        (relationship?.envy ?? 0) * 0.08 -
        (relationship?.rivalry ?? 0) * 0.09 +
        (relationship?.styleBias ?? 0) * 0.25;
      const publicScore = clamp(
        average(Object.values(dimensions)) +
          performance.crowdMetrics.laughRate * 0.15 +
          performance.crowdMetrics.roomMoodShift * 0.5 +
          biasScore
      );

      return {
        evaluatorId: peer.id,
        evaluatorName: peer.coreIdentity.name,
        publicScore,
        internalBias: {
          rivalry: relationship?.rivalry ?? 0,
          admiration: relationship?.admiration ?? 0,
          envy: relationship?.envy ?? 0,
          ideology: relationship?.ideologicalDistance ?? 0,
          stylePreference: relationship?.styleBias ?? 0
        },
        dimensions,
        summary:
          publicScore > 74
            ? "The room respected the structure and the angle carried enough edge."
            : publicScore > 58
              ? "Competent set, but the peer score says there was still a safer route than necessary."
              : "The peer layer thinks the persona and tactic were only partially aligned."
      };
    });
}
