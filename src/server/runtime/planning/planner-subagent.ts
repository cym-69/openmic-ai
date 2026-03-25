import { chooseStrategy } from "@/server/engines/strategy-engine";
import { buildSoulProfile } from "@/server/runtime/identity/soul-profile";
import { evaluateHeartState } from "@/server/runtime/emotion/heart-state";
import type { Agent, PlannerDecision, Topic, Venue, WorldState } from "@/types/domain";

function strongestSocialPressure(agent: Agent, world: WorldState) {
  const strongest = Object.values(agent.relationshipMap).sort(
    (left, right) =>
      Math.max(right.rivalry, right.admiration, right.envy, right.respect) -
      Math.max(left.rivalry, left.admiration, left.envy, left.respect)
  )[0];

  const notes = [];

  if (world.specialEventNight) {
    notes.push(`Special event active: ${world.specialEventNight}.`);
  }

  if (strongest) {
    notes.push(strongest.note);
  }

  return notes.slice(0, 2);
}

export function planPerformance(input: {
  performanceId: string;
  agent: Agent;
  topics: Topic[];
  venues: Venue[];
  world: WorldState;
}) {
  const strategy = chooseStrategy(input);
  const heart = evaluateHeartState(input.agent);
  const soul = buildSoulProfile(input.agent);

  const plannerDecision: PlannerDecision = {
    id: `planner-${input.performanceId}`,
    performanceId: input.performanceId,
    topicId: strategy.topicId,
    venueId: strategy.venueId,
    objective: strategy.objective,
    summary:
      strategy.decisionSummary ??
      `${input.agent.coreIdentity.name} is leaning on ${heart.label} heart-state with ${soul.styleAnchors[0] ?? "core voice"} as the stabilizer.`,
    signals: strategy.decisionTrace ?? [],
    emotionalState: heart.label,
    memorySignals: [
      ...input.agent.memorySummary.shortTerm.slice(0, 2),
      ...input.agent.memorySummary.longTerm.slice(0, 1)
    ].slice(0, 3),
    socialPressures: strongestSocialPressure(input.agent, input.world)
  };

  return {
    strategy: {
      ...strategy,
      riskLevel: Math.max(0, Math.min(100, strategy.riskLevel + heart.riskModifier))
    },
    plannerDecision
  };
}
