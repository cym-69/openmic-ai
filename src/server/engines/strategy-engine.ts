import { average, clamp } from "@/lib/utils";
import type { Agent, AgentStrategy, Topic, Venue, WorldState } from "@/types/domain";
import { rankTopicsForAgent } from "./topic-ingestion";

export function choosePerformer(agents: Agent[], world: WorldState): Agent {
  const queueLeader = world.queue[0];
  const queued = agents.find((agent) => agent.id === queueLeader);

  if (queued) {
    return queued;
  }

  return [...agents].sort((left, right) => readinessScore(right) - readinessScore(left))[0];
}

function readinessScore(agent: Agent) {
  const dna = agent.coreIdentity.comedyDna;

  return (
    agent.emotion.morale * 0.24 +
    agent.emotion.confidence * 0.21 +
    agent.emotion.momentum * 0.19 +
    agent.adaptiveTraits.crowdReading * 0.18 +
    dna.topicality * 0.08 +
    dna.storytelling * 0.05 -
    agent.emotion.stress * 0.15 -
    agent.emotion.fatigue * 0.1
  );
}

function createDecisionTrace(input: {
  agent: Agent;
  topic: Topic;
  venue: Venue;
  world: WorldState;
  riskLevel: number;
}) {
  const { agent, topic, venue, world, riskLevel } = input;
  const topicFit = clamp(agent.coreIdentity.topicPreferences[topic.category] * 0.55 + topic.freshness * 0.45);
  const emotionalReadiness = clamp(
    average([agent.emotion.confidence, agent.emotion.momentum, 100 - agent.emotion.stress, 100 - agent.emotion.fatigue])
  );
  const roomPressure = clamp(venue.pressureLevel * 0.6 + world.roomFatigue * 0.25 + (world.specialEventNight ? 12 : 0));
  const personaFit = clamp(
    average([
      agent.coreIdentity.comedyDna.storytelling,
      agent.coreIdentity.comedyDna.topicality,
      agent.adaptiveTraits.crowdReading,
      agent.adaptiveTraits.pacingControl
    ])
  );

  return [
    {
      label: "Topic fit",
      value: Math.round(topicFit),
      direction: topicFit >= 60 ? "push" : "pull",
      summary:
        topicFit >= 70
          ? `${topic.title} strongly matches this comic's preference map and current freshness.`
          : `${topic.title} is playable, but topic fit is not carrying the whole decision.`
    },
    {
      label: "Emotional readiness",
      value: Math.round(emotionalReadiness),
      direction: emotionalReadiness >= 58 ? "push" : "pull",
      summary:
        emotionalReadiness >= 65
          ? "Confidence and momentum are providing enough emotional runway to attack the room."
          : "Stress or fatigue is limiting how much complexity the set should attempt."
    },
    {
      label: "Room pressure",
      value: Math.round(roomPressure),
      direction: roomPressure >= 65 ? "pull" : "push",
      summary:
        roomPressure >= 65
          ? "The venue and room context are punishing vague transitions, so structure matters more."
          : "The room leaves enough space to test material without overpaying for risk."
    },
    {
      label: "Persona fit",
      value: Math.round(personaFit),
      direction: personaFit >= 60 ? "push" : "pull",
      summary:
        personaFit >= 60
          ? "The selected lane fits the comic's authored identity and adaptive control traits."
          : "Persona fit is weaker here, so the runtime should avoid oversized swings."
    },
    {
      label: "Risk appetite",
      value: Math.round(riskLevel),
      direction: riskLevel >= 68 ? "push" : "pull",
      summary:
        riskLevel >= 68
          ? "The system sees room for a ceiling-chasing set."
          : "The system is favoring trust-building over volatility."
    }
  ] as AgentStrategy["decisionTrace"];
}

export function chooseStrategy(input: {
  agent: Agent;
  topics: Topic[];
  venues: Venue[];
  world: WorldState;
}): AgentStrategy {
  const { agent, topics, venues, world } = input;
  const rankedTopics = rankTopicsForAgent(
    topics.filter((topic) => world.activeTopicIds.includes(topic.id)),
    agent.coreIdentity.comedyDna.topicality,
    agent.coreIdentity.topicPreferences
  );
  const topic = rankedTopics[0] ?? topics[0];
  const venue = venues.find((item) => item.id === world.currentVenueId) ?? venues[0];
  const riskLevel = clamp(
    average([
      agent.coreIdentity.immutableTraits.noveltyDrive,
      100 - agent.emotion.stress,
      agent.emotion.confidence,
      100 - topic.controversy / 2
    ])
  );
  const decisionTrace = createDecisionTrace({
    agent,
    topic,
    venue,
    world,
    riskLevel
  });
  const decisionSummary =
    riskLevel > 70
      ? `${topic.title} is a high-upside lane because readiness is strong enough to absorb pressure.`
      : `${topic.title} is the stable lane because room pressure favors control over volatility.`;

  return {
    venueId: venue.id,
    topicId: topic.id,
    tone:
      agent.coreIdentity.comedyDna.warmth > 60
        ? "warm"
        : agent.coreIdentity.comedyDna.darkness > 68
          ? "cold"
          : agent.coreIdentity.comedyDna.absurdity > 70
            ? "chaotic"
            : "surgical",
    pacing:
      agent.coreIdentity.comedyDna.velocity > 70
        ? "fast"
        : agent.coreIdentity.comedyDna.velocity < 38
          ? "slow"
          : "balanced",
    riskLevel,
    structure:
      agent.coreIdentity.comedyDna.storytelling > 72
        ? "story"
        : agent.coreIdentity.comedyDna.crowdWork > 70
          ? "observational"
          : "hybrid",
    objective:
      riskLevel > 70
        ? "Push for a new laugh ceiling without breaking persona continuity."
        : "Protect structure, keep the room warm, and bank trust for the closer.",
    decisionSummary,
    decisionTrace
  };
}
