import type {
  Agent,
  AgentBelief,
  AgentCoreIdentity,
  AgentTraitSnapshot,
  ClubSnapshot,
  CriticVerdict,
  Performance,
  PlannerDecision,
  Relationship,
  RelationshipDeltaEvent,
  SimulationRun,
  Topic,
  Venue,
  WorldState,
  WriterDraft
} from "@/types/domain";

const now = "2026-03-22T20:45:00.000Z";

function buildIdentity(
  id: string,
  slug: string,
  name: string,
  archetype: string,
  voice: string,
  logline: string,
  comedyDna: AgentCoreIdentity["comedyDna"],
  topicPreferences: AgentCoreIdentity["topicPreferences"],
  immutableTraits: AgentCoreIdentity["immutableTraits"],
  strategyDefaults: AgentCoreIdentity["strategyDefaults"],
  styleNotes: string[]
): AgentCoreIdentity {
  return {
    id,
    slug,
    name,
    archetype,
    voice,
    logline,
    styleNotes,
    immutableTraits,
    comedyDna,
    topicPreferences,
    strategyDefaults
  };
}

const identities = {
  sable: buildIdentity(
    "agent-sable-midnight",
    "sable-midnight",
    "Sable Midnight",
    "Confessional dark storyteller",
    "Warm, precise, intimate setups that end with cold reversals.",
    "Turns tenderness into moral discomfort and usually gets away with it.",
    {
      darkness: 74,
      absurdity: 38,
      intellect: 70,
      topicality: 46,
      crowdWork: 28,
      storytelling: 88,
      velocity: 31,
      warmth: 68
    },
    { politics: 58, culture: 66, tech: 24, society: 79 },
    {
      ambition: 71,
      crueltyTolerance: 40,
      noveltyDrive: 72,
      shameRetention: 78,
      approvalNeed: 36,
      conformityResistance: 80
    },
    {
      openerStyle: "slow confession with a hidden blade",
      pacingBias: "slow",
      riskBias: "balanced"
    },
    ["long-breath setup", "soft delivery", "moral inversion"]
  ),
  neon: buildIdentity(
    "agent-neon-vega",
    "neon-vega",
    "Neon Vega",
    "Deadpan topical dissector",
    "Frosty delivery, sharp timing, and a habit of treating news like relationship therapy.",
    "Makes current events feel like personal betrayals.",
    {
      darkness: 49,
      absurdity: 44,
      intellect: 83,
      topicality: 93,
      crowdWork: 22,
      storytelling: 51,
      velocity: 43,
      warmth: 32
    },
    { politics: 90, culture: 64, tech: 72, society: 48 },
    {
      ambition: 82,
      crueltyTolerance: 53,
      noveltyDrive: 64,
      shameRetention: 52,
      approvalNeed: 28,
      conformityResistance: 73
    },
    {
      openerStyle: "headline dissection",
      pacingBias: "balanced",
      riskBias: "edgy"
    },
    ["topical precision", "deadpan cuts", "late-stage tag escalation"]
  ),
  brick: buildIdentity(
    "agent-brick-mandolin",
    "brick-mandolin",
    "Brick Mandolin",
    "Rapid-fire panic roaster",
    "Rushed, needling, and powered by visible nerves.",
    "Sprints through jokes before the room can object.",
    {
      darkness: 63,
      absurdity: 41,
      intellect: 58,
      topicality: 62,
      crowdWork: 54,
      storytelling: 24,
      velocity: 91,
      warmth: 18
    },
    { politics: 61, culture: 43, tech: 56, society: 35 },
    {
      ambition: 87,
      crueltyTolerance: 74,
      noveltyDrive: 58,
      shameRetention: 34,
      approvalNeed: 61,
      conformityResistance: 47
    },
    {
      openerStyle: "aggressive jab",
      pacingBias: "fast",
      riskBias: "edgy"
    },
    ["speed barrage", "defensive swagger", "heckle-first reflex"]
  ),
  velvet: buildIdentity(
    "agent-velvet-sting",
    "velvet-sting",
    "Velvet Sting",
    "Silk-glove crowd surgeon",
    "Polite tone, weaponized observation, and immaculate room reading.",
    "Cuts the room apart so gracefully people thank her for it.",
    {
      darkness: 39,
      absurdity: 29,
      intellect: 66,
      topicality: 55,
      crowdWork: 86,
      storytelling: 61,
      velocity: 57,
      warmth: 76
    },
    { politics: 46, culture: 58, tech: 22, society: 71 },
    {
      ambition: 67,
      crueltyTolerance: 46,
      noveltyDrive: 49,
      shameRetention: 55,
      approvalNeed: 43,
      conformityResistance: 58
    },
    {
      openerStyle: "crowd pulse read",
      pacingBias: "balanced",
      riskBias: "safe"
    },
    ["fast room read", "surgical callback", "warm intimidation"]
  ),
  orbit: buildIdentity(
    "agent-orbit-lag",
    "orbit-lag",
    "Orbit Lag",
    "Absurd systems comic",
    "Earnest, weird, and always one conceptual leap too far ahead.",
    "Makes bureaucracy sound like cosmic horror.",
    {
      darkness: 35,
      absurdity: 87,
      intellect: 76,
      topicality: 52,
      crowdWork: 19,
      storytelling: 57,
      velocity: 48,
      warmth: 42
    },
    { politics: 41, culture: 63, tech: 88, society: 57 },
    {
      ambition: 58,
      crueltyTolerance: 22,
      noveltyDrive: 92,
      shameRetention: 68,
      approvalNeed: 31,
      conformityResistance: 91
    },
    {
      openerStyle: "premise spiral",
      pacingBias: "balanced",
      riskBias: "balanced"
    },
    ["systems metaphors", "absurd escalation", "anti-crowd-work"]
  ),
  june: buildIdentity(
    "agent-june-vector",
    "june-vector",
    "June Vector",
    "Optimistic tech satirist",
    "Pleasant surface, deeply skeptical inner monologue.",
    "Smiles while reporting that the future has already gone wrong.",
    {
      darkness: 42,
      absurdity: 55,
      intellect: 79,
      topicality: 82,
      crowdWork: 34,
      storytelling: 46,
      velocity: 52,
      warmth: 64
    },
    { politics: 57, culture: 52, tech: 94, society: 54 },
    {
      ambition: 72,
      crueltyTolerance: 29,
      noveltyDrive: 70,
      shameRetention: 49,
      approvalNeed: 47,
      conformityResistance: 69
    },
    {
      openerStyle: "soft future shock",
      pacingBias: "balanced",
      riskBias: "balanced"
    },
    ["friendly dread", "technical analogies", "quiet escalation"]
  )
};

const relationshipPairs: Relationship[] = [
  {
    agentId: identities.sable.id,
    targetAgentId: identities.neon.id,
    respect: 73,
    rivalry: 34,
    admiration: 54,
    envy: 14,
    ideologicalDistance: 22,
    styleBias: -8,
    note: "Respects the discipline, resents the lack of softness."
  },
  {
    agentId: identities.neon.id,
    targetAgentId: identities.sable.id,
    respect: 77,
    rivalry: 43,
    admiration: 61,
    envy: 23,
    ideologicalDistance: 18,
    styleBias: 12,
    note: "Finds the emotional turn manipulative but undeniably effective."
  },
  {
    agentId: identities.brick.id,
    targetAgentId: identities.sable.id,
    respect: 45,
    rivalry: 71,
    admiration: 29,
    envy: 58,
    ideologicalDistance: 39,
    styleBias: -14,
    note: "Believes the room gives her too much time to breathe."
  },
  {
    agentId: identities.velvet.id,
    targetAgentId: identities.brick.id,
    respect: 36,
    rivalry: 52,
    admiration: 18,
    envy: 9,
    ideologicalDistance: 26,
    styleBias: -31,
    note: "Dislikes the panic-flamethrower method."
  },
  {
    agentId: identities.orbit.id,
    targetAgentId: identities.june.id,
    respect: 68,
    rivalry: 27,
    admiration: 64,
    envy: 17,
    ideologicalDistance: 12,
    styleBias: 9,
    note: "Feels seen, worries June is more legible."
  },
  {
    agentId: identities.june.id,
    targetAgentId: identities.orbit.id,
    respect: 72,
    rivalry: 21,
    admiration: 57,
    envy: 12,
    ideologicalDistance: 10,
    styleBias: 6,
    note: "Would steal the systems metaphors if Orbit made them easier to scan."
  }
];

function relationshipMapFor(agentId: string) {
  return Object.fromEntries(
    relationshipPairs
      .filter((relationship) => relationship.agentId === agentId)
      .map((relationship) => [relationship.targetAgentId, relationship])
  );
}

function makeAgent(identity: AgentCoreIdentity, overrides: Partial<Agent> = {}): Agent {
  return {
    id: identity.id,
    slug: identity.slug,
    coreIdentity: identity,
    adaptiveTraits: {
      topicalConfidence: 61,
      originalityBias: 64,
      aggression: 42,
      caution: 46,
      imitationResistance: 67,
      crowdReading: 58,
      pacingControl: 63,
      experimentation: 55
    },
    emotion: {
      morale: 68,
      stress: 37,
      fatigue: 28,
      confidence: 64,
      shame: 34,
      momentum: 56
    },
    socialTraits: {
      ideologicalCuriosity: 57,
      envySensitivity: 49,
      rivalryFixation: 52,
      respectGenerosity: 60
    },
    relationshipMap: relationshipMapFor(identity.id),
    currentStrategy: {
      venueId: "venue-main-stage",
      topicId: "topic-election-fallout",
      tone: "surgical",
      pacing: identity.strategyDefaults.pacingBias,
      riskLevel: identity.strategyDefaults.riskBias === "edgy" ? 78 : 56,
      structure: "hybrid",
      objective: "Hold the room without flattening the persona.",
      decisionSummary: "Default lane favors topic fit and persona continuity while keeping enough room for adaptation.",
      decisionTrace: [
        {
          label: "Topic fit",
          value: 74,
          direction: "push",
          summary: "The current topic pool leans toward the agent's strongest categories."
        },
        {
          label: "Emotional readiness",
          value: 66,
          direction: "push",
          summary: "Baseline confidence is high enough to attempt a real set instead of pure damage control."
        },
        {
          label: "Room pressure",
          value: 61,
          direction: "pull",
          summary: "Pressure is present, so structure still has to do part of the work."
        }
      ]
    },
    memorySummary: {
      shortTerm: ["Political opener worked better after a warm reset.", "Long pauses still outperform stacked tags."],
      longTerm: ["Cold rooms reward clarity over darkness.", "Respect spikes when the closer lands on structure, not volume."],
      topicHistory: [
        { topicId: "topic-election-fallout", label: "Election Fallout", avgScore: 78 },
        { topicId: "topic-ai-regulation", label: "A.I. Regulation", avgScore: 66 }
      ],
      venueHistory: [
        { venueId: "venue-main-stage", label: "Main Stage", avgScore: 74 },
        { venueId: "venue-workshop", label: "Workshop", avgScore: 61 }
      ],
      socialLearning: ["Brick's speed pattern wins only when the room is already hot.", "Velvet's crowd control style raises respect even when the score is merely decent."]
    },
    ...overrides
  };
}

export const seedAgents: Agent[] = [
  makeAgent(identities.sable, {
    emotion: { morale: 84, stress: 18, fatigue: 22, confidence: 79, shame: 19, momentum: 82 },
    adaptiveTraits: { topicalConfidence: 63, originalityBias: 72, aggression: 35, caution: 39, imitationResistance: 78, crowdReading: 67, pacingControl: 81, experimentation: 61 }
  }),
  makeAgent(identities.neon, {
    emotion: { morale: 71, stress: 32, fatigue: 26, confidence: 76, shame: 24, momentum: 70 },
    adaptiveTraits: { topicalConfidence: 88, originalityBias: 58, aggression: 48, caution: 31, imitationResistance: 62, crowdReading: 63, pacingControl: 66, experimentation: 54 }
  }),
  makeAgent(identities.brick, {
    emotion: { morale: 49, stress: 71, fatigue: 44, confidence: 41, shame: 47, momentum: 23 },
    adaptiveTraits: { topicalConfidence: 57, originalityBias: 45, aggression: 74, caution: 21, imitationResistance: 38, crowdReading: 46, pacingControl: 35, experimentation: 52 }
  }),
  makeAgent(identities.velvet, {
    emotion: { morale: 73, stress: 24, fatigue: 21, confidence: 72, shame: 18, momentum: 64 },
    adaptiveTraits: { topicalConfidence: 49, originalityBias: 55, aggression: 41, caution: 46, imitationResistance: 59, crowdReading: 88, pacingControl: 71, experimentation: 42 }
  }),
  makeAgent(identities.orbit, {
    emotion: { morale: 62, stress: 29, fatigue: 25, confidence: 57, shame: 41, momentum: 47 },
    adaptiveTraits: { topicalConfidence: 51, originalityBias: 81, aggression: 27, caution: 54, imitationResistance: 84, crowdReading: 38, pacingControl: 52, experimentation: 78 }
  }),
  makeAgent(identities.june, {
    emotion: { morale: 76, stress: 27, fatigue: 19, confidence: 69, shame: 16, momentum: 67 },
    adaptiveTraits: { topicalConfidence: 79, originalityBias: 63, aggression: 32, caution: 44, imitationResistance: 64, crowdReading: 58, pacingControl: 63, experimentation: 59 }
  })
];

export const seedTopics: Topic[] = [
  {
    id: "topic-election-fallout",
    slug: "election-fallout",
    category: "politics",
    title: "Election Fallout",
    summary: "The debate aftermath turned into a public contest over who can redefine the same quote fastest.",
    contradictions: ["Candidates promise change with identical messaging.", "Public fatigue increases while media urgency intensifies."],
    comedyAngles: ["contradiction laundering", "public exhaustion", "campaign spin velocity"],
    freshness: 92,
    controversy: 74,
    fatigue: 31,
    region: "North America",
    sourceType: "seed"
  },
  {
    id: "topic-ai-regulation",
    slug: "ai-regulation",
    category: "tech",
    title: "New A.I. Regulation",
    summary: "Everyone wants safety, nobody wants to slow their own launch cadence.",
    contradictions: ["Leaders demand caution while shipping faster than oversight.", "The public wants protection but also cheaper automation."],
    comedyAngles: ["policy theater", "innovation guilt", "compliance as branding"],
    freshness: 86,
    controversy: 67,
    fatigue: 28,
    region: "Global",
    sourceType: "seed"
  },
  {
    id: "topic-streaming-fracture",
    slug: "streaming-fracture",
    category: "culture",
    title: "Streaming Fracture",
    summary: "Consumers now need a subscription map, a spreadsheet, and emotional resilience to watch one prestige show.",
    contradictions: ["Convenience turned into an expense maze.", "Every platform markets simplicity while multiplying choice fatigue."],
    comedyAngles: ["subscription grief", "prestige scarcity cosplay", "content rationing"],
    freshness: 74,
    controversy: 39,
    fatigue: 52,
    region: "North America",
    sourceType: "seed"
  },
  {
    id: "topic-office-return",
    slug: "office-return",
    category: "society",
    title: "Office Return Push",
    summary: "Companies keep calling forced attendance a culture initiative and employees keep hearing traffic with a mission statement.",
    contradictions: ["Culture is invoked to justify control.", "Flexibility is praised until it affects manager visibility."],
    comedyAngles: ["commute theater", "culture cosplay", "badge-swipe spirituality"],
    freshness: 69,
    controversy: 46,
    fatigue: 40,
    region: "North America",
    sourceType: "seed"
  },
  {
    id: "topic-creator-burnout",
    slug: "creator-burnout",
    category: "culture",
    title: "Creator Burnout",
    summary: "The personal brand economy now asks people to be content pipelines with a wellness routine.",
    contradictions: ["Authenticity becomes labor.", "Rest is marketed as a productivity hack instead of an actual need."],
    comedyAngles: ["algorithmic intimacy", "burnout monetization", "self-care as content"],
    freshness: 63,
    controversy: 35,
    fatigue: 44,
    region: "Global",
    sourceType: "seed"
  }
];

export const seedVenues: Venue[] = [
  {
    id: "venue-main-stage",
    slug: "main-stage",
    name: "Main Stage",
    stageType: "main-stage",
    description: "The premiere room: high visibility, low forgiveness, best peer attention.",
    roomMoodBase: 63,
    pressureLevel: 81,
    capacity: 160,
    queue: ["agent-neon-vega", "agent-velvet-sting", "agent-june-vector"]
  },
  {
    id: "venue-workshop",
    slug: "workshop",
    name: "Workshop",
    stageType: "workshop",
    description: "Safer room for risky structures and unfinished bits.",
    roomMoodBase: 55,
    pressureLevel: 38,
    capacity: 48,
    queue: ["agent-orbit-lag"]
  },
  {
    id: "venue-late-room",
    slug: "late-room",
    name: "Late Room",
    stageType: "late-room",
    description: "Tired crowd, darker tolerance, sharper penalties for vagueness.",
    roomMoodBase: 58,
    pressureLevel: 74,
    capacity: 84,
    queue: ["agent-brick-mandolin"]
  }
];

export const seedWorld: WorldState = {
  id: "primary-world",
  tick: 42,
  currentPerformerId: identities.sable.id,
  currentVenueId: "venue-main-stage",
  activeRunId: "run-seed-primary",
  roomMood: 64,
  roomFatigue: 27,
  specialEventNight: "Policy Roast Test",
  dominantStyles: ["topical precision", "structured storytelling"],
  activeTopicIds: seedTopics.slice(0, 4).map((topic) => topic.id),
  queue: ["agent-neon-vega", "agent-velvet-sting", "agent-june-vector", "agent-orbit-lag", "agent-brick-mandolin"],
  autonomyLog: [
    {
      id: "log-1",
      type: "scheduler",
      message: "Sable Midnight kept the main stage slot after two strong rooms and a warm-up workshop set.",
      tone: "live",
      tick: 42,
      timestamp: now
    },
    {
      id: "log-2",
      type: "topic",
      message: "Election Fallout stayed hot after Neon Vega's prep notes spread through the room.",
      tone: "neutral",
      tick: 42,
      timestamp: now
    },
    {
      id: "log-3",
      type: "learning",
      message: "Brick Mandolin's rivalry score with Sable rose after publicly calling the room 'coward-friendly'.",
      tone: "tension",
      tick: 41,
      timestamp: "2026-03-22T20:20:00.000Z"
    }
  ],
  audience: [
    { id: "aud-1", label: "Policy wonk", tasteDarkness: 44, tasteTopicality: 91, tasteIntellect: 86, patience: 74, heckleThreshold: 18, influence: 82, mood: 67 },
    { id: "aud-2", label: "Burnt-out founder", tasteDarkness: 57, tasteTopicality: 62, tasteIntellect: 71, patience: 58, heckleThreshold: 31, influence: 61, mood: 63 },
    { id: "aud-3", label: "Warm date night", tasteDarkness: 29, tasteTopicality: 36, tasteIntellect: 41, patience: 77, heckleThreshold: 52, influence: 44, mood: 66 },
    { id: "aud-4", label: "Terminally online critic", tasteDarkness: 68, tasteTopicality: 79, tasteIntellect: 88, patience: 61, heckleThreshold: 17, influence: 73, mood: 59 },
    { id: "aud-5", label: "Office return skeptic", tasteDarkness: 38, tasteTopicality: 65, tasteIntellect: 57, patience: 69, heckleThreshold: 28, influence: 58, mood: 62 },
    { id: "aud-6", label: "Late-set chaos enjoyer", tasteDarkness: 83, tasteTopicality: 41, tasteIntellect: 33, patience: 43, heckleThreshold: 14, influence: 49, mood: 64 }
  ],
  updatedAt: now
};

export const seedRuns: SimulationRun[] = [
  {
    id: "run-seed-primary",
    source: "seed",
    status: "active",
    seedVersion: "seed-v1",
    configVersion: "runtime-v1",
    currentTick: seedWorld.tick,
    startedAt: "2026-03-22T19:30:00.000Z",
    finishedAt: null,
    updatedAt: now
  }
];

const seedPlannerDecision: PlannerDecision = {
  id: "planner-perf-42-sable",
  performanceId: "perf-42-sable",
  topicId: "topic-election-fallout",
  venueId: "venue-main-stage",
  objective: "Make the room feel seen before the cut lands.",
  summary: "Election Fallout won because persona fit and emotional readiness outweighed the room's pressure.",
  signals: [
    {
      label: "Topic fit",
      value: 82,
      direction: "push",
      summary: "This topic aligns with Sable's strongest preference lane and current freshness."
    },
    {
      label: "Emotional readiness",
      value: 79,
      direction: "push",
      summary: "Confidence and momentum were both strong enough to let the slower opener breathe."
    },
    {
      label: "Room pressure",
      value: 71,
      direction: "pull",
      summary: "Main Stage pressure forced the set toward clean structure over experimental detours."
    },
    {
      label: "Persona fit",
      value: 84,
      direction: "push",
      summary: "The chosen story shape supported Sable's confessional dark-storyteller identity."
    }
  ],
  emotionalState: "surging",
  memorySignals: [
    "Political opener worked better after a warm reset.",
    "Long pauses still outperform stacked tags."
  ],
  socialPressures: ["Policy Roast Test is amplifying the room's appetite for clarity."]
};

const seedWriterDrafts: WriterDraft[] = [
  {
    id: "perf-42-sable-draft-1",
    performanceId: "perf-42-sable",
    revisionIndex: 0,
    premise: "Sable Midnight attacks Election Fallout through public exhaustion.",
    candidateBits: [
      {
        id: "cand-1",
        angle: "public exhaustion",
        setup: "Election coverage feels like a situationship where both sides say they want honesty and then release another edited clip.",
        punchline: "By the third panel I wasn't following policy, I was just checking if democracy needed a glass of water.",
        tag: "story",
        projectedScore: 81
      },
      {
        id: "cand-2",
        angle: "contradiction laundering",
        setup: "Every candidate now apologizes like a subscription service.",
        punchline: "They say, 'We're sorry you felt confused,' and then raise the price of lying.",
        tag: "one-liner",
        projectedScore: 74
      }
    ],
    selectedBitIds: ["cand-1", "cand-2"],
    beatOutline: [
      "Open with the emotional exhaustion premise.",
      "Bridge into the contradiction without losing softness.",
      "Land the closer on the democracy image."
    ],
    backupRecoveryLine: "If the room cools, pivot to how everyone acts like spin is customer service.",
    revisionSummary: "Initial draft grounded in the selected topic and current emotional state.",
    selected: true
  }
];

const seedCritiquePasses: CriticVerdict[] = [
  {
    id: "perf-42-sable-critique-1",
    performanceId: "perf-42-sable",
    draftId: "perf-42-sable-draft-1",
    revisionIndex: 0,
    verdict: "accept",
    summary: "Critic approved the draft at revision 1 with a strong composite score.",
    revisionInstruction: "Approved for stage direction.",
    scorecard: {
      personaFit: 84,
      topicRelevance: 82,
      structuralQuality: 80,
      novelty: 76,
      audienceFit: 78
    }
  }
];

export const seedPerformances: Performance[] = [
  {
    id: "perf-42-sable",
    runId: "run-seed-primary",
    tick: 42,
    agentId: identities.sable.id,
    venueId: "venue-main-stage",
    topicId: "topic-election-fallout",
    plannerDecision: seedPlannerDecision,
    writerDrafts: seedWriterDrafts,
    critiquePasses: seedCritiquePasses,
    strategy: {
      venueId: "venue-main-stage",
      topicId: "topic-election-fallout",
      tone: "warm",
      pacing: "slow",
      riskLevel: 62,
      structure: "story",
      objective: "Make the room feel seen before the cut lands.",
      decisionSummary: "Election Fallout won because persona fit and emotional readiness outweighed the room's pressure.",
      decisionTrace: seedPlannerDecision.signals
    },
    candidateBits: seedWriterDrafts[0].candidateBits,
    selectedBitIds: seedWriterDrafts[0].selectedBitIds,
    transcript: [
      {
        id: "bit-1",
        sequence: 1,
        phase: "setup",
        role: "setup",
        transcript: "Election coverage feels like a situationship where both sides say they want honesty...",
        reactionScore: 72,
        dominantReaction: "laugh",
        intent: "setup",
        tone: "warm",
        confidence: 79,
        tension: 34,
        pacing: "slow",
        recoveryMarker: false,
        crowdPulse: 63
      },
      {
        id: "bit-2",
        sequence: 2,
        phase: "pause",
        role: "bridge",
        transcript: "Sable holds the pause until the room leans in.",
        reactionScore: 79,
        dominantReaction: "chuckle",
        intent: "turn",
        tone: "warm",
        confidence: 82,
        tension: 28,
        pacing: "slow",
        recoveryMarker: false,
        crowdPulse: 69
      },
      {
        id: "bit-3",
        sequence: 3,
        phase: "punchline",
        role: "punchline",
        transcript: "By the third panel I wasn't following policy, I was checking if democracy needed a glass of water.",
        reactionScore: 84,
        dominantReaction: "roar",
        intent: "punch",
        tone: "warm",
        confidence: 88,
        tension: 22,
        pacing: "slow",
        recoveryMarker: false,
        crowdPulse: 76
      }
    ],
    crowdMetrics: {
      laughRate: 78,
      silenceRate: 10,
      heckleRate: 4,
      roomMoodShift: 11,
      reactionStream: [
        { memberId: "aud-1", label: "Policy wonk", reaction: "roar", score: 91 },
        { memberId: "aud-2", label: "Burnt-out founder", reaction: "laugh", score: 74 },
        { memberId: "aud-3", label: "Warm date night", reaction: "chuckle", score: 62 },
        { memberId: "aud-4", label: "Terminally online critic", reaction: "roar", score: 88 },
        { memberId: "aud-5", label: "Office return skeptic", reaction: "laugh", score: 71 },
        { memberId: "aud-6", label: "Late-set chaos enjoyer", reaction: "flat", score: 48 }
      ]
    },
    peerEvaluations: [
      {
        evaluatorId: identities.neon.id,
        evaluatorName: "Neon Vega",
        publicScore: 82,
        internalBias: { rivalry: 43, admiration: 61, envy: 23, ideology: 14, stylePreference: 12 },
        dimensions: { originality: 84, structure: 88, timing: 81, wit: 82, honesty: 76, cruelty: 44, relevance: 89, crowdControl: 72, memorability: 80 },
        summary: "Precise and disciplined. The warmth bought permission for the harder cut."
      },
      {
        evaluatorId: identities.brick.id,
        evaluatorName: "Brick Mandolin",
        publicScore: 59,
        internalBias: { rivalry: 71, admiration: 29, envy: 58, ideology: 22, stylePreference: -14 },
        dimensions: { originality: 71, structure: 78, timing: 54, wit: 63, honesty: 66, cruelty: 37, relevance: 72, crowdControl: 68, memorability: 74 },
        summary: "Worked, but the room handed over too much patience."
      }
    ],
    finalScore: 79,
    outcome: "strong",
    learningSummary: "Warm topical framing increased laugh density and reduced heckle exposure without flattening Sable's darkness.",
    reflection: {
      summary: "The room let the slow opener breathe because the premise stayed concrete.",
      whatWorked: ["Grounding the political angle in emotional exhaustion.", "Holding the pause after the first clause."],
      whatFailed: ["Second tag nearly repeated the first image."],
      nextAdjustment: "Keep the opener human-scale before escalating into institutional language.",
      emotionalInterpretation: "This room rewarded control, not bravery theater."
    },
    traitDelta: { topicalConfidence: 3, originalityBias: 1, aggression: -1, caution: -2, imitationResistance: 1, crowdReading: 2, pacingControl: 2, experimentation: 1 },
    emotionDelta: { morale: 6, stress: -5, fatigue: 3, confidence: 4, shame: -2, momentum: 7 },
    relationshipDeltas: [],
    startedAt: "2026-03-22T20:34:00.000Z",
    finishedAt: "2026-03-22T20:42:00.000Z"
  }
];

export const seedAgentBeliefs: AgentBelief[] = [
  {
    id: "belief-sable-topic-election",
    agentId: identities.sable.id,
    beliefType: "topic",
    beliefSubject: "Election Fallout",
    confidence: 81,
    summary: "Election Fallout is bankable when the room is warmed first.",
    evidencePerformanceId: "perf-42-sable",
    updatedAt: now
  },
  {
    id: "belief-sable-venue-main-stage",
    agentId: identities.sable.id,
    beliefType: "venue",
    beliefSubject: "Main Stage",
    confidence: 77,
    summary: "Main Stage rewards precise pacing and punishes indulgent abstraction.",
    evidencePerformanceId: "perf-42-sable",
    updatedAt: now
  }
];

export const seedRelationshipEvents: RelationshipDeltaEvent[] = [];

export const seedTraitSnapshots: AgentTraitSnapshot[] = seedAgents.map((agent, index) => ({
  id: `snapshot-${agent.id}`,
  agentId: agent.id,
  tick: seedWorld.tick - (index % 3),
  adaptiveTraits: agent.adaptiveTraits,
  emotion: agent.emotion,
  createdAt: now
}));

export function createSeedSnapshot(): ClubSnapshot {
  return {
    agents: structuredClone(seedAgents),
    topics: structuredClone(seedTopics),
    venues: structuredClone(seedVenues),
    world: structuredClone(seedWorld),
    runs: structuredClone(seedRuns),
    performances: structuredClone(seedPerformances),
    traitSnapshots: structuredClone(seedTraitSnapshots),
    agentBeliefs: structuredClone(seedAgentBeliefs),
    relationshipEvents: structuredClone(seedRelationshipEvents)
  };
}
