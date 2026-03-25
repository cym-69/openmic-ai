import type { Prisma, PrismaClient } from "@prisma/client";
import type { ClubSnapshot } from "@/types/domain";

function toJson(value: unknown) {
  return value as Prisma.InputJsonValue;
}

async function writeSnapshotData(db: Prisma.TransactionClient, snapshot: ClubSnapshot) {
  await db.critiquePass.deleteMany();
  await db.generationDraft.deleteMany();
  await db.strategyDecision.deleteMany();
  await db.relationshipDeltaEvent.deleteMany();
  await db.evaluation.deleteMany();
  await db.performanceBit.deleteMany();
  await db.reflection.deleteMany();
  await db.performance.deleteMany();
  await db.simulationRun.deleteMany();
  await db.agentBelief.deleteMany();
  await db.agentTraitSnapshot.deleteMany();
  await db.agentRelationship.deleteMany();
  await db.memorySummary.deleteMany();
  await db.worldState.deleteMany();
  await db.topic.deleteMany();
  await db.venue.deleteMany();
  await db.agent.deleteMany();

  for (const agent of snapshot.agents) {
    await db.agent.create({
      data: {
        id: agent.id,
        slug: agent.slug,
        name: agent.coreIdentity.name,
        archetype: agent.coreIdentity.archetype,
        voice: agent.coreIdentity.voice,
        logline: agent.coreIdentity.logline,
        coreIdentity: toJson(agent.coreIdentity),
        adaptiveTraits: toJson(agent.adaptiveTraits),
        emotionState: toJson(agent.emotion),
        socialTraits: toJson(agent.socialTraits),
        currentStrategy: toJson(agent.currentStrategy)
      }
    });

    await db.memorySummary.create({
      data: {
        id: `memory-${agent.id}`,
        agentId: agent.id,
        shortTerm: toJson(agent.memorySummary.shortTerm),
        longTerm: toJson(agent.memorySummary.longTerm),
        topicHistory: toJson(agent.memorySummary.topicHistory),
        venueHistory: toJson(agent.memorySummary.venueHistory),
        socialLearning: toJson(agent.memorySummary.socialLearning)
      }
    });
  }

  if (snapshot.agentBeliefs.length > 0) {
    await db.agentBelief.createMany({
      data: snapshot.agentBeliefs.map((belief) => ({
        id: belief.id,
        agentId: belief.agentId,
        beliefType: belief.beliefType,
        beliefSubject: belief.beliefSubject,
        confidence: belief.confidence,
        summary: belief.summary,
        evidencePerformanceId: belief.evidencePerformanceId,
        updatedAt: new Date(belief.updatedAt)
      }))
    });
  }

  for (const agent of snapshot.agents) {
    for (const relationship of Object.values(agent.relationshipMap)) {
      await db.agentRelationship.create({
        data: {
          id: `${relationship.agentId}-${relationship.targetAgentId}`,
          agentId: relationship.agentId,
          targetAgentId: relationship.targetAgentId,
          respect: relationship.respect,
          rivalry: relationship.rivalry,
          admiration: relationship.admiration,
          envy: relationship.envy,
          ideologicalDistance: relationship.ideologicalDistance,
          styleBias: relationship.styleBias,
          note: relationship.note
        }
      });
    }
  }

  if (snapshot.topics.length > 0) {
    await db.topic.createMany({
      data: snapshot.topics.map((topic) => ({
        ...topic,
        contradictions: toJson(topic.contradictions),
        comedyAngles: toJson(topic.comedyAngles),
        active: true
      }))
    });
  }

  if (snapshot.venues.length > 0) {
    await db.venue.createMany({
      data: snapshot.venues.map((venue) => ({
        ...venue,
        queue: toJson(venue.queue)
      }))
    });
  }

  await db.worldState.create({
    data: {
      id: snapshot.world.id,
      tick: snapshot.world.tick,
      currentPerformerId: snapshot.world.currentPerformerId,
      currentVenueId: snapshot.world.currentVenueId,
      activeRunId: snapshot.world.activeRunId,
      roomMood: snapshot.world.roomMood,
      roomFatigue: snapshot.world.roomFatigue,
      specialEventNight: snapshot.world.specialEventNight,
      dominantStyles: toJson(snapshot.world.dominantStyles),
      activeTopicIds: toJson(snapshot.world.activeTopicIds),
      queue: toJson(snapshot.world.queue),
      autonomyLog: toJson(snapshot.world.autonomyLog),
      audience: toJson(snapshot.world.audience)
    }
  });

  if (snapshot.traitSnapshots.length > 0) {
    await db.agentTraitSnapshot.createMany({
      data: snapshot.traitSnapshots.map((snapshotItem) => ({
        id: snapshotItem.id,
        agentId: snapshotItem.agentId,
        tick: snapshotItem.tick,
        adaptiveTraits: toJson(snapshotItem.adaptiveTraits),
        emotionState: toJson(snapshotItem.emotion)
      }))
    });
  }

  if (snapshot.runs.length > 0) {
    await db.simulationRun.createMany({
      data: snapshot.runs.map((run) => ({
        id: run.id,
        source: run.source,
        status: run.status,
        seedVersion: run.seedVersion,
        configVersion: run.configVersion,
        currentTick: run.currentTick,
        startedAt: new Date(run.startedAt),
        finishedAt: run.finishedAt ? new Date(run.finishedAt) : null,
        updatedAt: new Date(run.updatedAt)
      }))
    });
  }

  for (const performance of snapshot.performances) {
    await db.performance.create({
      data: {
        id: performance.id,
        runId: performance.runId,
        tick: performance.tick,
        agentId: performance.agentId,
        venueId: performance.venueId,
        topicId: performance.topicId,
        strategy: toJson(performance.strategy),
        traitDelta: toJson(performance.traitDelta),
        emotionDelta: toJson(performance.emotionDelta),
        candidateBits: toJson(performance.candidateBits),
        selectedBitIds: toJson(performance.selectedBitIds),
        crowdMetrics: toJson(performance.crowdMetrics),
        relationshipDeltas: toJson(performance.relationshipDeltas),
        finalScore: performance.finalScore,
        outcome: performance.outcome,
        learningSummary: performance.learningSummary,
        startedAt: new Date(performance.startedAt),
        finishedAt: new Date(performance.finishedAt)
      }
    });

    if (performance.transcript.length > 0) {
      await db.performanceBit.createMany({
        data: performance.transcript.map((bit) => ({
          id: bit.id,
          performanceId: performance.id,
          sequence: bit.sequence,
          phase: bit.phase,
          beatRole: bit.role,
          transcript: bit.transcript,
          reactionScore: bit.reactionScore,
          dominantReaction: bit.dominantReaction,
          intent: bit.intent,
          tone: bit.tone,
          confidenceScore: bit.confidence,
          tensionScore: bit.tension,
          pacing: bit.pacing,
          recoveryMarker: bit.recoveryMarker,
          crowdPulse: bit.crowdPulse
        }))
      });
    }

    await db.strategyDecision.create({
      data: {
        id: performance.plannerDecision.id,
        performanceId: performance.id,
        agentId: performance.agentId,
        topicId: performance.plannerDecision.topicId,
        venueId: performance.plannerDecision.venueId,
        objective: performance.plannerDecision.objective,
        summary: performance.plannerDecision.summary,
        signals: toJson(performance.plannerDecision.signals),
        emotionalState: performance.plannerDecision.emotionalState,
        memorySignals: toJson(performance.plannerDecision.memorySignals),
        socialPressures: toJson(performance.plannerDecision.socialPressures)
      }
    });

    if (performance.writerDrafts.length > 0) {
      await db.generationDraft.createMany({
        data: performance.writerDrafts.map((draft) => ({
          id: draft.id,
          performanceId: performance.id,
          revisionIndex: draft.revisionIndex,
          premise: draft.premise,
          candidateBits: toJson(draft.candidateBits),
          selectedBitIds: toJson(draft.selectedBitIds),
          beatOutline: toJson(draft.beatOutline),
          backupRecoveryLine: draft.backupRecoveryLine,
          revisionSummary: draft.revisionSummary,
          selected: draft.selected
        }))
      });
    }

    if (performance.critiquePasses.length > 0) {
      await db.critiquePass.createMany({
        data: performance.critiquePasses.map((critique) => ({
          id: critique.id,
          performanceId: performance.id,
          draftId: critique.draftId,
          revisionIndex: critique.revisionIndex,
          verdict: critique.verdict,
          summary: critique.summary,
          revisionInstruction: critique.revisionInstruction,
          scorecard: toJson(critique.scorecard)
        }))
      });
    }

    if (performance.peerEvaluations.length > 0) {
      await db.evaluation.createMany({
        data: performance.peerEvaluations.map((evaluation) => ({
          id: `${performance.id}-${evaluation.evaluatorId}`,
          performanceId: performance.id,
          evaluatorId: evaluation.evaluatorId,
          evaluatorName: evaluation.evaluatorName,
          publicScore: evaluation.publicScore,
          internalBias: toJson(evaluation.internalBias),
          dimensions: toJson(evaluation.dimensions),
          summary: evaluation.summary
        }))
      });
    }

    await db.reflection.create({
      data: {
        id: `reflection-${performance.id}`,
        performanceId: performance.id,
        summary: performance.reflection.summary,
        structured: toJson(performance.reflection)
      }
    });
  }

  if (snapshot.relationshipEvents.length > 0) {
    await db.relationshipDeltaEvent.createMany({
      data: snapshot.relationshipEvents.map((event) => ({
        id: event.id,
        performanceId: event.performanceId,
        agentId: event.agentId,
        targetAgentId: event.targetAgentId,
        tick: event.tick,
        respectDelta: event.respectDelta,
        rivalryDelta: event.rivalryDelta,
        cause: event.cause,
        summary: event.summary,
        createdAt: new Date(event.createdAt)
      }))
    });
  }
}

export async function replaceSnapshot(db: PrismaClient, snapshot: ClubSnapshot) {
  await db.$transaction(async (tx) => {
    await writeSnapshotData(tx, snapshot);
  });
}
