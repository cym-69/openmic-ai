import type { Prisma } from "@prisma/client";
import { createSeedSnapshot } from "@/server/data/seed-state";
import { advanceSnapshot } from "@/server/engines/scheduler";
import { hasDatabaseUrl, prisma } from "@/server/prisma";
import { replaceSnapshot } from "@/server/repositories/snapshot-persistence";
import type {
  Agent,
  AgentBelief,
  AgentTraitSnapshot,
  ClubSnapshot,
  Performance,
  RelationshipDeltaEvent,
  RunSource,
  Topic,
  Venue,
  WorldState
} from "@/types/domain";

let memorySnapshot: ClubSnapshot | null = null;
let persistenceStatus: {
  mode: "database" | "memory";
  issue: string | null;
} = {
  mode: "memory",
  issue: hasDatabaseUrl() ? "Database not yet verified for the current schema." : "DATABASE_URL is not configured."
};

function describeError(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return "Unknown persistence error.";
}

function recordMemoryFallback(issue: string) {
  persistenceStatus = {
    mode: "memory",
    issue
  };
}

function recordDatabaseHealthy() {
  persistenceStatus = {
    mode: "database",
    issue: null
  };
}

function fromJson<T>(value: Prisma.JsonValue) {
  return value as unknown as T;
}

function getMemorySnapshot() {
  if (!memorySnapshot) {
    memorySnapshot = createSeedSnapshot();
  }

  return structuredClone(memorySnapshot);
}

function parseAgent(record: {
  id: string;
  slug: string;
  coreIdentity: Prisma.JsonValue;
  adaptiveTraits: Prisma.JsonValue;
  emotionState: Prisma.JsonValue;
  socialTraits: Prisma.JsonValue;
  currentStrategy: Prisma.JsonValue;
  memories: {
    shortTerm: Prisma.JsonValue;
    longTerm: Prisma.JsonValue;
    topicHistory: Prisma.JsonValue;
    venueHistory: Prisma.JsonValue;
    socialLearning: Prisma.JsonValue;
  } | null;
  outgoingRelations: Array<{
    targetAgentId: string;
    respect: number;
    rivalry: number;
    admiration: number;
    envy: number;
    ideologicalDistance: number;
    styleBias: number;
    note: string;
  }>;
}): Agent {
  return {
    id: record.id,
    slug: record.slug,
    coreIdentity: fromJson<Agent["coreIdentity"]>(record.coreIdentity),
    adaptiveTraits: fromJson<Agent["adaptiveTraits"]>(record.adaptiveTraits),
    emotion: fromJson<Agent["emotion"]>(record.emotionState),
    socialTraits: fromJson<Agent["socialTraits"]>(record.socialTraits),
    currentStrategy: fromJson<Agent["currentStrategy"]>(record.currentStrategy),
    relationshipMap: Object.fromEntries(
      record.outgoingRelations.map((relationship) => [
        relationship.targetAgentId,
        {
          agentId: record.id,
          targetAgentId: relationship.targetAgentId,
          respect: relationship.respect,
          rivalry: relationship.rivalry,
          admiration: relationship.admiration,
          envy: relationship.envy,
          ideologicalDistance: relationship.ideologicalDistance,
          styleBias: relationship.styleBias,
          note: relationship.note
        }
      ])
    ),
    memorySummary: record.memories
      ? {
          shortTerm: record.memories.shortTerm as Agent["memorySummary"]["shortTerm"],
          longTerm: record.memories.longTerm as Agent["memorySummary"]["longTerm"],
          topicHistory: record.memories.topicHistory as Agent["memorySummary"]["topicHistory"],
          venueHistory: record.memories.venueHistory as Agent["memorySummary"]["venueHistory"],
          socialLearning: record.memories.socialLearning as Agent["memorySummary"]["socialLearning"]
        }
      : {
          shortTerm: [],
          longTerm: [],
          topicHistory: [],
          venueHistory: [],
          socialLearning: []
        }
  };
}

async function loadDatabaseSnapshot(): Promise<ClubSnapshot | null> {
  if (!hasDatabaseUrl()) {
    recordMemoryFallback("DATABASE_URL is not configured.");
    return null;
  }

  try {
    const [agents, topics, venues, world, runs, performances, traitSnapshots, beliefs, relationshipEvents] = await Promise.all([
      prisma.agent.findMany({
        include: {
          memories: true,
          outgoingRelations: true
        }
      }),
      prisma.topic.findMany({ where: { active: true } }),
      prisma.venue.findMany(),
      prisma.worldState.findUnique({ where: { id: "primary-world" } }),
      prisma.simulationRun.findMany({
        orderBy: { updatedAt: "desc" },
        take: 12
      }),
      prisma.performance.findMany({
        orderBy: { tick: "desc" },
        include: {
          bits: true,
          evaluations: true,
          reflection: true,
          strategyDecision: true,
          generationDrafts: {
            orderBy: { revisionIndex: "asc" }
          },
          critiquePasses: {
            orderBy: { revisionIndex: "asc" }
          },
          relationshipEvents: true
        },
        take: 12
      }),
      prisma.agentTraitSnapshot.findMany({
        orderBy: { tick: "desc" },
        take: 36
      }),
      prisma.agentBelief.findMany({
        orderBy: { updatedAt: "desc" },
        take: 160
      }),
      prisma.relationshipDeltaEvent.findMany({
        orderBy: { createdAt: "desc" },
        take: 160
      })
    ]);

    if (!world || agents.length === 0) {
      recordMemoryFallback("Database is reachable but empty for the current OpenMic snapshot.");
      return null;
    }

    const snapshot = {
      agents: agents.map(parseAgent),
      topics: topics.map((topic) => ({
        id: topic.id,
        slug: topic.slug,
        category: topic.category as Topic["category"],
        title: topic.title,
        summary: topic.summary,
        contradictions: topic.contradictions as string[],
        comedyAngles: topic.comedyAngles as string[],
        freshness: topic.freshness,
        controversy: topic.controversy,
        fatigue: topic.fatigue,
        region: topic.region,
        sourceType: topic.sourceType as Topic["sourceType"]
      })),
      venues: venues.map((venue) => ({
        id: venue.id,
        slug: venue.slug,
        name: venue.name,
        stageType: venue.stageType as Venue["stageType"],
        description: venue.description,
        roomMoodBase: venue.roomMoodBase,
        pressureLevel: venue.pressureLevel,
        capacity: venue.capacity,
        queue: venue.queue as string[]
      })),
      world: {
        id: world.id,
        tick: world.tick,
        currentPerformerId: world.currentPerformerId,
        currentVenueId: world.currentVenueId,
        activeRunId: world.activeRunId,
        roomMood: world.roomMood,
        roomFatigue: world.roomFatigue,
        specialEventNight: world.specialEventNight,
        dominantStyles: fromJson<string[]>(world.dominantStyles),
        activeTopicIds: fromJson<string[]>(world.activeTopicIds),
        queue: fromJson<string[]>(world.queue),
        autonomyLog: fromJson<WorldState["autonomyLog"]>(world.autonomyLog),
        audience: fromJson<WorldState["audience"]>(world.audience),
        updatedAt: world.updatedAt.toISOString()
      },
      runs: runs.map((run) => ({
        id: run.id,
        source: run.source as ClubSnapshot["runs"][number]["source"],
        status: run.status as ClubSnapshot["runs"][number]["status"],
        seedVersion: run.seedVersion,
        configVersion: run.configVersion,
        currentTick: run.currentTick,
        startedAt: run.startedAt.toISOString(),
        finishedAt: run.finishedAt?.toISOString() ?? null,
        updatedAt: run.updatedAt.toISOString()
      })),
      performances: performances.map((performance) => ({
        id: performance.id,
        runId: performance.runId,
        tick: performance.tick,
        agentId: performance.agentId,
        venueId: performance.venueId,
        topicId: performance.topicId,
        strategy: fromJson<Performance["strategy"]>(performance.strategy),
        plannerDecision:
          (performance.strategyDecision
            ? {
                id: performance.strategyDecision.id,
                performanceId: performance.strategyDecision.performanceId,
                topicId: performance.strategyDecision.topicId,
                venueId: performance.strategyDecision.venueId,
                objective: performance.strategyDecision.objective,
                summary: performance.strategyDecision.summary,
                signals: fromJson<Performance["plannerDecision"]["signals"]>(performance.strategyDecision.signals),
                emotionalState: performance.strategyDecision.emotionalState,
                memorySignals: fromJson<Performance["plannerDecision"]["memorySignals"]>(performance.strategyDecision.memorySignals),
                socialPressures: fromJson<Performance["plannerDecision"]["socialPressures"]>(performance.strategyDecision.socialPressures)
              }
            : undefined) ?? {
            id: `planner-${performance.id}`,
            performanceId: performance.id,
            topicId: performance.topicId,
            venueId: performance.venueId,
            objective: "",
            summary: "",
            signals: [],
            emotionalState: "steady",
            memorySignals: [],
            socialPressures: []
          },
        writerDrafts: performance.generationDrafts.map((draft) => ({
          id: draft.id,
          performanceId: draft.performanceId,
          revisionIndex: draft.revisionIndex,
          premise: draft.premise,
          candidateBits: fromJson<Performance["writerDrafts"][number]["candidateBits"]>(draft.candidateBits),
          selectedBitIds: fromJson<string[]>(draft.selectedBitIds),
          beatOutline: fromJson<string[]>(draft.beatOutline),
          backupRecoveryLine: draft.backupRecoveryLine,
          revisionSummary: draft.revisionSummary,
          selected: draft.selected
        })),
        critiquePasses: performance.critiquePasses.map((critique) => ({
          id: critique.id,
          performanceId: critique.performanceId,
          draftId: critique.draftId,
          revisionIndex: critique.revisionIndex,
          verdict: critique.verdict as Performance["critiquePasses"][number]["verdict"],
          summary: critique.summary,
          revisionInstruction: critique.revisionInstruction,
          scorecard: fromJson<Performance["critiquePasses"][number]["scorecard"]>(critique.scorecard)
        })),
        candidateBits: fromJson<Performance["candidateBits"]>(performance.candidateBits),
        selectedBitIds: fromJson<string[]>(performance.selectedBitIds),
        crowdMetrics: fromJson<Performance["crowdMetrics"]>(performance.crowdMetrics),
        relationshipDeltas: fromJson<Performance["relationshipDeltas"]>(performance.relationshipDeltas),
        peerEvaluations: performance.evaluations.map((evaluation) => ({
          evaluatorId: evaluation.evaluatorId,
          evaluatorName: evaluation.evaluatorName,
          publicScore: evaluation.publicScore,
          internalBias: fromJson<Performance["peerEvaluations"][number]["internalBias"]>(evaluation.internalBias),
          dimensions: fromJson<Performance["peerEvaluations"][number]["dimensions"]>(evaluation.dimensions),
          summary: evaluation.summary
        })),
        transcript: performance.bits.map((bit) => ({
          id: bit.id,
          sequence: bit.sequence,
          phase: bit.phase as Performance["transcript"][number]["phase"],
          role: bit.beatRole as Performance["transcript"][number]["role"],
          transcript: bit.transcript,
          reactionScore: bit.reactionScore,
          dominantReaction: bit.dominantReaction as Performance["transcript"][number]["dominantReaction"],
          intent: bit.intent as Performance["transcript"][number]["intent"],
          tone: bit.tone as Performance["transcript"][number]["tone"],
          confidence: bit.confidenceScore,
          tension: bit.tensionScore,
          pacing: bit.pacing as Performance["transcript"][number]["pacing"],
          recoveryMarker: bit.recoveryMarker,
          crowdPulse: bit.crowdPulse
        })),
        finalScore: performance.finalScore,
        outcome: performance.outcome as Performance["outcome"],
        learningSummary: performance.learningSummary,
        reflection: (performance.reflection ? fromJson<Performance["reflection"]>(performance.reflection.structured) : undefined) ?? {
          summary: performance.reflection?.summary ?? "",
          whatWorked: [],
          whatFailed: [],
          nextAdjustment: "",
          emotionalInterpretation: ""
        },
        traitDelta: fromJson<Performance["traitDelta"]>(performance.traitDelta),
        emotionDelta: fromJson<Performance["emotionDelta"]>(performance.emotionDelta),
        startedAt: performance.startedAt.toISOString(),
        finishedAt: performance.finishedAt.toISOString()
      })),
      traitSnapshots: traitSnapshots.map((snapshot) => ({
        id: snapshot.id,
        agentId: snapshot.agentId,
        tick: snapshot.tick,
        adaptiveTraits: fromJson<AgentTraitSnapshot["adaptiveTraits"]>(snapshot.adaptiveTraits),
        emotion: fromJson<AgentTraitSnapshot["emotion"]>(snapshot.emotionState),
        createdAt: snapshot.createdAt.toISOString()
      })),
      agentBeliefs: beliefs.map((belief) => ({
        id: belief.id,
        agentId: belief.agentId,
        beliefType: belief.beliefType as AgentBelief["beliefType"],
        beliefSubject: belief.beliefSubject,
        confidence: belief.confidence,
        summary: belief.summary,
        evidencePerformanceId: belief.evidencePerformanceId,
        updatedAt: belief.updatedAt.toISOString()
      })),
      relationshipEvents: relationshipEvents.map((event) => ({
        id: event.id,
        performanceId: event.performanceId,
        agentId: event.agentId,
        targetAgentId: event.targetAgentId,
        tick: event.tick,
        respectDelta: event.respectDelta,
        rivalryDelta: event.rivalryDelta,
        cause: event.cause as RelationshipDeltaEvent["cause"],
        summary: event.summary,
        createdAt: event.createdAt.toISOString()
      }))
    };

    recordDatabaseHealthy();
    return snapshot;
  } catch (error) {
    recordMemoryFallback(`Database snapshot load failed: ${describeError(error)}`);
    return null;
  }
}

async function persistSnapshot(snapshot: ClubSnapshot) {
  if (!hasDatabaseUrl()) {
    recordMemoryFallback("DATABASE_URL is not configured.");
    memorySnapshot = structuredClone(snapshot);
    return;
  }

  try {
    await replaceSnapshot(prisma, snapshot);
    recordDatabaseHealthy();
  } catch (error) {
    recordMemoryFallback(`Database snapshot write failed: ${describeError(error)}`);
    memorySnapshot = structuredClone(snapshot);
    return;
  }

  memorySnapshot = structuredClone(snapshot);
}

export async function getSnapshot() {
  const databaseSnapshot = await loadDatabaseSnapshot();
  if (databaseSnapshot) {
    memorySnapshot = structuredClone(databaseSnapshot);
    return databaseSnapshot;
  }

  return getMemorySnapshot();
}

export async function advanceWorld(input: number | { steps?: number; runId?: string; source?: RunSource } = 1) {
  const options = typeof input === "number" ? { steps: input } : input;
  let snapshot = await getSnapshot();
  let latestResult: Awaited<ReturnType<typeof advanceSnapshot>>["result"] | null = null;

  for (let index = 0; index < (options.steps ?? 1); index += 1) {
    const next = await advanceSnapshot(snapshot, {
      runId: options.runId,
      source: options.source
    });
    snapshot = next.snapshot;
    latestResult = next.result;
  }

  await persistSnapshot(snapshot);

  return { snapshot, result: latestResult };
}

export async function resetWorld() {
  const snapshot = createSeedSnapshot();
  await persistSnapshot(snapshot);
  return snapshot;
}

export async function findAgentBySlug(slug: string) {
  const snapshot = await getSnapshot();
  return snapshot.agents.find((agent) => agent.slug === slug) ?? null;
}

export function getPersistenceStatus() {
  return persistenceStatus;
}
