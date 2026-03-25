import { deterministicAdapter } from "@/server/services/ai-adapter";
import type { Agent, PlannerDecision, Topic, WriterDraft } from "@/types/domain";

function buildPremise(agent: Agent, topic: Topic, plannerDecision: PlannerDecision, revisionIndex: number) {
  const openingSignal = plannerDecision.memorySignals[0] ?? agent.coreIdentity.styleNotes[0] ?? "core persona";

  return revisionIndex === 0
    ? `${agent.coreIdentity.name} attacks ${topic.title} through ${openingSignal}.`
    : `${agent.coreIdentity.name} revises the ${topic.title} set to improve clarity without losing ${openingSignal}.`;
}

function applyRevisionToBits(
  bits: Awaited<ReturnType<typeof deterministicAdapter.generateBits>>,
  revisionIndex: number,
  revisionInstruction: string
) {
  if (revisionIndex === 0) {
    return bits;
  }

  return bits.map((bit, index) => ({
    ...bit,
    setup: `${bit.setup} ${revisionInstruction}`,
    punchline:
      index === bits.length - 1
        ? `${bit.punchline} The callback lands cleaner and faster this time.`
        : `${bit.punchline} The framing is stripped down to protect the room read.`,
    projectedScore: Math.min(100, bit.projectedScore + 3 + revisionIndex)
  }));
}

export async function generateWriterDraft(input: {
  performanceId: string;
  revisionIndex: number;
  agent: Agent;
  topic: Topic;
  strategy: Agent["currentStrategy"];
  plannerDecision: PlannerDecision;
  revisionInstruction?: string;
}): Promise<WriterDraft> {
  const baseBits = await deterministicAdapter.generateBits({
    agent: input.agent,
    topic: input.topic,
    strategy: input.strategy
  });
  const candidateBits = applyRevisionToBits(baseBits, input.revisionIndex, input.revisionInstruction ?? "Tighten the premise.");
  const selectedBitIds = candidateBits
    .slice()
    .sort((left, right) => right.projectedScore - left.projectedScore)
    .slice(0, 3)
    .map((bit) => bit.id);

  return {
    id: `${input.performanceId}-draft-${input.revisionIndex + 1}`,
    performanceId: input.performanceId,
    revisionIndex: input.revisionIndex,
    premise: buildPremise(input.agent, input.topic, input.plannerDecision, input.revisionIndex),
    candidateBits,
    selectedBitIds,
    beatOutline: [
      "Open with the premise fast enough to anchor the room.",
      "Bridge into the sharper contradiction without losing persona continuity.",
      "Finish on the cleanest punchline and leave a recovery line in reserve."
    ],
    backupRecoveryLine: `${input.agent.coreIdentity.name} pivots to self-awareness if the room goes flat.`,
    revisionSummary:
      input.revisionIndex === 0
        ? "Initial draft grounded in the selected topic and current emotional state."
        : `Revision ${input.revisionIndex} responds to critic notes: ${input.revisionInstruction ?? "tighten clarity"}.`,
    selected: false
  };
}
