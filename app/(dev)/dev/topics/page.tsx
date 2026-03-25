import { AppShell, devNavigation } from "@/components/layout/app-shell";
import { SidebarPanel } from "@/components/layout/sidebar-panel";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDevClubSnapshot } from "@/server/services/dev-club-service";

export default async function DevTopicsPage() {
  const { snapshot, currentPerformer } = await getDevClubSnapshot();

  const topicRows = snapshot.topics.map((topic) => {
    const beliefHits = snapshot.agentBeliefs.filter((belief) => belief.beliefType === "topic" && belief.beliefSubject === topic.title);
    const performanceHits = snapshot.performances.filter((performance) => performance.topicId === topic.id);
    const averageScore =
      performanceHits.length === 0
        ? 0
        : performanceHits.reduce((total, performance) => total + performance.finalScore, 0) / performanceHits.length;

    return {
      topic,
      beliefHits,
      averageScore
    };
  });

  return (
    <AppShell
      pathname="/dev/topics"
      navigation={devNavigation}
      eyebrow="Operator Console"
      title="Topic operations"
      searchLabel="Search topic pressure, fatigue, or belief impact"
      aside={<SidebarPanel performer={currentPerformer} topics={snapshot.topics} logs={snapshot.world.autonomyLog} />}
    >
      <div className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>Topic pressure board</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {topicRows.map(({ topic, beliefHits, averageScore }) => (
              <div key={topic.id} className="rounded-[22px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="font-medium">{topic.title}</div>
                    <div className="mt-1 text-sm text-[var(--text-secondary)]">{topic.summary}</div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge tone="technical">Freshness {Math.round(topic.freshness)}</Badge>
                    <Badge tone="tension">Fatigue {Math.round(topic.fatigue)}</Badge>
                    <Badge tone="success">Beliefs {beliefHits.length}</Badge>
                  </div>
                </div>
                <div className="mt-4 grid gap-3 md:grid-cols-3">
                  <MiniMetric label="Avg score" value={Math.round(averageScore)} />
                  <MiniMetric label="Controversy" value={Math.round(topic.controversy)} />
                  <MiniMetric label="Region" value={topic.region} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

function MiniMetric({
  label,
  value
}: {
  label: string;
  value: number | string;
}) {
  return (
    <div className="rounded-[18px] bg-[var(--surface-primary)] p-4">
      <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">{label}</div>
      <div className="mt-2 text-lg font-semibold tracking-[-0.04em]">{value}</div>
    </div>
  );
}
