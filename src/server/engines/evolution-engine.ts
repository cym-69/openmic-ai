import { clamp } from "@/lib/utils";
import type { Agent, CrowdMetrics, EmotionDelta, PeerEvaluation, TraitDelta } from "@/types/domain";

export function evolveAgent(input: {
  agent: Agent;
  crowdMetrics: CrowdMetrics;
  peerEvaluations: PeerEvaluation[];
}): { traitDelta: TraitDelta; emotionDelta: EmotionDelta } {
  const peerAverage =
    input.peerEvaluations.length === 0
      ? 60
      : input.peerEvaluations.reduce((total, evaluation) => total + evaluation.publicScore, 0) /
        input.peerEvaluations.length;
  const successBias = (input.crowdMetrics.laughRate + peerAverage) / 2;

  const traitDelta: TraitDelta = {
    topicalConfidence: clamp((successBias - 55) * 0.12, -4, 5),
    originalityBias: clamp((peerAverage - 60) * 0.08, -3, 4),
    aggression: clamp((input.crowdMetrics.heckleRate - 8) * 0.2, -3, 4),
    caution: clamp((50 - input.crowdMetrics.laughRate) * 0.1, -4, 4),
    imitationResistance: clamp((peerAverage - 68) * 0.07, -3, 3),
    crowdReading: clamp((input.crowdMetrics.laughRate - input.crowdMetrics.heckleRate) * 0.09, -2, 4),
    pacingControl: clamp((input.crowdMetrics.laughRate - input.crowdMetrics.silenceRate) * 0.08, -2, 4),
    experimentation: clamp((successBias - 62) * 0.09, -3, 4)
  };

  const emotionDelta: EmotionDelta = {
    morale: clamp((successBias - 50) * 0.2, -10, 12),
    stress: clamp((48 - successBias) * 0.18, -10, 12),
    fatigue: clamp(4 + input.crowdMetrics.heckleRate * 0.08, 2, 9),
    confidence: clamp((successBias - 52) * 0.16, -8, 10),
    shame: clamp((52 - peerAverage) * 0.11, -6, 9),
    momentum: clamp((successBias - 50) * 0.18, -8, 11)
  };

  return { traitDelta, emotionDelta };
}

export function applyEvolution(agent: Agent, deltas: { traitDelta: TraitDelta; emotionDelta: EmotionDelta }) {
  return {
    ...agent,
    adaptiveTraits: {
      topicalConfidence: clamp(agent.adaptiveTraits.topicalConfidence + deltas.traitDelta.topicalConfidence),
      originalityBias: clamp(agent.adaptiveTraits.originalityBias + deltas.traitDelta.originalityBias),
      aggression: clamp(agent.adaptiveTraits.aggression + deltas.traitDelta.aggression),
      caution: clamp(agent.adaptiveTraits.caution + deltas.traitDelta.caution),
      imitationResistance: clamp(agent.adaptiveTraits.imitationResistance + deltas.traitDelta.imitationResistance),
      crowdReading: clamp(agent.adaptiveTraits.crowdReading + deltas.traitDelta.crowdReading),
      pacingControl: clamp(agent.adaptiveTraits.pacingControl + deltas.traitDelta.pacingControl),
      experimentation: clamp(agent.adaptiveTraits.experimentation + deltas.traitDelta.experimentation)
    },
    emotion: {
      morale: clamp(agent.emotion.morale + deltas.emotionDelta.morale),
      stress: clamp(agent.emotion.stress + deltas.emotionDelta.stress),
      fatigue: clamp(agent.emotion.fatigue + deltas.emotionDelta.fatigue),
      confidence: clamp(agent.emotion.confidence + deltas.emotionDelta.confidence),
      shame: clamp(agent.emotion.shame + deltas.emotionDelta.shame),
      momentum: clamp(agent.emotion.momentum + deltas.emotionDelta.momentum)
    }
  };
}
