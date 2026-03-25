import { average, clamp } from "@/lib/utils";
import { critiqueWriterDraft } from "@/server/runtime/critique/critic-subagent";
import { updateRuntimeMemory } from "@/server/runtime/memory/memory-subagent";
import { planPerformance } from "@/server/runtime/planning/planner-subagent";
import { generateWriterDraft } from "@/server/runtime/generation/writer-subagent";
import { directAcceptedDraft } from "@/server/runtime/world/director-subagent";
import type { Agent, AgentBelief, Performance, RelationshipDeltaEvent, Topic, Venue, WorldState } from "@/types/domain";
import { scorePeers } from "./peer-rating-engine";
import { scoreCrowd } from "./reaction-engine";
import { reflectOnPerformance } from "./reflection-engine";
import { deriveRelationshipDeltas } from "./relationship-engine";
import { applyEvolution, evolveAgent } from "./evolution-engine";

export async function runPerformance(input: {
  runId: string;
  agent: Agent;
  peers: Agent[];
  topics: Topic[];
  venues: Venue[];
  world: WorldState;
}): Promise<{
  performance: Performance;
  updatedAgent: Agent;
  beliefs: AgentBelief[];
  relationshipEvents: RelationshipDeltaEvent[];
}> {
  const performanceId = `performance-${input.world.tick + 1}-${input.agent.slug}`;
  const { strategy, plannerDecision } = planPerformance({
    performanceId,
    agent: input.agent,
    topics: input.topics,
    venues: input.venues,
    world: input.world
  });
  const topic = input.topics.find((item) => item.id === strategy.topicId) ?? input.topics[0];
  const venue = input.venues.find((item) => item.id === strategy.venueId) ?? input.venues[0];
  const writerDrafts: Performance["writerDrafts"] = [];
  const critiquePasses: Performance["critiquePasses"] = [];
  let revisionInstruction: string | undefined;
  let acceptedDraft: Performance["writerDrafts"][number] | null = null;

  for (let revisionIndex = 0; revisionIndex <= 2; revisionIndex += 1) {
    const draft = await generateWriterDraft({
      performanceId,
      revisionIndex,
      agent: input.agent,
      topic,
      strategy,
      plannerDecision,
      revisionInstruction
    });
    const critique = critiqueWriterDraft({
      performanceId,
      agent: input.agent,
      topic,
      draft,
      maxRevisions: 2
    });
    const selected = critique.verdict === "accept";
    const persistedDraft = { ...draft, selected };

    writerDrafts.push(persistedDraft);
    critiquePasses.push(critique);

    if (selected) {
      acceptedDraft = persistedDraft;
      break;
    }

    revisionInstruction = critique.revisionInstruction;
  }

  const finalDraft = acceptedDraft ?? { ...writerDrafts[writerDrafts.length - 1], selected: true };
  const selectedBits = finalDraft.candidateBits
    .filter((bit) => finalDraft.selectedBitIds.includes(bit.id))
    .sort((left, right) => right.projectedScore - left.projectedScore)
    .slice(0, 3);
  const crowdMetrics = scoreCrowd({
    agent: input.agent,
    selectedBits,
    topic,
    world: input.world
  });
  const transcript = directAcceptedDraft({
    draft: finalDraft,
    crowdMetrics,
    tone: strategy.tone,
    pacing: strategy.pacing,
    riskLevel: strategy.riskLevel
  });
  const peerEvaluations = scorePeers({
    performer: input.agent,
    peers: input.peers,
    topic,
    performance: { crowdMetrics, strategy }
  });
  const finalScore = clamp(
    average([
      crowdMetrics.laughRate,
      100 - crowdMetrics.silenceRate,
      100 - crowdMetrics.heckleRate * 1.4,
      average(peerEvaluations.map((evaluation) => evaluation.publicScore))
    ])
  );
  const outcome =
    finalScore >= 82 ? "kill" : finalScore >= 72 ? "strong" : finalScore >= 60 ? "decent" : finalScore >= 45 ? "flat" : "bomb";
  const learningSummary =
    outcome === "kill" || outcome === "strong"
      ? `${topic.title} is now a higher-confidence lane when ${input.agent.coreIdentity.name} protects ${strategy.structure} structure.`
      : `${topic.title} is still viable, but the room signaled for clearer scaffolding and less compression.`;
  const deltas = evolveAgent({
    agent: input.agent,
    crowdMetrics,
    peerEvaluations
  });
  const reflection = await reflectOnPerformance({
    agent: input.agent,
    performance: { outcome, finalScore, learningSummary },
    crowdMetrics,
    peerEvaluations
  });
  const relationshipDeltas = deriveRelationshipDeltas({
    performer: input.agent,
    peerEvaluations,
    finalScore
  });
  const relationshipEvents: RelationshipDeltaEvent[] = relationshipDeltas.map((delta, index) => ({
    ...delta,
    id: `${performanceId}-relationship-${index + 1}`,
    performanceId,
    tick: input.world.tick + 1,
    createdAt: new Date().toISOString()
  }));
  const { memorySummary, beliefs } = updateRuntimeMemory({
    agent: input.agent,
    performance: { id: performanceId, learningSummary, finalScore, reflection },
    relationshipDeltas,
    topic,
    venue,
    tick: input.world.tick + 1
  });
  const updatedAgent = applyEvolution(
    {
      ...input.agent,
      currentStrategy: strategy,
      memorySummary
    },
    deltas
  );

  return {
    updatedAgent,
    beliefs,
    relationshipEvents,
    performance: {
      id: performanceId,
      runId: input.runId,
      tick: input.world.tick + 1,
      agentId: input.agent.id,
      venueId: venue.id,
      topicId: topic.id,
      strategy,
      plannerDecision,
      writerDrafts,
      critiquePasses,
      candidateBits: finalDraft.candidateBits,
      selectedBitIds: finalDraft.selectedBitIds,
      transcript,
      crowdMetrics,
      peerEvaluations,
      finalScore,
      outcome,
      learningSummary,
      reflection,
      traitDelta: deltas.traitDelta,
      emotionDelta: deltas.emotionDelta,
      relationshipDeltas,
      startedAt: new Date().toISOString(),
      finishedAt: new Date().toISOString()
    }
  };
}
