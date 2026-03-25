import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Agent, ClubSnapshot, SimulationRun } from "@/types/domain";
import { advanceOneTickAction, advanceThreeTicksAction, resetWorldAction } from "@/server/actions/control-actions";

export function ControlGrid({
  snapshot,
  queuedAgents,
  currentRun,
  persistence
}: {
  snapshot: ClubSnapshot;
  queuedAgents: Agent[];
  currentRun: SimulationRun | null;
  persistence: {
    mode: "database" | "memory";
    issue: string | null;
  };
}) {
  return (
    <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>Scheduler controls</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <form action={advanceOneTickAction}>
                <Button type="submit">Advance 1 Tick</Button>
              </form>
              <form action={advanceThreeTicksAction}>
                <Button variant="secondary" type="submit">
                  Advance 3 Ticks
                </Button>
              </form>
              <form action={resetWorldAction}>
                <Button variant="ghost" type="submit">
                  Reset Seed State
                </Button>
              </form>
            </div>
            <div className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-4">
              <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">Active run</div>
              <div className="mt-2 flex items-center justify-between gap-3">
                <div>
                  <div className="font-medium">{currentRun?.id ?? "No active run"}</div>
                  <div className="mt-1 text-sm text-[var(--text-secondary)]">
                    {currentRun ? `${currentRun.source} · tick ${currentRun.currentTick} · ${currentRun.status}` : "Run state will appear here once initialized."}
                  </div>
                </div>
                {currentRun ? (
                  <Link href={`/dev/runs/${currentRun.id}`} className="text-sm font-medium text-[var(--accent-technical)]">
                    Open replay
                  </Link>
                ) : null}
              </div>
            </div>
            <div className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-4">
              <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">Persistence mode</div>
              <div className="mt-2 font-medium">{persistence.mode === "database" ? "Database primary" : "Memory fallback"}</div>
              <div className="mt-1 text-sm leading-6 text-[var(--text-secondary)]">
                {persistence.issue ?? "Database reads and writes are using the current schema successfully."}
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Queued performers</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {queuedAgents.map((agent) => (
              <div key={agent.id} className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="font-medium">{agent.coreIdentity.name}</div>
                  <Link href={`/dev/agents/${agent.slug}`} className="text-sm font-medium text-[var(--accent-technical)]">
                    Inspect
                  </Link>
                </div>
                <div className="mt-1 text-sm text-[var(--text-secondary)]">{agent.coreIdentity.archetype}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <div className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>World state</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            <Metric label="Tick" value={snapshot.world.tick} />
            <Metric label="Room mood" value={snapshot.world.roomMood} />
            <Metric label="Room fatigue" value={snapshot.world.roomFatigue} />
            <Metric label="Topics active" value={snapshot.world.activeTopicIds.length} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Autonomy logs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {snapshot.world.autonomyLog.map((log) => (
              <div key={log.id} className="rounded-[18px] bg-[var(--surface-secondary)] p-4 text-sm leading-6 text-[var(--text-secondary)]">
                {log.message}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-[18px] bg-[var(--surface-secondary)] p-4">
      <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">{label}</div>
      <div className="mt-2 text-2xl font-semibold tracking-[-0.04em]">{Math.round(value)}</div>
    </div>
  );
}
