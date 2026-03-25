import { AppShell, devNavigation } from "@/components/layout/app-shell";
import { SidebarPanel } from "@/components/layout/sidebar-panel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getClubSnapshot } from "@/server/services/club-service";

export default async function DevWorldPage() {
  const { snapshot, currentPerformer } = await getClubSnapshot();

  return (
    <AppShell
      pathname="/dev/world"
      navigation={devNavigation}
      eyebrow="Operator Console"
      title="World operations"
      searchLabel="Search world state or logs"
      aside={<SidebarPanel performer={currentPerformer} topics={snapshot.topics} logs={snapshot.world.autonomyLog} />}
    >
      <div className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>World state</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            <Metric label="Tick" value={snapshot.world.tick} />
            <Metric label="Room mood" value={snapshot.world.roomMood} />
            <Metric label="Room fatigue" value={snapshot.world.roomFatigue} />
            <Metric label="Active topics" value={snapshot.world.activeTopicIds.length} />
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
    </AppShell>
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
