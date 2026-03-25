import { notFound } from "next/navigation";
import { AppShell, devNavigation } from "@/components/layout/app-shell";
import { SidebarPanel } from "@/components/layout/sidebar-panel";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDevClubSnapshot, getRunReplay } from "@/server/services/dev-club-service";

export default async function DevRunReplayPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [replay, club] = await Promise.all([getRunReplay(id), getDevClubSnapshot()]);

  if (!replay) {
    notFound();
  }

  return (
    <AppShell
      pathname={`/dev/runs/${id}`}
      navigation={devNavigation}
      eyebrow="Operator Console"
      title={`Run replay ${replay.run.id}`}
      searchLabel="Search replay ticks, critiques, or relationship shifts"
      aside={<SidebarPanel performer={club.currentPerformer} topics={club.snapshot.topics} logs={club.snapshot.world.autonomyLog} />}
    >
      <div className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>Run summary</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-4">
            <Metric label="Source" value={replay.run.source} />
            <Metric label="Status" value={replay.run.status} />
            <Metric label="Current tick" value={String(replay.run.currentTick)} />
            <Metric label="Performances" value={String(replay.performances.length)} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Replay timeline</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {replay.performances.map(({ performance, performer, topic, venue }) => (
              <div key={performance.id} className="rounded-[22px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="font-medium">
                      Tick {performance.tick} · {performer.coreIdentity.name}
                    </div>
                    <div className="mt-1 text-sm text-[var(--text-secondary)]">
                      {topic?.title ?? performance.topicId} · {venue?.name ?? performance.venueId}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge tone="live">{performance.outcome}</Badge>
                    <Badge tone="technical">Score {Math.round(performance.finalScore)}</Badge>
                  </div>
                </div>
                <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1fr_0.8fr]">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">Planner</div>
                    <div className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{performance.plannerDecision.summary}</div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">Critic</div>
                    <div className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                      {performance.critiquePasses[performance.critiquePasses.length - 1]?.summary ?? "No critic pass stored."}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">Memory shift</div>
                    <div className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{performance.learningSummary}</div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Relationship event stream</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {replay.relationshipEvents.length === 0 ? (
              <div className="rounded-[18px] bg-[var(--surface-secondary)] p-4 text-sm text-[var(--text-secondary)]">No relationship events recorded for this run yet.</div>
            ) : (
              replay.relationshipEvents.map((event) => (
                <div key={event.id} className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-medium">Tick {event.tick}</div>
                    <Badge tone={event.respectDelta >= 0 ? "success" : "tension"}>{event.cause}</Badge>
                  </div>
                  <div className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{event.summary}</div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

function Metric({
  label,
  value
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[18px] bg-[var(--surface-secondary)] p-4">
      <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">{label}</div>
      <div className="mt-2 text-xl font-semibold tracking-[-0.04em]">{value}</div>
    </div>
  );
}
