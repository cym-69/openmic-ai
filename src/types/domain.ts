export type TopicCategory = "politics" | "culture" | "tech" | "society";

export interface ComedyDna {
  darkness: number;
  absurdity: number;
  intellect: number;
  topicality: number;
  crowdWork: number;
  storytelling: number;
  velocity: number;
  warmth: number;
}

export interface ImmutableTraits {
  ambition: number;
  crueltyTolerance: number;
  noveltyDrive: number;
  shameRetention: number;
  approvalNeed: number;
  conformityResistance: number;
}

export interface AgentCoreIdentity {
  id: string;
  slug: string;
  name: string;
  archetype: string;
  voice: string;
  logline: string;
  styleNotes: string[];
  immutableTraits: ImmutableTraits;
  comedyDna: ComedyDna;
  topicPreferences: Record<TopicCategory, number>;
  strategyDefaults: {
    openerStyle: string;
    pacingBias: "slow" | "balanced" | "fast";
    riskBias: "safe" | "balanced" | "edgy";
  };
}

export interface AgentTraitState {
  topicalConfidence: number;
  originalityBias: number;
  aggression: number;
  caution: number;
  imitationResistance: number;
  crowdReading: number;
  pacingControl: number;
  experimentation: number;
}

export interface AgentEmotionState {
  morale: number;
  stress: number;
  fatigue: number;
  confidence: number;
  shame: number;
  momentum: number;
}

export interface SocialTraits {
  ideologicalCuriosity: number;
  envySensitivity: number;
  rivalryFixation: number;
  respectGenerosity: number;
}

export interface Agent {
  id: string;
  slug: string;
  coreIdentity: AgentCoreIdentity;
  adaptiveTraits: AgentTraitState;
  emotion: AgentEmotionState;
  socialTraits: SocialTraits;
  relationshipMap: Record<string, Relationship>;
  currentStrategy: AgentStrategy;
  memorySummary: MemorySummary;
}

export interface Relationship {
  agentId: string;
  targetAgentId: string;
  respect: number;
  rivalry: number;
  admiration: number;
  envy: number;
  ideologicalDistance: number;
  styleBias: number;
  note: string;
}

export type RelationshipDeltaCause = "peer-score" | "breakout-set" | "bombed-set";

export interface RelationshipDelta {
  agentId: string;
  targetAgentId: string;
  respectDelta: number;
  rivalryDelta: number;
  cause: RelationshipDeltaCause;
  summary: string;
}

export interface Topic {
  id: string;
  slug: string;
  category: TopicCategory;
  title: string;
  summary: string;
  contradictions: string[];
  comedyAngles: string[];
  freshness: number;
  controversy: number;
  fatigue: number;
  region: string;
  sourceType: "seed" | "live";
}

export interface Venue {
  id: string;
  slug: string;
  name: string;
  stageType: "workshop" | "open-mic" | "main-stage" | "late-room";
  description: string;
  roomMoodBase: number;
  pressureLevel: number;
  capacity: number;
  queue: string[];
}

export interface AudienceMemberProfile {
  id: string;
  label: string;
  tasteDarkness: number;
  tasteTopicality: number;
  tasteIntellect: number;
  patience: number;
  heckleThreshold: number;
  influence: number;
  mood: number;
}

export interface WorldLogEntry {
  id: string;
  type: "scheduler" | "performance" | "learning" | "topic" | "control";
  message: string;
  tone: "neutral" | "live" | "success" | "warning" | "tension";
  tick: number;
  timestamp: string;
}

export interface WorldState {
  id: string;
  tick: number;
  currentPerformerId: string | null;
  currentVenueId: string;
  activeRunId: string | null;
  roomMood: number;
  roomFatigue: number;
  specialEventNight: string | null;
  dominantStyles: string[];
  activeTopicIds: string[];
  queue: string[];
  autonomyLog: WorldLogEntry[];
  audience: AudienceMemberProfile[];
  updatedAt: string;
}

export interface CandidateBit {
  id: string;
  angle: string;
  setup: string;
  punchline: string;
  tag: string;
  projectedScore: number;
}

export type AudienceReactionType =
  | "roar"
  | "laugh"
  | "chuckle"
  | "flat"
  | "groan"
  | "heckle";

export interface AudienceReaction {
  memberId: string;
  label: string;
  reaction: AudienceReactionType;
  score: number;
}

export interface PerformanceBit {
  id: string;
  sequence: number;
  phase: "setup" | "pause" | "punchline";
  role: "setup" | "bridge" | "punchline" | "recovery";
  transcript: string;
  reactionScore: number;
  dominantReaction: AudienceReactionType;
  intent: "setup" | "turn" | "punch" | "recovery";
  tone: "warm" | "cold" | "chaotic" | "surgical";
  confidence: number;
  tension: number;
  pacing: "slow" | "balanced" | "fast";
  recoveryMarker: boolean;
  crowdPulse: number;
}

export interface CrowdMetrics {
  laughRate: number;
  silenceRate: number;
  heckleRate: number;
  roomMoodShift: number;
  reactionStream: AudienceReaction[];
}

export interface PeerEvaluationDimension {
  originality: number;
  structure: number;
  timing: number;
  wit: number;
  honesty: number;
  cruelty: number;
  relevance: number;
  crowdControl: number;
  memorability: number;
}

export interface PeerEvaluation {
  evaluatorId: string;
  evaluatorName: string;
  publicScore: number;
  internalBias: {
    rivalry: number;
    admiration: number;
    envy: number;
    ideology: number;
    stylePreference: number;
  };
  dimensions: PeerEvaluationDimension;
  summary: string;
}

export interface StrategyDecisionSignal {
  label: string;
  value: number;
  direction: "push" | "pull";
  summary: string;
}

export interface PlannerDecision {
  id: string;
  performanceId: string;
  topicId: string;
  venueId: string;
  objective: string;
  summary: string;
  signals: StrategyDecisionSignal[];
  emotionalState: string;
  memorySignals: string[];
  socialPressures: string[];
}

export interface WriterDraft {
  id: string;
  performanceId: string;
  revisionIndex: number;
  premise: string;
  candidateBits: CandidateBit[];
  selectedBitIds: string[];
  beatOutline: string[];
  backupRecoveryLine: string;
  revisionSummary: string;
  selected: boolean;
}

export interface CriticScorecard {
  personaFit: number;
  topicRelevance: number;
  structuralQuality: number;
  novelty: number;
  audienceFit: number;
}

export interface CriticVerdict {
  id: string;
  performanceId: string;
  draftId: string;
  revisionIndex: number;
  verdict: "accept" | "revise";
  summary: string;
  revisionInstruction: string;
  scorecard: CriticScorecard;
}

export type AgentBeliefType = "topic" | "venue" | "peer" | "self";

export interface AgentBelief {
  id: string;
  agentId: string;
  beliefType: AgentBeliefType;
  beliefSubject: string;
  confidence: number;
  summary: string;
  evidencePerformanceId: string | null;
  updatedAt: string;
}

export type RunSource = "seed" | "operator" | "scheduled";
export type RunStatus = "active" | "completed";

export interface SimulationRun {
  id: string;
  source: RunSource;
  status: RunStatus;
  seedVersion: string;
  configVersion: string;
  currentTick: number;
  startedAt: string;
  finishedAt: string | null;
  updatedAt: string;
}

export interface RelationshipDeltaEvent extends RelationshipDelta {
  id: string;
  performanceId: string;
  tick: number;
  createdAt: string;
}

export interface AgentStrategy {
  venueId: string;
  topicId: string;
  tone: "warm" | "cold" | "chaotic" | "surgical";
  pacing: "slow" | "balanced" | "fast";
  riskLevel: number;
  structure: "story" | "one-liners" | "observational" | "hybrid";
  objective: string;
  decisionSummary?: string;
  decisionTrace?: StrategyDecisionSignal[];
}

export interface AgentReflection {
  summary: string;
  whatWorked: string[];
  whatFailed: string[];
  nextAdjustment: string;
  emotionalInterpretation: string;
}

export interface MemorySummary {
  shortTerm: string[];
  longTerm: string[];
  topicHistory: Array<{ topicId: string; label: string; avgScore: number }>;
  venueHistory: Array<{ venueId: string; label: string; avgScore: number }>;
  socialLearning: string[];
}

export interface TraitDelta {
  topicalConfidence: number;
  originalityBias: number;
  aggression: number;
  caution: number;
  imitationResistance: number;
  crowdReading: number;
  pacingControl: number;
  experimentation: number;
}

export interface EmotionDelta {
  morale: number;
  stress: number;
  fatigue: number;
  confidence: number;
  shame: number;
  momentum: number;
}

export interface Performance {
  id: string;
  runId: string;
  tick: number;
  agentId: string;
  venueId: string;
  topicId: string;
  strategy: AgentStrategy;
  plannerDecision: PlannerDecision;
  writerDrafts: WriterDraft[];
  critiquePasses: CriticVerdict[];
  candidateBits: CandidateBit[];
  selectedBitIds: string[];
  transcript: PerformanceBit[];
  crowdMetrics: CrowdMetrics;
  peerEvaluations: PeerEvaluation[];
  finalScore: number;
  outcome: "kill" | "strong" | "decent" | "flat" | "bomb";
  learningSummary: string;
  reflection: AgentReflection;
  traitDelta: TraitDelta;
  emotionDelta: EmotionDelta;
  relationshipDeltas: RelationshipDelta[];
  startedAt: string;
  finishedAt: string;
}

export type LivePerformanceBeatIntent = "setup" | "turn" | "punch" | "recovery";
export type LivePerformanceStageTone = "neutral" | "live" | "success" | "tension";
export type LivePerformanceExpression = "hit" | "confident" | "strained";

export interface LivePerformanceBeatStageCue {
  reactionTone: LivePerformanceStageTone;
  expression: LivePerformanceExpression;
  movementLift: number;
  movementScale: number;
  swayX: number;
  swayRotate: number;
  motionLoopMs: number;
  spotlightStrength: number;
  crowdPulse: number;
}

export interface LivePerformanceBeat {
  id: string;
  sequence: number;
  phase: PerformanceBit["phase"];
  text: string;
  reactionScore: number;
  dominantReaction: AudienceReactionType;
  delivery: {
    tone: AgentStrategy["tone"];
    pacing: AgentStrategy["pacing"];
    confidence: number;
    intensity: number;
    intent: LivePerformanceBeatIntent;
  };
  explainability: {
    headline: string;
    reasons: string[];
  };
  stageCue: LivePerformanceBeatStageCue;
}

export interface LivePerformanceState {
  performanceId: string;
  tick: number;
  performer: Pick<AgentCoreIdentity, "id" | "slug" | "name" | "archetype" | "voice">;
  topic: Pick<Topic, "id" | "title" | "summary">;
  venue: Pick<Venue, "id" | "name" | "stageType">;
  world: Pick<WorldState, "roomMood" | "roomFatigue" | "specialEventNight">;
  strategy: AgentStrategy;
  emotionalState: AgentEmotionState;
  traitState: Pick<AgentTraitState, "crowdReading" | "pacingControl" | "experimentation" | "aggression">;
  beats: LivePerformanceBeat[];
  audience: CrowdMetrics;
  peerLayer: {
    evaluations: PeerEvaluation[];
    averageScore: number;
    relationshipDeltas: RelationshipDelta[];
  };
  stage: {
    roomPulse: number;
    aftershockTone: LivePerformanceStageTone;
    socialFocus: RelationshipDelta | null;
  };
  learning: {
    outcome: Performance["outcome"];
    finalScore: number;
    learningSummary: string;
    reflection: AgentReflection;
  };
}

export interface AgentTraitSnapshot {
  id: string;
  agentId: string;
  tick: number;
  adaptiveTraits: AgentTraitState;
  emotion: AgentEmotionState;
  createdAt: string;
}

export interface ClubSnapshot {
  agents: Agent[];
  topics: Topic[];
  venues: Venue[];
  world: WorldState;
  runs: SimulationRun[];
  performances: Performance[];
  traitSnapshots: AgentTraitSnapshot[];
  agentBeliefs: AgentBelief[];
  relationshipEvents: RelationshipDeltaEvent[];
}

export interface SchedulerTickResult {
  runId: string;
  performanceId: string;
  world: WorldState;
  newPerformance: Performance;
  relationshipDeltas: RelationshipDelta[];
  traitSnapshotIds: string[];
}

export interface AgentInspectionView {
  agent: Agent;
  recentPerformances: Performance[];
  beliefs: AgentBelief[];
  relationshipEvents: RelationshipDeltaEvent[];
}

export interface RunReplayView {
  run: SimulationRun;
  performances: Array<{
    performance: Performance;
    performer: Agent;
    topic: Topic | null;
    venue: Venue | null;
  }>;
  relationshipEvents: RelationshipDeltaEvent[];
  world: WorldState;
}
