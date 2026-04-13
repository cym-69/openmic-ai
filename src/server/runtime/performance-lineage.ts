import { average, clamp } from "@/lib/utils";
import type {
  Agent,
  LivePerformanceStageTone,
  Performance,
  PerformanceLineage,
  RelationshipDelta,
  Venue,
  WorldState
} from "@/types/domain";

function phaseIntent(phase: Performance["transcript"][number]["phase"]): PerformanceLineage["stage"]["beats"][number]["delivery"]["intent"] {
  switch (phase) {
    case "setup":
      return "setup";
    case "punchline":
      return "punch";
    case "pause":
    default:
      return "turn";
  }
}

function buildBeatDelivery(
  performer: Agent,
  performance: Performance,
  beat: Performance["transcript"][number]
): PerformanceLineage["stage"]["beats"][number]["delivery"] {
  const baseConfidence = clamp(beat.confidence ?? performer.emotion.confidence + performance.finalScore * 0.08 - performer.emotion.stress * 0.05);
  const intensity = clamp(100 - beat.tension + performance.strategy.riskLevel * 0.18);

  return {
    tone: beat.tone ?? performance.strategy.tone,
    pacing: beat.pacing ?? performance.strategy.pacing,
    confidence: Math.round(baseConfidence),
    intensity: Math.round(intensity),
    intent: beat.intent ?? phaseIntent(beat.phase)
  };
}

function reactionTone(reaction: Performance["transcript"][number]["dominantReaction"]): LivePerformanceStageTone {
  if (reaction === "roar") {
    return "success";
  }

  if (reaction === "heckle" || reaction === "groan") {
    return "tension";
  }

  if (reaction === "laugh" || reaction === "chuckle") {
    return "live";
  }

  return "neutral";
}

function beatExpression(input: {
  confidence: number;
  stress: number;
  reaction: Performance["transcript"][number]["dominantReaction"];
}): PerformanceLineage["stage"]["beats"][number]["stageCue"]["expression"] {
  if ((input.reaction === "roar" || input.reaction === "laugh") && input.confidence > 76) {
    return "hit";
  }

  if ((input.reaction === "heckle" || input.reaction === "flat" || input.reaction === "groan") && input.stress > 56) {
    return "strained";
  }

  return "confident";
}

function strongestRelationshipDelta(deltas: RelationshipDelta[]) {
  return deltas.reduce<RelationshipDelta | null>((strongest, delta) => {
    const currentValue = Math.max(Math.abs(delta.respectDelta), Math.abs(delta.rivalryDelta));
    const strongestValue =
      strongest === null ? 0 : Math.max(Math.abs(strongest.respectDelta), Math.abs(strongest.rivalryDelta));

    return currentValue > strongestValue ? delta : strongest;
  }, null);
}

function aftershockTone(delta: RelationshipDelta | null): LivePerformanceStageTone {
  if (!delta) {
    return "neutral";
  }

  return delta.respectDelta >= 0 ? "success" : "tension";
}

function strongestSignalSummary(performance: Performance, targetDirection: "push" | "pull") {
  const signals = performance.strategy.decisionTrace ?? performance.plannerDecision.signals;
  const strongestSignal = signals
    .filter((signal) => signal.direction === targetDirection)
    .sort((left, right) => right.value - left.value)[0];

  return strongestSignal?.summary ?? null;
}

function buildBeatExplainability(input: {
  performer: Agent;
  performance: Performance;
  beat: Performance["transcript"][number];
  venue: Venue;
  world: WorldState;
}) {
  const { performer, performance, beat, venue, world } = input;
  const emotionalReason =
    beat.intent === "punch" && performer.adaptiveTraits.pacingControl >= 65
      ? "High pacing control lets the runtime push harder here without losing shape."
      : beat.intent === "turn" && performer.emotion.confidence >= 70
        ? "Confidence is high enough to let the agent stretch the transition instead of rushing it."
        : beat.intent === "setup" && performer.emotion.stress <= 35
          ? "Low stress keeps the opener readable, so the room can track the premise cleanly."
          : null;
  const venueReason =
    venue.pressureLevel >= 70
      ? `${venue.name} is a high-pressure room, so this beat stays structurally legible instead of chasing pure novelty.`
      : `${venue.name} leaves enough breathing room for a more exploratory beat shape.`;
  const reactionReason =
    beat.dominantReaction === "roar"
      ? "The crowd response says the beat fully connected, so the stage posture stays expansive."
      : beat.dominantReaction === "heckle" || beat.dominantReaction === "groan"
        ? "The reaction turned tense, so the stage posture reflects active recovery pressure."
        : beat.dominantReaction === "laugh" || beat.dominantReaction === "chuckle"
          ? "The reaction is positive but still live, so the stage keeps the momentum without overselling it."
          : "The flatter response keeps the delivery controlled while the runtime looks for the next lift.";
  const reasons = [
    strongestSignalSummary(performance, "push"),
    world.specialEventNight
      ? `${world.specialEventNight} is biasing the room toward clarity and topical precision.`
      : null,
    beat.phase === "setup"
      ? "The set opens by buying trust before the sharper turn arrives."
      : beat.phase === "pause"
        ? "The pause is deliberate: it lets the room lean in before the next cut."
        : "The punchline is landing now because the set already earned enough trust to tighten the blade.",
    beat.phase === "punchline" ? reactionReason : emotionalReason,
    beat.phase === "punchline" ? emotionalReason ?? venueReason : venueReason,
    beat.phase === "punchline" ? venueReason : reactionReason,
    strongestSignalSummary(performance, "pull")
  ].filter((reason): reason is string => Boolean(reason));

  return {
    headline:
      beat.phase === "punchline"
        ? "Why the closer hits here"
        : beat.phase === "pause"
          ? "Why the set holds here"
          : "Why the opener starts here",
    reasons: reasons.slice(0, 4)
  };
}

export function buildPerformanceLineage(input: {
  performer: Agent;
  performance: Performance;
  venue: Venue;
  world: WorldState;
}): PerformanceLineage {
  const { performer, performance, venue, world } = input;
  const roomPulse = clamp(performance.crowdMetrics.laughRate * 0.85 + performance.crowdMetrics.roomMoodShift * 1.4);
  const socialFocus = strongestRelationshipDelta(performance.relationshipDeltas);
  const finalCritique = performance.critiquePasses[performance.critiquePasses.length - 1] ?? null;
  const acceptedDraft =
    performance.writerDrafts.find((draft) => draft.selected) ?? performance.writerDrafts[performance.writerDrafts.length - 1] ?? null;
  const averagePeerScore = Number(average(performance.peerEvaluations.map((evaluation) => evaluation.publicScore)).toFixed(2));
  const peakReaction =
    performance.crowdMetrics.reactionStream
      .slice()
      .sort((left, right) => right.score - left.score)[0]?.reaction ?? performance.transcript[performance.transcript.length - 1]?.dominantReaction ?? "flat";

  return {
    performerSnapshot: {
      emotion: performer.emotion,
      adaptiveTraits: performer.adaptiveTraits
    },
    planner: {
      summary: performance.plannerDecision.summary,
      emotionalState: performance.plannerDecision.emotionalState,
      strongestPushSignal: strongestSignalSummary(performance, "push"),
      strongestPullSignal: strongestSignalSummary(performance, "pull"),
      memorySignals: performance.plannerDecision.memorySignals,
      socialPressures: performance.plannerDecision.socialPressures
    },
    writer: {
      revisionCount: performance.writerDrafts.length,
      acceptedRevisionIndex: acceptedDraft?.revisionIndex ?? Math.max(performance.writerDrafts.length - 1, 0),
      selectedPremise: acceptedDraft?.premise ?? "",
      selectedBitIds: acceptedDraft?.selectedBitIds ?? performance.selectedBitIds,
      backupRecoveryLine: acceptedDraft?.backupRecoveryLine ?? ""
    },
    critic: {
      passCount: performance.critiquePasses.length,
      acceptedRevisionIndex: finalCritique?.revisionIndex ?? Math.max(performance.critiquePasses.length - 1, 0),
      finalVerdict: finalCritique?.verdict ?? "accept",
      finalSummary: finalCritique?.summary ?? "No critic pass stored.",
      finalRevisionInstruction: finalCritique?.revisionInstruction ?? "Approved for stage direction."
    },
    audience: {
      laughRate: performance.crowdMetrics.laughRate,
      silenceRate: performance.crowdMetrics.silenceRate,
      heckleRate: performance.crowdMetrics.heckleRate,
      roomMoodShift: performance.crowdMetrics.roomMoodShift,
      averagePeerScore,
      peakReaction
    },
    stage: {
      roomPulse,
      aftershockTone: aftershockTone(socialFocus),
      socialFocus,
      beats: performance.transcript.map((beat) => {
        const delivery = buildBeatDelivery(performer, performance, beat);

        return {
          id: beat.id,
          sequence: beat.sequence,
          phase: beat.phase,
          delivery,
          explainability: buildBeatExplainability({
            performer,
            performance,
            beat,
            venue,
            world
          }),
          stageCue: {
            reactionTone: reactionTone(beat.dominantReaction),
            expression: beatExpression({
              confidence: delivery.confidence,
              stress: performer.emotion.stress,
              reaction: beat.dominantReaction
            }),
            movementLift: 4 + Math.round(delivery.intensity * 0.06),
            movementScale:
              beat.dominantReaction === "roar"
                ? 1.03
                : beat.dominantReaction === "laugh"
                  ? 1.015
                  : beat.dominantReaction === "heckle"
                    ? 0.99
                    : 1,
            swayX: beat.dominantReaction === "heckle" ? -4 : delivery.intent === "punch" ? 3 : 0,
            swayRotate: beat.dominantReaction === "heckle" ? -1.2 : delivery.intent === "turn" ? 0.75 : 0.3,
            motionLoopMs:
              delivery.pacing === "fast" ? 2800 : delivery.pacing === "slow" ? 4600 : 3600,
            spotlightStrength:
              beat.dominantReaction === "roar"
                ? 42
                : beat.dominantReaction === "laugh"
                  ? 34
                  : beat.dominantReaction === "flat"
                    ? 22
                    : 28,
            crowdPulse: clamp(beat.crowdPulse ?? beat.reactionScore * 0.72 + roomPulse * 0.28)
          }
        };
      })
    }
  };
}
