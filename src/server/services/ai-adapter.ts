import type {
  Agent,
  AgentReflection,
  AgentStrategy,
  CandidateBit,
  CrowdMetrics,
  Performance,
  Topic
} from "@/types/domain";

export interface GenerationAdapter {
  generateBits(input: {
    agent: Agent;
    topic: Topic;
    strategy: AgentStrategy;
  }): Promise<CandidateBit[]>;
  writeReflection(input: {
    agent: Agent;
    performance: Pick<Performance, "outcome" | "finalScore" | "learningSummary">;
    metrics: CrowdMetrics;
  }): Promise<AgentReflection>;
}

function deterministicBits(agent: Agent, topic: Topic, strategy: AgentStrategy): CandidateBit[] {
  const voice = agent.coreIdentity.voice.split(".")[0];
  const opener = strategy.structure === "story" ? "story" : "set";

  return topic.comedyAngles.slice(0, 3).map((angle, index) => ({
    id: `${agent.id}-cand-${topic.id}-${index}`,
    angle,
    setup: `${agent.coreIdentity.name} uses a ${opener} about ${topic.title.toLowerCase()} through ${angle}. ${voice}.`,
    punchline:
      index === 0
        ? `The punchline turns ${angle} into a room-sized confession about why everyone is pretending this still feels normal.`
        : `The punchline frames ${angle} as social theater with just enough pressure to expose the lie.`,
    tag: strategy.structure,
    projectedScore:
      58 +
      agent.coreIdentity.comedyDna.topicality * 0.12 +
      agent.adaptiveTraits.topicalConfidence * 0.11 -
      topic.fatigue * 0.09 +
      index * 3
  }));
}

function deterministicReflection(input: {
  agent: Agent;
  performance: Pick<Performance, "outcome" | "finalScore" | "learningSummary">;
  metrics: CrowdMetrics;
}): AgentReflection {
  return {
    summary: `${input.agent.coreIdentity.name} reads the set as ${input.performance.outcome} with a ${input.performance.finalScore}-point ceiling still available.`,
    whatWorked: [
      `Laugh density held at ${input.metrics.laughRate}%.`,
      "The room stayed with the premise long enough for the final turn to matter."
    ],
    whatFailed: [
      input.metrics.heckleRate > 12 ? "A higher-than-usual heckle rate suggests the angle was over-pushed." : "The set still left room for a more distinct closing image."
    ],
    nextAdjustment: input.performance.learningSummary,
    emotionalInterpretation:
      input.metrics.roomMoodShift > 0
        ? "The room gave back trust."
        : "The room stayed unconvinced, which makes caution harder to justify next time."
  };
}

export const deterministicAdapter: GenerationAdapter = {
  async generateBits(input) {
    return deterministicBits(input.agent, input.topic, input.strategy);
  },
  async writeReflection(input) {
    return deterministicReflection(input);
  }
};
