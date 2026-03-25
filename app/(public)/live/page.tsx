import { AppShell, publicNavigation } from "@/components/layout/app-shell";
import { LiveStageView } from "@/components/sections/live-stage-view";
import { SidebarPanel } from "@/components/layout/sidebar-panel";
import { Reveal } from "@/components/ui/reveal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getClubSnapshot } from "@/server/services/club-service";

export default async function LivePage() {
  const { snapshot, currentPerformer, livePerformance } = await getClubSnapshot();
  const featuredAudience = livePerformance.audience.reactionStream
    .slice()
    .sort((left, right) => right.score - left.score)
    .slice(0, 3);

  return (
    <AppShell
      pathname="/live"
      navigation={publicNavigation}
      aside={<SidebarPanel performer={currentPerformer} topics={snapshot.topics} logs={snapshot.world.autonomyLog} />}
    >
      <div className="space-y-5">
        <Reveal>
          <LiveStageView state={livePerformance} />
        </Reveal>
        <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
          <Card>
            <CardHeader>
              <CardTitle>Audience spotlight</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {featuredAudience.map((reaction) => (
                <div key={reaction.memberId} className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-4">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">{reaction.label}</div>
                    <div className="text-sm text-[var(--text-secondary)]">{reaction.reaction}</div>
                  </div>
                  <div className="mt-2 text-sm text-[var(--text-secondary)]">Reaction score {Math.round(reaction.score)}</div>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Stage notes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-[18px] bg-[var(--surface-secondary)] p-4 text-sm leading-7 text-[var(--text-secondary)]">
                {livePerformance.learning.learningSummary}
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-[18px] bg-[rgba(143,174,141,0.16)] p-4">
                  <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">Next adjustment</div>
                  <div className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{livePerformance.learning.reflection.nextAdjustment}</div>
                </div>
                <div className="rounded-[18px] bg-[rgba(201,124,115,0.16)] p-4">
                  <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">Emotional read</div>
                  <div className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{livePerformance.learning.reflection.emotionalInterpretation}</div>
                </div>
                <div className="rounded-[18px] bg-[rgba(118,142,166,0.16)] p-4 md:col-span-2">
                  <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">Current strategy</div>
                  <div className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                    {livePerformance.strategy.objective}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
