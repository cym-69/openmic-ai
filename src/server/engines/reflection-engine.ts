import { average } from "@/lib/utils";
import { deterministicAdapter } from "@/server/services/ai-adapter";
import type { Agent, CrowdMetrics, Performance, PeerEvaluation } from "@/types/domain";

export async function reflectOnPerformance(input: {
  agent: Agent;
  performance: Pick<Performance, "outcome" | "finalScore" | "learningSummary">;
  crowdMetrics: CrowdMetrics;
  peerEvaluations: PeerEvaluation[];
}) {
  const critiqueGap =
    average(input.peerEvaluations.map((evaluation) => evaluation.publicScore)) - input.performance.finalScore;
  const reflection = await deterministicAdapter.writeReflection({
    agent: input.agent,
    performance: input.performance,
    metrics: input.crowdMetrics
  });

  if (critiqueGap > 8) {
    reflection.whatFailed.push("Peers saw more structural value than the performer felt in the moment.");
  } else if (critiqueGap < -8) {
    reflection.whatFailed.push("The performer read the room as warmer than the peer layer did.");
  }

  return reflection;
}
