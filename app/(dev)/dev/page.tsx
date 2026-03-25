import { AppShell, devNavigation } from "@/components/layout/app-shell";
import { SidebarPanel } from "@/components/layout/sidebar-panel";
import { ControlGrid } from "@/components/sections/control-grid";
import { getDevClubSnapshot } from "@/server/services/dev-club-service";

export default async function DevPage() {
  const { snapshot, currentPerformer, currentRun, persistence, queuedAgents } = await getDevClubSnapshot();

  return (
    <AppShell
      pathname="/dev"
      navigation={devNavigation}
      eyebrow="Operator Console"
      title="Developer and simulation control"
      searchLabel="Search agents, runs, or config"
      aside={<SidebarPanel performer={currentPerformer} topics={snapshot.topics} logs={snapshot.world.autonomyLog} />}
    >
      <ControlGrid snapshot={snapshot} queuedAgents={queuedAgents} currentRun={currentRun} persistence={persistence} />
    </AppShell>
  );
}
