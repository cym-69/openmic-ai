import { average, clamp, toPercent } from "@/lib/utils";
import type {
  Agent,
  AudienceReaction,
  AudienceReactionType,
  CandidateBit,
  CrowdMetrics,
  Topic,
  WorldState
} from "@/types/domain";

function mapReaction(score: number, memberMood: number, heckleThreshold: number): AudienceReactionType {
  if (score >= 85) return "roar";
  if (score >= 68) return "laugh";
  if (score >= 56) return "chuckle";
  if (score >= Math.max(32, heckleThreshold)) return "flat";
  if (memberMood < 45) return "heckle";
  return "groan";
}

export function scoreCrowd(input: {
  agent: Agent;
  selectedBits: CandidateBit[];
  topic: Topic;
  world: WorldState;
}): CrowdMetrics {
  const { agent, selectedBits, topic, world } = input;
  const setupQuality = average(selectedBits.map((bit) => bit.projectedScore));

  const reactions: AudienceReaction[] = world.audience.map((member) => {
    const alignment =
      100 -
      average([
        Math.abs(member.tasteDarkness - agent.coreIdentity.comedyDna.darkness),
        Math.abs(member.tasteTopicality - agent.coreIdentity.comedyDna.topicality),
        Math.abs(member.tasteIntellect - agent.coreIdentity.comedyDna.intellect)
      ]);
    const score = clamp(
      alignment * 0.45 +
        setupQuality * 0.22 +
        agent.adaptiveTraits.crowdReading * 0.18 +
        world.roomMood * 0.15 +
        member.mood * 0.11 -
        topic.fatigue * 0.12 +
        member.patience * 0.08
    );

    return {
      memberId: member.id,
      label: member.label,
      reaction: mapReaction(score, member.mood, member.heckleThreshold),
      score
    };
  });

  const laughRate =
    reactions.filter((reaction) => reaction.reaction === "roar" || reaction.reaction === "laugh").length /
    reactions.length;
  const silenceRate = reactions.filter((reaction) => reaction.reaction === "flat").length / reactions.length;
  const heckleRate = reactions.filter((reaction) => reaction.reaction === "heckle").length / reactions.length;
  const roomMoodShift = clamp((laughRate - heckleRate - silenceRate * 0.35) * 28, -24, 24);

  return {
    laughRate: toPercent(laughRate * 100),
    silenceRate: toPercent(silenceRate * 100),
    heckleRate: toPercent(heckleRate * 100),
    roomMoodShift,
    reactionStream: reactions
  };
}
