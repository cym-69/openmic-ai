import Link from "next/link";
import { AppShell, devNavigation } from "@/components/layout/app-shell";
import { SidebarPanel } from "@/components/layout/sidebar-panel";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildAgentExplainabilityBrief } from "@/server/services/agent-explainability";
import { getDevClubSnapshot } from "@/server/services/dev-club-service";

export default async function DevAgentsPage() {
  const { snapshot, currentPerformer } = await getDevClubSnapshot();
  const explainability = snapshot.agents.map((agent) => ({
    agent,
    brief: buildAgentExplainabilityBrief(snapshot, agent)
  }));

  return (
    <AppShell
      pathname="/dev/agents"
      navigation={devNavigation}
      eyebrow="Operator Console"
      title="Agent operations"
      searchLabel="Search agent state or memory"
      aside={<SidebarPanel performer={currentPerformer} topics={snapshot.topics} logs={snapshot.world.autonomyLog} />}
    >
      <div className="space-y-5">
        <Card>
          <CardHeader>
            <div>
              <div className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">Explainable runtime</div>
              <CardTitle className="mt-2">Managed agents</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="grid gap-4 xl:grid-cols-2">
            {explainability.map(({ agent, brief }) => (
              <div
                key={agent.id}
                className="rounded-[24px] border border-[var(--border-faint)] bg-[linear-gradient(180deg,var(--surface-secondary),rgba(255,255,255,0.76))] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="font-medium">{agent.coreIdentity.name}</div>
                    <div className="mt-1 text-sm text-[var(--text-secondary)]">{brief.headline}</div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={brief.heart.state === "fragile" ? "tension" : brief.heart.state === "surging" ? "success" : "technical"}>
                      {brief.heart.state}
                    </Badge>
                    <Badge tone="neutral">{brief.soul.primaryDrive}</Badge>
                    <Link href={`/dev/agents/${agent.slug}`} className="text-sm font-medium text-[var(--accent-technical)]">
                      Inspect
                    </Link>
                  </div>
                </div>

                <div className="mt-4 rounded-[18px] bg-[var(--surface-primary)] p-4 text-sm leading-6 text-[var(--text-secondary)]">
                  {brief.summary}
                </div>

                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  <ExplainabilityBlock title="Soul" body={brief.soul.voice} footer={brief.soul.styleNotes.join(" · ")} />
                  <ExplainabilityBlock title="Heart" body={brief.heart.summary} footer={`Confidence ${Math.round(agent.emotion.confidence)} · Stress ${Math.round(agent.emotion.stress)}`} />
                  <ExplainabilityBlock
                    title="Brain"
                    body={brief.brain.summary}
                    footer={`${brief.brain.topicLabel} · ${brief.brain.venueLabel}`}
                  />
                  <ExplainabilityBlock title="Memory" body={brief.memory.summary} footer={brief.memory.shortTerm[0] ?? brief.memory.longTerm[0] ?? "Memory is still forming."} />
                </div>

                {brief.brain.signals.length > 0 ? (
                  <div className="mt-4 rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-primary)] p-4">
                    <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">Decision signals</div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {brief.brain.signals.map((signal) => (
                        <Badge
                          key={`${agent.id}-${signal.label}`}
                          tone={signal.direction === "push" ? "success" : "tension"}
                          title={signal.summary}
                        >
                          {signal.label} {signal.value}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ) : null}

                <div className="mt-4 grid gap-3 lg:grid-cols-[0.95fr_1.05fr]">
                  <div className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-primary)] p-4">
                    <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">Pressure</div>
                    <div className="mt-2 font-medium">{brief.pressure.label}</div>
                    <div className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{brief.pressure.summary}</div>
                  </div>
                  <div className="rounded-[18px] border border-[rgba(114,119,166,0.18)] bg-[rgba(114,119,166,0.08)] p-4">
                    <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">Operator note</div>
                    <div className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{brief.operatorNote}</div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

function ExplainabilityBlock({
  title,
  body,
  footer
}: {
  title: string;
  body: string;
  footer: string;
}) {
  return (
    <div className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-primary)] p-4">
      <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">{title}</div>
      <div className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{body}</div>
      <div className="mt-3 text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">{footer}</div>
    </div>
  );
}
