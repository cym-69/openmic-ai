import { notFound } from "next/navigation";
import { AppShell, devNavigation } from "@/components/layout/app-shell";
import { SidebarPanel } from "@/components/layout/sidebar-panel";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildAgentExplainabilityBrief } from "@/server/services/agent-explainability";
import { getDevAgentDetail, getDevClubSnapshot } from "@/server/services/dev-club-service";

export default async function DevAgentDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [detail, club] = await Promise.all([getDevAgentDetail(id), getDevClubSnapshot()]);

  if (!detail) {
    notFound();
  }

  const brief = buildAgentExplainabilityBrief(club.snapshot, detail.agent);
  const latestPerformance = detail.recentPerformances[0] ?? null;

  return (
    <AppShell
      pathname={`/dev/agents/${id}`}
      navigation={devNavigation}
      eyebrow="Operator Console"
      title={`${detail.agent.coreIdentity.name} inspection`}
      searchLabel="Search planner traces, drafts, or beliefs"
      aside={<SidebarPanel performer={club.currentPerformer} topics={club.snapshot.topics} logs={club.snapshot.world.autonomyLog} />}
    >
      <div className="space-y-5">
        <Card>
          <CardHeader>
            <div>
              <Badge tone="technical">Soul / Heart / Brain / Memory</Badge>
              <CardTitle className="mt-3">{brief.headline}</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="grid gap-4 lg:grid-cols-2">
            <Panel title="Soul" body={brief.soul.voice} footer={brief.soul.styleNotes.join(" · ")} />
            <Panel title="Heart" body={brief.heart.summary} footer={`Primary state: ${brief.heart.state}`} />
            <Panel
              title="Brain"
              body={latestPerformance?.plannerDecision.summary ?? brief.brain.summary}
              footer={`${brief.brain.topicLabel} · ${brief.brain.venueLabel}`}
            />
            <Panel title="Memory" body={brief.memory.summary} footer={brief.memory.shortTerm[0] ?? "Recent memory is still forming."} />
          </CardContent>
        </Card>

        {latestPerformance ? (
          <Card>
            <CardHeader>
              <div>
                <Badge tone="live">Latest performance chain</Badge>
                <CardTitle className="mt-3">Planner, writer, critic, director</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-4">
                <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">Planner decision</div>
                <div className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{latestPerformance.plannerDecision.summary}</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {latestPerformance.plannerDecision.signals.map((signal) => (
                    <Badge key={signal.label} tone={signal.direction === "push" ? "success" : "tension"}>
                      {signal.label} {signal.value}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="grid gap-4 lg:grid-cols-2">
                <div className="space-y-3">
                  <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">Writer drafts</div>
                  {latestPerformance.writerDrafts.map((draft) => (
                    <div key={draft.id} className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="font-medium">Revision {draft.revisionIndex + 1}</div>
                        <Badge tone={draft.selected ? "success" : "technical"}>{draft.selected ? "selected" : "rejected"}</Badge>
                      </div>
                      <div className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{draft.premise}</div>
                      <div className="mt-3 text-sm text-[var(--text-secondary)]">{draft.revisionSummary}</div>
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">Critic passes</div>
                  {latestPerformance.critiquePasses.map((critique) => (
                    <div key={critique.id} className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="font-medium">Revision {critique.revisionIndex + 1}</div>
                        <Badge tone={critique.verdict === "accept" ? "success" : "tension"}>{critique.verdict}</Badge>
                      </div>
                      <div className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{critique.summary}</div>
                      <div className="mt-3 text-sm text-[var(--text-secondary)]">{critique.revisionInstruction}</div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ) : null}

        <div className="grid gap-5 xl:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Belief ledger</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {detail.beliefs.length === 0 ? (
                <div className="rounded-[18px] bg-[var(--surface-secondary)] p-4 text-sm text-[var(--text-secondary)]">No persisted beliefs yet.</div>
              ) : (
                detail.beliefs.map((belief) => (
                  <div key={belief.id} className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="font-medium">{belief.beliefSubject}</div>
                      <Badge tone="technical">{belief.beliefType}</Badge>
                    </div>
                    <div className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{belief.summary}</div>
                    <div className="mt-3 text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">Confidence {Math.round(belief.confidence)}</div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Relationship swings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {detail.relationshipEvents.length === 0 ? (
                <div className="rounded-[18px] bg-[var(--surface-secondary)] p-4 text-sm text-[var(--text-secondary)]">No relationship events recorded yet.</div>
              ) : (
                detail.relationshipEvents.map((event) => (
                  <div key={event.id} className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="font-medium">{event.cause}</div>
                      <Badge tone={event.respectDelta >= 0 ? "success" : "tension"}>
                        Respect {event.respectDelta >= 0 ? "+" : ""}
                        {event.respectDelta.toFixed(1)}
                      </Badge>
                    </div>
                    <div className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{event.summary}</div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function Panel({
  title,
  body,
  footer
}: {
  title: string;
  body: string;
  footer: string;
}) {
  return (
    <div className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-4">
      <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">{title}</div>
      <div className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{body}</div>
      <div className="mt-3 text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">{footer}</div>
    </div>
  );
}
