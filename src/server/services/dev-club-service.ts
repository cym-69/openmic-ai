import { getPersistenceStatus, getSnapshot } from "@/server/repositories/state-repository";
import type { AgentInspectionView, RunReplayView } from "@/types/domain";

export async function getDevClubSnapshot() {
  const snapshot = await getSnapshot();
  const currentPerformance =
    snapshot.performances.find((performance) => performance.agentId === snapshot.world.currentPerformerId) ??
    snapshot.performances[0];
  const currentPerformer = snapshot.agents.find((agent) => agent.id === snapshot.world.currentPerformerId) ?? snapshot.agents[0];
  const currentRun = snapshot.runs.find((run) => run.id === snapshot.world.activeRunId) ?? snapshot.runs[0] ?? null;

  return {
    snapshot,
    currentPerformance,
    currentPerformer,
    currentRun,
    persistence: getPersistenceStatus(),
    queuedAgents: snapshot.world.queue
      .map((id) => snapshot.agents.find((agent) => agent.id === id))
      .filter((agent): agent is typeof snapshot.agents[number] => Boolean(agent))
  };
}

export async function getDevAgentDetail(id: string): Promise<AgentInspectionView | null> {
  const snapshot = await getSnapshot();
  const agent = snapshot.agents.find((item) => item.id === id || item.slug === id);

  if (!agent) {
    return null;
  }

  return {
    agent,
    recentPerformances: snapshot.performances.filter((performance) => performance.agentId === agent.id).slice(0, 6),
    beliefs: snapshot.agentBeliefs.filter((belief) => belief.agentId === agent.id).slice(0, 8),
    relationshipEvents: snapshot.relationshipEvents
      .filter((event) => event.agentId === agent.id || event.targetAgentId === agent.id)
      .slice(0, 10)
  };
}

export async function getRunReplay(runId: string): Promise<RunReplayView | null> {
  const snapshot = await getSnapshot();
  const run = snapshot.runs.find((item) => item.id === runId);

  if (!run) {
    return null;
  }

  const performances = snapshot.performances
    .filter((performance) => performance.runId === runId)
    .sort((left, right) => left.tick - right.tick)
    .map((performance) => ({
      performance,
      performer: snapshot.agents.find((agent) => agent.id === performance.agentId)!,
      topic: snapshot.topics.find((topic) => topic.id === performance.topicId) ?? null,
      venue: snapshot.venues.find((venue) => venue.id === performance.venueId) ?? null
    }));

  return {
    run,
    performances,
    relationshipEvents: snapshot.relationshipEvents.filter((event) => performances.some((entry) => entry.performance.id === event.performanceId)),
    world: snapshot.world
  };
}
