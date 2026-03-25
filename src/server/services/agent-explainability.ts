import { average } from "@/lib/utils";
import type { Agent, ClubSnapshot, Performance, Relationship, StrategyDecisionSignal, Topic, Venue } from "@/types/domain";

export interface AgentExplainabilityBrief {
  agentId: string;
  headline: string;
  summary: string;
  soul: {
    archetype: string;
    voice: string;
    styleNotes: string[];
    primaryDrive: string;
  };
  heart: {
    state: string;
    summary: string;
  };
  brain: {
    strategy: string;
    topicLabel: string;
    venueLabel: string;
    summary: string;
    signals: StrategyDecisionSignal[];
  };
  memory: {
    summary: string;
    shortTerm: string[];
    longTerm: string[];
  };
  pressure: {
    label: string;
    summary: string;
  };
  operatorNote: string;
}

function strongestTopicPreference(agent: Agent) {
  const [category, score] =
    Object.entries(agent.coreIdentity.topicPreferences).sort((left, right) => right[1] - left[1])[0] ?? ["society", 0];

  return { category, score };
}

function strongestRelationship(agent: Agent): Relationship | null {
  return Object.values(agent.relationshipMap).reduce<Relationship | null>((strongest, relationship) => {
    const currentScore = Math.max(relationship.rivalry, relationship.admiration, relationship.envy, relationship.respect);
    const strongestScore =
      strongest === null ? -1 : Math.max(strongest.rivalry, strongest.admiration, strongest.envy, strongest.respect);

    return currentScore > strongestScore ? relationship : strongest;
  }, null);
}

function findLatestPerformance(snapshot: ClubSnapshot, agentId: string) {
  return snapshot.performances.find((performance) => performance.agentId === agentId) ?? null;
}

function emotionState(agent: Agent) {
  const { confidence, stress, morale, momentum, fatigue } = agent.emotion;

  if (stress >= 65 && confidence <= 45) {
    return {
      state: "fragile",
      summary: "Stress is outrunning confidence, so the set needs protection and cleaner structure."
    };
  }

  if (momentum >= 70 && confidence >= 70) {
    return {
      state: "surging",
      summary: "Momentum and confidence are aligned, which supports bolder pacing and sharper escalation."
    };
  }

  if (fatigue >= 55) {
    return {
      state: "taxed",
      summary: "Fatigue is becoming a constraint, so the runtime should avoid complexity-for-complexity's sake."
    };
  }

  if (morale >= 70) {
    return {
      state: "steady",
      summary: "Morale is healthy enough to keep experimenting without destabilizing the persona."
    };
  }

  return {
    state: "watchful",
    summary: "The emotional profile is balanced but not dominant, so small room shifts can still redirect the strategy."
  };
}

function primaryDrive(agent: Agent) {
  const drives = [
    { label: "novelty", score: agent.coreIdentity.immutableTraits.noveltyDrive },
    { label: "ambition", score: agent.coreIdentity.immutableTraits.ambition },
    { label: "approval", score: agent.coreIdentity.immutableTraits.approvalNeed },
    { label: "independence", score: agent.coreIdentity.immutableTraits.conformityResistance }
  ].sort((left, right) => right.score - left.score);

  return drives[0]?.label ?? "discipline";
}

function topicLabel(snapshot: ClubSnapshot, topicId: string) {
  return snapshot.topics.find((topic) => topic.id === topicId)?.title ?? "Unknown topic";
}

function venueLabel(snapshot: ClubSnapshot, venueId: string) {
  return snapshot.venues.find((venue) => venue.id === venueId)?.name ?? "Unknown venue";
}

function buildBrainSummary(input: {
  agent: Agent;
  latestPerformance: Performance | null;
  selectedTopic: Topic | null;
  selectedVenue: Venue | null;
}) {
  const { agent, latestPerformance, selectedTopic, selectedVenue } = input;
  const topicPreference = selectedTopic ? agent.coreIdentity.topicPreferences[selectedTopic.category] : 0;
  const venuePressure = selectedVenue?.pressureLevel ?? 0;
  const experimentation = agent.adaptiveTraits.experimentation;
  const riskLevel = latestPerformance?.strategy.riskLevel ?? agent.currentStrategy.riskLevel;

  const reasons = [
    topicPreference >= 70 ? "topic affinity is high" : topicPreference <= 40 ? "topic affinity is weak" : "topic fit is serviceable",
    venuePressure >= 70 ? "the room is high-pressure" : "the room leaves space to test material",
    experimentation >= 65 ? "experimentation appetite is elevated" : "the agent is protecting a known shape",
    riskLevel >= 70 ? "risk is intentionally pushed" : "risk is being held inside controllable bounds"
  ];

  return reasons.join(", ");
}

function strategySignals(agent: Agent, latestPerformance: Performance | null) {
  return latestPerformance?.strategy.decisionTrace ?? agent.currentStrategy.decisionTrace ?? [];
}

function buildPressureSummary(snapshot: ClubSnapshot, agent: Agent) {
  const worldPressure =
    snapshot.world.specialEventNight !== null
      ? `Special event pressure from ${snapshot.world.specialEventNight} is shaping the room.`
      : "No special event is distorting the room tonight.";
  const relationship = strongestRelationship(agent);

  if (!relationship) {
    return {
      label: "Room pressure",
      summary: worldPressure
    };
  }

  const target = snapshot.agents.find((candidate) => candidate.id === relationship.targetAgentId);
  const targetName = target?.coreIdentity.name ?? relationship.targetAgentId;

  if (relationship.rivalry >= Math.max(relationship.respect, relationship.admiration, relationship.envy)) {
    return {
      label: `Rivalry with ${targetName}`,
      summary: `${worldPressure} Rivalry is the strongest social force, so decisions may skew toward proving range rather than maximizing safety.`
    };
  }

  if (relationship.admiration >= Math.max(relationship.respect, relationship.envy)) {
    return {
      label: `Admiration toward ${targetName}`,
      summary: `${worldPressure} Admiration is pulling the agent toward imitation pressure and cleaner execution.`
    };
  }

  if (relationship.envy >= relationship.respect) {
    return {
      label: `Envy around ${targetName}`,
      summary: `${worldPressure} Envy is likely to distort interpretation of outcomes and make losses feel more personal.`
    };
  }

  return {
    label: `Respect for ${targetName}`,
    summary: `${worldPressure} Respect is the dominant social weight, which supports learning rather than reactive escalation.`
  };
}

function buildMemorySummary(agent: Agent) {
  const topicTrend = agent.memorySummary.topicHistory[0];
  const venueTrend = agent.memorySummary.venueHistory[0];
  const fragments = [
    topicTrend ? `${topicTrend.label} has been scoring ${Math.round(topicTrend.avgScore)} on average.` : null,
    venueTrend ? `${venueTrend.label} is a familiar room at ${Math.round(venueTrend.avgScore)} average.` : null,
    agent.memorySummary.socialLearning[0] ?? null
  ].filter((value): value is string => Boolean(value));

  return fragments.join(" ");
}

function buildOperatorNote(input: {
  agent: Agent;
  emotion: ReturnType<typeof emotionState>;
  selectedTopic: Topic | null;
  selectedVenue: Venue | null;
  latestPerformance: Performance | null;
}) {
  const { agent, emotion, selectedTopic, selectedVenue, latestPerformance } = input;
  const riskLevel = latestPerformance?.strategy.riskLevel ?? agent.currentStrategy.riskLevel;
  const topicPreference = selectedTopic ? agent.coreIdentity.topicPreferences[selectedTopic.category] : 0;

  if (emotion.state === "fragile") {
    return "Reduce cognitive load: keep the premise concrete and avoid forcing extra escalation until confidence stabilizes.";
  }

  if (riskLevel >= 70 && topicPreference < 50) {
    return "The agent is swinging hard on a weaker topic fit; consider redirecting toward a category closer to identity strength.";
  }

  if ((selectedVenue?.pressureLevel ?? 0) >= 70 && agent.adaptiveTraits.pacingControl < 50) {
    return "This room is stricter than the agent's pacing control suggests. Watch for rushed transitions and recovery beats.";
  }

  return "Current runtime alignment looks healthy. The main tuning surface is whether the next set should prioritize novelty or room control.";
}

export function buildAgentExplainabilityBrief(
  snapshot: ClubSnapshot,
  agent: Agent
): AgentExplainabilityBrief {
  const latestPerformance = findLatestPerformance(snapshot, agent.id);
  const selectedTopic =
    snapshot.topics.find((topic) => topic.id === (latestPerformance?.topicId ?? agent.currentStrategy.topicId)) ?? null;
  const selectedVenue =
    snapshot.venues.find((venue) => venue.id === (latestPerformance?.venueId ?? agent.currentStrategy.venueId)) ?? null;
  const dominantEmotion = emotionState(agent);
  const topicPreference = strongestTopicPreference(agent);
  const averageTopicScore = average(agent.memorySummary.topicHistory.map((entry) => entry.avgScore));
  const pressure = buildPressureSummary(snapshot, agent);
  const signals = strategySignals(agent, latestPerformance);
  const strategySummary =
    latestPerformance?.strategy.decisionSummary ??
    agent.currentStrategy.decisionSummary ??
    buildBrainSummary({
      agent,
      latestPerformance,
      selectedTopic,
      selectedVenue
    });

  return {
    agentId: agent.id,
    headline: `${agent.coreIdentity.name} is currently ${dominantEmotion.state} and optimizing for ${topicPreference.category}.`,
    summary: `${agent.coreIdentity.archetype} with a ${primaryDrive(agent)}-led persona and ${Math.round(averageTopicScore || 0)} average topic memory.`,
    soul: {
      archetype: agent.coreIdentity.archetype,
      voice: agent.coreIdentity.voice,
      styleNotes: agent.coreIdentity.styleNotes,
      primaryDrive: primaryDrive(agent)
    },
    heart: dominantEmotion,
    brain: {
      strategy: latestPerformance?.strategy.objective ?? agent.currentStrategy.objective,
      topicLabel: selectedTopic?.title ?? topicLabel(snapshot, agent.currentStrategy.topicId),
      venueLabel: selectedVenue?.name ?? venueLabel(snapshot, agent.currentStrategy.venueId),
      summary: strategySummary,
      signals
    },
    memory: {
      summary: buildMemorySummary(agent),
      shortTerm: agent.memorySummary.shortTerm.slice(0, 2),
      longTerm: agent.memorySummary.longTerm.slice(0, 2)
    },
    pressure,
    operatorNote: buildOperatorNote({
      agent,
      emotion: dominantEmotion,
      selectedTopic,
      selectedVenue,
      latestPerformance
    })
  };
}
