import { clamp } from "@/lib/utils";
import type { Agent, PeerEvaluation, Relationship, RelationshipDelta } from "@/types/domain";

function baseRelationship(observer: Agent, targetAgentId: string): Relationship {
  return {
    agentId: observer.id,
    targetAgentId,
    respect: 50,
    rivalry: 20,
    admiration: 20,
    envy: 10,
    ideologicalDistance: 25,
    styleBias: 0,
    note: "Relationship formed through observed stage performance."
  };
}

export function deriveRelationshipDeltas(input: {
  performer: Agent;
  peerEvaluations: PeerEvaluation[];
  finalScore: number;
}): RelationshipDelta[] {
  const cause =
    input.finalScore >= 82 ? "breakout-set" : input.finalScore < 50 ? "bombed-set" : "peer-score";

  return input.peerEvaluations.map((evaluation) => {
    const biasPressure = evaluation.internalBias.rivalry * 0.04 + evaluation.internalBias.envy * 0.03;
    const respectDelta =
      evaluation.publicScore >= 78
        ? clamp((evaluation.publicScore - 74) * 0.22, 0, 6)
        : evaluation.publicScore <= 56
          ? clamp((evaluation.publicScore - 56) * 0.18, -5, 0)
          : clamp((evaluation.publicScore - 64) * 0.08, -1.5, 2);
    let rivalryDelta =
      evaluation.publicScore >= 74
        ? clamp(biasPressure + (evaluation.publicScore - 74) * 0.07, 0, 4)
        : clamp(-0.9 + (evaluation.internalBias.rivalry - 50) * 0.03, -2, 2);

    if (cause === "bombed-set" && evaluation.internalBias.rivalry < 65) {
      rivalryDelta = Math.min(rivalryDelta, -0.35);
    }

    return {
      agentId: evaluation.evaluatorId,
      targetAgentId: input.performer.id,
      respectDelta: Number(respectDelta.toFixed(2)),
      rivalryDelta: Number(rivalryDelta.toFixed(2)),
      cause,
      summary:
        respectDelta >= 2
          ? `${evaluation.evaluatorName} raised respect after a convincing set.`
          : respectDelta <= -2
            ? `${evaluation.evaluatorName} lost respect in the aftermath of the set.`
            : `${evaluation.evaluatorName} adjusted rivalry more than respect after watching the set.`
    };
  });
}

export function applyRelationshipDeltas(agents: Agent[], deltas: RelationshipDelta[]) {
  if (deltas.length === 0) {
    return agents;
  }

  return agents.map((agent) => {
    const relevant = deltas.filter((delta) => delta.agentId === agent.id);

    if (relevant.length === 0) {
      return agent;
    }

    const relationshipMap = { ...agent.relationshipMap };

    for (const delta of relevant) {
      const current = relationshipMap[delta.targetAgentId] ?? baseRelationship(agent, delta.targetAgentId);
      relationshipMap[delta.targetAgentId] = {
        ...current,
        respect: clamp(current.respect + delta.respectDelta),
        rivalry: clamp(current.rivalry + delta.rivalryDelta),
        note: delta.summary
      };
    }

    return {
      ...agent,
      relationshipMap
    };
  });
}
