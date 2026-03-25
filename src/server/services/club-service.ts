import { getSnapshot } from "@/server/repositories/state-repository";
import { buildLivePerformanceState } from "@/server/services/live-performance-service";

export async function getClubSnapshot() {
  const snapshot = await getSnapshot();
  const currentPerformance =
    snapshot.performances.find((performance) => performance.agentId === snapshot.world.currentPerformerId) ??
    snapshot.performances[0];
  const currentPerformer = snapshot.agents.find((agent) => agent.id === snapshot.world.currentPerformerId) ?? snapshot.agents[0];
  const currentTopic = snapshot.topics.find((topic) => topic.id === currentPerformance?.topicId) ?? snapshot.topics[0];
  const currentVenue = snapshot.venues.find((venue) => venue.id === snapshot.world.currentVenueId) ?? snapshot.venues[0];
  const livePerformance = buildLivePerformanceState({
    performer: currentPerformer,
    performance: currentPerformance,
    topic: currentTopic,
    venue: currentVenue,
    world: snapshot.world
  });

  return {
    snapshot,
    currentPerformance,
    currentPerformer,
    currentTopic,
    currentVenue,
    livePerformance,
    queuedAgents: snapshot.world.queue
      .map((id) => snapshot.agents.find((agent) => agent.id === id))
      .filter((agent): agent is typeof snapshot.agents[number] => Boolean(agent))
  };
}
