import { average, clamp } from "@/lib/utils";
import { evaluateHeartState } from "@/server/runtime/emotion/heart-state";
import { buildSoulProfile } from "@/server/runtime/identity/soul-profile";
import type { Agent, CriticScorecard, CriticVerdict, Topic, WriterDraft } from "@/types/domain";

function scoreDraft(input: {
  agent: Agent;
  topic: Topic;
  draft: WriterDraft;
}): CriticScorecard {
  const heart = evaluateHeartState(input.agent);
  const soul = buildSoulProfile(input.agent);
  const projectedAverage = average(input.draft.candidateBits.map((bit) => bit.projectedScore));
  const topicFit = clamp(input.agent.coreIdentity.topicPreferences[input.topic.category] * 0.7 + input.topic.freshness * 0.3);

  return {
    personaFit: clamp(soul.styleAnchors.length * 12 + input.agent.adaptiveTraits.imitationResistance * 0.6),
    topicRelevance: clamp(topicFit),
    structuralQuality: clamp(projectedAverage * 0.68 + (input.draft.beatOutline.length >= 3 ? 18 : 8)),
    novelty: clamp(input.agent.coreIdentity.immutableTraits.noveltyDrive * 0.72 + input.agent.adaptiveTraits.experimentation * 0.28),
    audienceFit: clamp(projectedAverage * 0.58 + (heart.label === "fragile" ? -8 : 8))
  };
}

function revisionInstruction(scorecard: CriticScorecard) {
  const pairs = Object.entries(scorecard).sort((left, right) => left[1] - right[1]);
  const weakest = pairs[0]?.[0] ?? "structuralQuality";

  switch (weakest) {
    case "personaFit":
      return "Re-anchor the draft in the comic's authored voice and style anchors.";
    case "topicRelevance":
      return "Make the contradiction more explicit so the topic reads faster.";
    case "novelty":
      return "Find a less generic angle before the closer.";
    case "audienceFit":
      return "Protect the room with a clearer bridge and a stronger safety valve.";
    case "structuralQuality":
    default:
      return "Tighten the setup-to-punch progression and reduce excess framing.";
  }
}

export function critiqueWriterDraft(input: {
  performanceId: string;
  agent: Agent;
  topic: Topic;
  draft: WriterDraft;
  maxRevisions: number;
}): CriticVerdict {
  const scorecard = scoreDraft(input);
  const overall = average(Object.values(scorecard));
  const accept = overall >= 67 || input.draft.revisionIndex >= input.maxRevisions;

  return {
    id: `${input.performanceId}-critique-${input.draft.revisionIndex + 1}`,
    performanceId: input.performanceId,
    draftId: input.draft.id,
    revisionIndex: input.draft.revisionIndex,
    verdict: accept ? "accept" : "revise",
    summary: accept
      ? `Critic approved the draft at revision ${input.draft.revisionIndex + 1} with a ${Math.round(overall)} composite score.`
      : `Critic requested another pass after a ${Math.round(overall)} composite score.`,
    revisionInstruction: accept ? "Approved for stage direction." : revisionInstruction(scorecard),
    scorecard
  };
}
