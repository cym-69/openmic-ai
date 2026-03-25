import type { ClubSnapshot, RunSource, SimulationRun } from "@/types/domain";

export function createSimulationRun(input: {
  id: string;
  source: RunSource;
  tick: number;
  now?: string;
}): SimulationRun {
  const now = input.now ?? new Date().toISOString();

  return {
    id: input.id,
    source: input.source,
    status: "active",
    seedVersion: "seed-v1",
    configVersion: "runtime-v1",
    currentTick: input.tick,
    startedAt: now,
    finishedAt: null,
    updatedAt: now
  };
}

export function ensureActiveRun(snapshot: ClubSnapshot, source: RunSource) {
  const current = snapshot.runs.find((run) => run.id === snapshot.world.activeRunId);

  if (current) {
    return { run: current, runs: snapshot.runs };
  }

  const run = createSimulationRun({
    id: `run-${snapshot.world.tick}-${source}`,
    source,
    tick: snapshot.world.tick,
    now: snapshot.world.updatedAt
  });

  return {
    run,
    runs: [run, ...snapshot.runs]
  };
}

export function advanceRun(runs: SimulationRun[], runId: string, tick: number) {
  const now = new Date().toISOString();

  return runs.map((run) =>
    run.id === runId
      ? {
          ...run,
          currentTick: tick,
          updatedAt: now
        }
      : run
  );
}
