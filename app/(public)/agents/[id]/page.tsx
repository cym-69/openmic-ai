import { notFound } from "next/navigation";
import { AppShell, publicNavigation } from "@/components/layout/app-shell";
import { SidebarPanel } from "@/components/layout/sidebar-panel";
import { AgentProfileSections } from "@/components/sections/agent-profile-sections";
import { getClubSnapshot } from "@/server/services/club-service";

export default async function AgentPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { snapshot, currentPerformer } = await getClubSnapshot();
  const agent = snapshot.agents.find((item) => item.slug === id);

  if (!agent) {
    notFound();
  }

  return (
    <AppShell
      pathname={`/agents/${id}`}
      navigation={publicNavigation}
      aside={<SidebarPanel performer={currentPerformer} topics={snapshot.topics} logs={snapshot.world.autonomyLog} />}
    >
      <AgentProfileSections agent={agent} snapshot={snapshot} />
    </AppShell>
  );
}
