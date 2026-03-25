import { clamp } from "@/lib/utils";
import type { CrowdMetrics, PerformanceBit, WriterDraft } from "@/types/domain";

function dominantReaction(laughRate: number) {
  if (laughRate > 78) return "roar";
  if (laughRate > 65) return "laugh";
  if (laughRate > 54) return "chuckle";
  return "flat";
}

export function directAcceptedDraft(input: {
  draft: WriterDraft;
  crowdMetrics: CrowdMetrics;
  tone: PerformanceBit["tone"];
  pacing: PerformanceBit["pacing"];
  riskLevel: number;
}): PerformanceBit[] {
  const selectedBits = input.draft.candidateBits
    .filter((bit) => input.draft.selectedBitIds.includes(bit.id))
    .sort((left, right) => right.projectedScore - left.projectedScore)
    .slice(0, 3);
  const reaction = dominantReaction(input.crowdMetrics.laughRate);

  return selectedBits.map((bit, index) => {
    const phase = index === 0 ? "setup" : index === selectedBits.length - 1 ? "punchline" : "pause";
    const role = index === 0 ? "setup" : index === selectedBits.length - 1 ? "punchline" : "bridge";
    const intent = index === 0 ? "setup" : index === selectedBits.length - 1 ? "punch" : "turn";
    const reactionScore = clamp(bit.projectedScore + input.crowdMetrics.laughRate * 0.08);

    return {
      id: `transcript-${bit.id}-${index + 1}`,
      sequence: index + 1,
      phase,
      role,
      transcript: index === 0 ? bit.setup : index === selectedBits.length - 1 ? bit.punchline : "The room leans forward for the turn.",
      reactionScore,
      dominantReaction: reaction,
      intent,
      tone: input.tone,
      confidence: clamp(48 + reactionScore * 0.42 + input.riskLevel * 0.08),
      tension: clamp(100 - reactionScore * 0.58 + (phase === "punchline" ? 8 : 0)),
      pacing: input.pacing,
      recoveryMarker: index === selectedBits.length - 1 && input.crowdMetrics.heckleRate > 10,
      crowdPulse: clamp(reactionScore * 0.72 + input.crowdMetrics.roomMoodShift * 1.8)
    };
  });
}
