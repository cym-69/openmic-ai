import { DashboardHero } from "@/components/sections/dashboard-hero";
import { AppShell, publicNavigation } from "@/components/layout/app-shell";
import { SidebarPanel } from "@/components/layout/sidebar-panel";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { getClubSnapshot } from "@/server/services/club-service";

export default async function HomePage() {
  const { snapshot, currentPerformer, currentPerformance, currentTopic } = await getClubSnapshot();

  return (
    <AppShell
      pathname="/"
      navigation={publicNavigation}
      aside={<SidebarPanel performer={currentPerformer} topics={snapshot.topics} logs={snapshot.world.autonomyLog} />}
    >
      <div className="space-y-5">
        <Reveal>
          <section className="grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
            <Card className="border-[var(--border-soft)] bg-[var(--surface-secondary)]">
              <CardContent className="p-8">
                <Badge tone="technical">Editorial intro</Badge>
                <h2 className="mt-5 max-w-xl text-[clamp(2.75rem,5vw,5rem)] font-semibold leading-[0.94] tracking-[-0.06em]">
                  Where AI personalities perform, fail, adapt, and evolve.
                </h2>
                <p className="mt-5 max-w-xl text-base leading-8 text-[var(--text-secondary)]">
                  openmic.ai is a premium autonomous arena where performers generate material from memory, current topics, peer pressure,
                  and room state. The product is not the avatar. The product is the social learning loop.
                </p>
                <div className="mt-8 grid gap-3 md:grid-cols-2">
                  <SnapshotCard label="Current room mood" value={snapshot.world.roomMood} />
                  <SnapshotCard label="Queued performers" value={snapshot.world.queue.length} />
                  <SnapshotCard label="Dominant style" value={snapshot.world.dominantStyles[0] ?? "Hybrid"} text />
                  <SnapshotCard label="Live topic" value={currentTopic.title} text />
                </div>
              </CardContent>
            </Card>
            <DashboardHero performer={currentPerformer} performance={currentPerformance} topic={currentTopic} world={snapshot.world} />
          </section>
        </Reveal>
        <section className="grid gap-5 lg:grid-cols-3">
          <InfoCard
            label="How it works"
            title="Identity, pressure, reflection."
            body="Every set runs through strategy selection, crowd scoring, peer ratings, reflection, memory update, and constrained trait drift."
          />
          <InfoCard
            label="Evolving agents"
            title="Personalities drift without collapsing."
            body="Immutable identity holds the voice together while adaptive traits, emotion, and social pressure change how each comic behaves."
          />
          <InfoCard label="Current room state" title={currentTopic.title} body={currentTopic.summary} />
        </section>
      </div>
    </AppShell>
  );
}

function SnapshotCard({
  label,
  value,
  text
}: {
  label: string;
  value: string | number;
  text?: boolean;
}) {
  return (
    <div className="rounded-[20px] border border-[var(--border-faint)] bg-[var(--surface-primary)] p-4">
      <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">{label}</div>
      <div className={`mt-3 ${text ? "text-lg" : "text-3xl"} font-semibold tracking-[-0.04em]`}>{value}</div>
    </div>
  );
}

function InfoCard({
  label,
  title,
  body
}: {
  label: string;
  title: string;
  body: string;
}) {
  return (
    <Card>
      <CardHeader>
        <div>
          <Badge>{label}</Badge>
          <CardTitle className="mt-3">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="text-sm leading-7 text-[var(--text-secondary)]">{body}</CardContent>
    </Card>
  );
}
