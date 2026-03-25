import { clamp } from "@/lib/utils";
import { advanceRun, ensureActiveRun } from "@/server/runtime/persistence/run-registry";
import type { RunSource } from "@/types/domain";
import type { AgentTraitSnapshot, ClubSnapshot, SchedulerTickResult, WorldLogEntry } from "@/types/domain";
import { runPerformance } from "./performance-engine";
import { applyRelationshipDeltas } from "./relationship-engine";
import { choosePerformer } from "./strategy-engine";

function createLogEntry(worldTick: number, message: string, tone: WorldLogEntry["tone"], type: WorldLogEntry["type"]): WorldLogEntry {
  return {
    id: `log-${worldTick}-${Math.random().toString(36).slice(2, 7)}`,
    type,
    message,
    tone,
    tick: worldTick,
    timestamp: new Date().toISOString()
  };
}

export async function advanceSnapshot(
  snapshot: ClubSnapshot,
  options: { runId?: string; source?: RunSource } = {}
): Promise<{ snapshot: ClubSnapshot; result: SchedulerTickResult }> {
  const existingRun =
    options.runId !== undefined ? snapshot.runs.find((run) => run.id === options.runId) ?? null : null;
  const ensured =
    existingRun !== null
      ? { run: existingRun, runs: snapshot.runs }
      : ensureActiveRun(snapshot, options.source ?? "operator");
  const activeRunId = existingRun?.id ?? ensured.run.id;
  const performer = choosePerformer(snapshot.agents, snapshot.world);
  const { performance, updatedAgent, beliefs, relationshipEvents } = await runPerformance({
    runId: activeRunId,
    agent: performer,
    peers: snapshot.agents,
    topics: snapshot.topics,
    venues: snapshot.venues,
    world: snapshot.world
  });

  const nextAgents = snapshot.agents.map((agent) => (agent.id === updatedAgent.id ? updatedAgent : agent));
  const agents = applyRelationshipDeltas(nextAgents, performance.relationshipDeltas);
  const queue = snapshot.world.queue.filter((id) => id !== updatedAgent.id);
  queue.push(updatedAgent.id);
  const worldTick = snapshot.world.tick + 1;
  const world = {
    ...snapshot.world,
    tick: worldTick,
    currentPerformerId: updatedAgent.id,
    roomMood: clamp(snapshot.world.roomMood + performance.crowdMetrics.roomMoodShift),
    roomFatigue: clamp(snapshot.world.roomFatigue + 4, 0, 100),
    activeRunId,
    queue,
    autonomyLog: [
      createLogEntry(worldTick, `${updatedAgent.coreIdentity.name} performed on ${snapshot.venues.find((venue) => venue.id === performance.venueId)?.name}.`, "live", "performance"),
      createLogEntry(worldTick, performance.learningSummary, performance.finalScore > 72 ? "success" : "warning", "learning"),
      ...snapshot.world.autonomyLog
    ].slice(0, 10),
    updatedAt: new Date().toISOString()
  };

  const traitSnapshot: AgentTraitSnapshot = {
    id: `snapshot-${updatedAgent.id}-${worldTick}`,
    agentId: updatedAgent.id,
    tick: worldTick,
    adaptiveTraits: updatedAgent.adaptiveTraits,
    emotion: updatedAgent.emotion,
    createdAt: new Date().toISOString()
  };

  const nextSnapshot: ClubSnapshot = {
    ...snapshot,
    agents,
    world,
    runs: advanceRun(ensured.runs, activeRunId, worldTick),
    performances: [performance, ...snapshot.performances].slice(0, 12),
    traitSnapshots: [traitSnapshot, ...snapshot.traitSnapshots].slice(0, 36),
    agentBeliefs: [...beliefs, ...snapshot.agentBeliefs].slice(0, 160),
    relationshipEvents: [...relationshipEvents, ...snapshot.relationshipEvents].slice(0, 160)
  };

  return {
    snapshot: nextSnapshot,
    result: {
      runId: activeRunId,
      performanceId: performance.id,
      world,
      newPerformance: performance,
      relationshipDeltas: performance.relationshipDeltas,
      traitSnapshotIds: [traitSnapshot.id]
    }
  };
}
