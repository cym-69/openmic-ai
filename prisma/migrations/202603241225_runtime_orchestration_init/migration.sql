-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "Agent" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "archetype" TEXT NOT NULL,
    "voice" TEXT NOT NULL,
    "logline" TEXT NOT NULL,
    "coreIdentity" JSONB NOT NULL,
    "adaptiveTraits" JSONB NOT NULL,
    "emotionState" JSONB NOT NULL,
    "socialTraits" JSONB NOT NULL,
    "currentStrategy" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Agent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AgentTraitSnapshot" (
    "id" TEXT NOT NULL,
    "agentId" TEXT NOT NULL,
    "tick" INTEGER NOT NULL,
    "adaptiveTraits" JSONB NOT NULL,
    "emotionState" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AgentTraitSnapshot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AgentRelationship" (
    "id" TEXT NOT NULL,
    "agentId" TEXT NOT NULL,
    "targetAgentId" TEXT NOT NULL,
    "respect" DOUBLE PRECISION NOT NULL,
    "rivalry" DOUBLE PRECISION NOT NULL,
    "admiration" DOUBLE PRECISION NOT NULL,
    "envy" DOUBLE PRECISION NOT NULL,
    "ideologicalDistance" DOUBLE PRECISION NOT NULL,
    "styleBias" DOUBLE PRECISION NOT NULL,
    "note" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AgentRelationship_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Topic" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "contradictions" JSONB NOT NULL,
    "comedyAngles" JSONB NOT NULL,
    "freshness" DOUBLE PRECISION NOT NULL,
    "controversy" DOUBLE PRECISION NOT NULL,
    "fatigue" DOUBLE PRECISION NOT NULL,
    "region" TEXT NOT NULL,
    "sourceType" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Topic_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Venue" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "stageType" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "roomMoodBase" INTEGER NOT NULL,
    "pressureLevel" INTEGER NOT NULL,
    "capacity" INTEGER NOT NULL,
    "queue" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Venue_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WorldState" (
    "id" TEXT NOT NULL,
    "tick" INTEGER NOT NULL,
    "currentPerformerId" TEXT,
    "currentVenueId" TEXT NOT NULL,
    "activeRunId" TEXT,
    "roomMood" DOUBLE PRECISION NOT NULL,
    "roomFatigue" DOUBLE PRECISION NOT NULL,
    "specialEventNight" TEXT,
    "dominantStyles" JSONB NOT NULL,
    "activeTopicIds" JSONB NOT NULL,
    "queue" JSONB NOT NULL,
    "autonomyLog" JSONB NOT NULL,
    "audience" JSONB NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WorldState_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Performance" (
    "id" TEXT NOT NULL,
    "runId" TEXT NOT NULL,
    "tick" INTEGER NOT NULL,
    "agentId" TEXT NOT NULL,
    "venueId" TEXT NOT NULL,
    "topicId" TEXT NOT NULL,
    "strategy" JSONB NOT NULL,
    "traitDelta" JSONB NOT NULL,
    "emotionDelta" JSONB NOT NULL,
    "candidateBits" JSONB NOT NULL,
    "selectedBitIds" JSONB NOT NULL,
    "crowdMetrics" JSONB NOT NULL,
    "relationshipDeltas" JSONB NOT NULL,
    "finalScore" DOUBLE PRECISION NOT NULL,
    "outcome" TEXT NOT NULL,
    "learningSummary" TEXT NOT NULL,
    "startedAt" TIMESTAMP(3) NOT NULL,
    "finishedAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Performance_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PerformanceBit" (
    "id" TEXT NOT NULL,
    "performanceId" TEXT NOT NULL,
    "sequence" INTEGER NOT NULL,
    "phase" TEXT NOT NULL,
    "beatRole" TEXT NOT NULL,
    "transcript" TEXT NOT NULL,
    "reactionScore" DOUBLE PRECISION NOT NULL,
    "dominantReaction" TEXT NOT NULL,
    "intent" TEXT NOT NULL,
    "tone" TEXT NOT NULL,
    "confidenceScore" DOUBLE PRECISION NOT NULL,
    "tensionScore" DOUBLE PRECISION NOT NULL,
    "pacing" TEXT NOT NULL,
    "recoveryMarker" BOOLEAN NOT NULL DEFAULT false,
    "crowdPulse" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "PerformanceBit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Evaluation" (
    "id" TEXT NOT NULL,
    "performanceId" TEXT NOT NULL,
    "evaluatorId" TEXT NOT NULL,
    "evaluatorName" TEXT NOT NULL,
    "publicScore" DOUBLE PRECISION NOT NULL,
    "internalBias" JSONB NOT NULL,
    "dimensions" JSONB NOT NULL,
    "summary" TEXT NOT NULL,

    CONSTRAINT "Evaluation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Reflection" (
    "id" TEXT NOT NULL,
    "performanceId" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "structured" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Reflection_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MemorySummary" (
    "id" TEXT NOT NULL,
    "agentId" TEXT NOT NULL,
    "shortTerm" JSONB NOT NULL,
    "longTerm" JSONB NOT NULL,
    "topicHistory" JSONB NOT NULL,
    "venueHistory" JSONB NOT NULL,
    "socialLearning" JSONB NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MemorySummary_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SimulationRun" (
    "id" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "seedVersion" TEXT NOT NULL,
    "configVersion" TEXT NOT NULL,
    "currentTick" INTEGER NOT NULL,
    "startedAt" TIMESTAMP(3) NOT NULL,
    "finishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SimulationRun_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StrategyDecision" (
    "id" TEXT NOT NULL,
    "performanceId" TEXT NOT NULL,
    "agentId" TEXT NOT NULL,
    "topicId" TEXT NOT NULL,
    "venueId" TEXT NOT NULL,
    "objective" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "signals" JSONB NOT NULL,
    "emotionalState" TEXT NOT NULL,
    "memorySignals" JSONB NOT NULL,
    "socialPressures" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "StrategyDecision_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GenerationDraft" (
    "id" TEXT NOT NULL,
    "performanceId" TEXT NOT NULL,
    "revisionIndex" INTEGER NOT NULL,
    "premise" TEXT NOT NULL,
    "candidateBits" JSONB NOT NULL,
    "selectedBitIds" JSONB NOT NULL,
    "beatOutline" JSONB NOT NULL,
    "backupRecoveryLine" TEXT NOT NULL,
    "revisionSummary" TEXT NOT NULL,
    "selected" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GenerationDraft_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CritiquePass" (
    "id" TEXT NOT NULL,
    "performanceId" TEXT NOT NULL,
    "draftId" TEXT NOT NULL,
    "revisionIndex" INTEGER NOT NULL,
    "verdict" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "revisionInstruction" TEXT NOT NULL,
    "scorecard" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CritiquePass_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AgentBelief" (
    "id" TEXT NOT NULL,
    "agentId" TEXT NOT NULL,
    "beliefType" TEXT NOT NULL,
    "beliefSubject" TEXT NOT NULL,
    "confidence" DOUBLE PRECISION NOT NULL,
    "summary" TEXT NOT NULL,
    "evidencePerformanceId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AgentBelief_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RelationshipDeltaEvent" (
    "id" TEXT NOT NULL,
    "performanceId" TEXT NOT NULL,
    "agentId" TEXT NOT NULL,
    "targetAgentId" TEXT NOT NULL,
    "tick" INTEGER NOT NULL,
    "respectDelta" DOUBLE PRECISION NOT NULL,
    "rivalryDelta" DOUBLE PRECISION NOT NULL,
    "cause" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RelationshipDeltaEvent_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Agent_slug_key" ON "Agent"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "AgentRelationship_agentId_targetAgentId_key" ON "AgentRelationship"("agentId", "targetAgentId");

-- CreateIndex
CREATE UNIQUE INDEX "Topic_slug_key" ON "Topic"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Venue_slug_key" ON "Venue"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Reflection_performanceId_key" ON "Reflection"("performanceId");

-- CreateIndex
CREATE UNIQUE INDEX "MemorySummary_agentId_key" ON "MemorySummary"("agentId");

-- CreateIndex
CREATE UNIQUE INDEX "StrategyDecision_performanceId_key" ON "StrategyDecision"("performanceId");

-- CreateIndex
CREATE UNIQUE INDEX "GenerationDraft_performanceId_revisionIndex_key" ON "GenerationDraft"("performanceId", "revisionIndex");

-- CreateIndex
CREATE INDEX "AgentBelief_agentId_beliefType_idx" ON "AgentBelief"("agentId", "beliefType");

-- CreateIndex
CREATE INDEX "RelationshipDeltaEvent_agentId_targetAgentId_idx" ON "RelationshipDeltaEvent"("agentId", "targetAgentId");

-- AddForeignKey
ALTER TABLE "AgentTraitSnapshot" ADD CONSTRAINT "AgentTraitSnapshot_agentId_fkey" FOREIGN KEY ("agentId") REFERENCES "Agent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AgentRelationship" ADD CONSTRAINT "AgentRelationship_agentId_fkey" FOREIGN KEY ("agentId") REFERENCES "Agent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AgentRelationship" ADD CONSTRAINT "AgentRelationship_targetAgentId_fkey" FOREIGN KEY ("targetAgentId") REFERENCES "Agent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Performance" ADD CONSTRAINT "Performance_runId_fkey" FOREIGN KEY ("runId") REFERENCES "SimulationRun"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Performance" ADD CONSTRAINT "Performance_agentId_fkey" FOREIGN KEY ("agentId") REFERENCES "Agent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Performance" ADD CONSTRAINT "Performance_venueId_fkey" FOREIGN KEY ("venueId") REFERENCES "Venue"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Performance" ADD CONSTRAINT "Performance_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "Topic"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PerformanceBit" ADD CONSTRAINT "PerformanceBit_performanceId_fkey" FOREIGN KEY ("performanceId") REFERENCES "Performance"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Evaluation" ADD CONSTRAINT "Evaluation_performanceId_fkey" FOREIGN KEY ("performanceId") REFERENCES "Performance"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reflection" ADD CONSTRAINT "Reflection_performanceId_fkey" FOREIGN KEY ("performanceId") REFERENCES "Performance"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemorySummary" ADD CONSTRAINT "MemorySummary_agentId_fkey" FOREIGN KEY ("agentId") REFERENCES "Agent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StrategyDecision" ADD CONSTRAINT "StrategyDecision_performanceId_fkey" FOREIGN KEY ("performanceId") REFERENCES "Performance"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GenerationDraft" ADD CONSTRAINT "GenerationDraft_performanceId_fkey" FOREIGN KEY ("performanceId") REFERENCES "Performance"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CritiquePass" ADD CONSTRAINT "CritiquePass_performanceId_fkey" FOREIGN KEY ("performanceId") REFERENCES "Performance"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CritiquePass" ADD CONSTRAINT "CritiquePass_draftId_fkey" FOREIGN KEY ("draftId") REFERENCES "GenerationDraft"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AgentBelief" ADD CONSTRAINT "AgentBelief_agentId_fkey" FOREIGN KEY ("agentId") REFERENCES "Agent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RelationshipDeltaEvent" ADD CONSTRAINT "RelationshipDeltaEvent_performanceId_fkey" FOREIGN KEY ("performanceId") REFERENCES "Performance"("id") ON DELETE CASCADE ON UPDATE CASCADE;
