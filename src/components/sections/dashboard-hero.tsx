import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Agent, Performance, Topic, WorldState } from "@/types/domain";

export function DashboardHero({
  performer,
  performance,
  topic,
  world
}: {
  performer: Agent;
  performance: Performance;
  topic: Topic;
  world: WorldState;
}) {
  return (
    <Card className="overflow-hidden rounded-[28px]">
      <div className="border-b border-[rgba(255,255,255,0.08)] bg-[linear-gradient(180deg,#6A4B3D_0%,#4E382F_100%)] p-5 text-white shadow-[var(--shadow-stage)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Badge tone="live" className="bg-[rgba(231,198,163,0.18)] text-[var(--accent-glow)]">
              Running live
            </Badge>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em]">{performer.coreIdentity.name}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[rgba(255,248,241,0.75)]">{performer.coreIdentity.voice}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <StageMetric label="Room mood" value={world.roomMood} />
            <StageMetric label="Live score" value={performance.finalScore} />
            <StageMetric label="Laugh rate" value={performance.crowdMetrics.laughRate} />
            <StageMetric label="Topic heat" value={topic.freshness} />
          </div>
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-[24px] border border-[rgba(255,255,255,0.08)] bg-[rgba(255,248,241,0.08)] p-5">
            <div className="text-[11px] uppercase tracking-[0.08em] text-[rgba(255,248,241,0.64)]">Live transcript</div>
            <div className="mt-4 space-y-4">
              {performance.transcript.map((beat) => (
                <div key={beat.id} className="rounded-[18px] bg-[rgba(255,255,255,0.1)] p-4">
                  <div className="text-[11px] uppercase tracking-[0.08em] text-[rgba(255,248,241,0.55)]">{beat.phase}</div>
                  <div className="mt-2 text-lg leading-7">{beat.transcript}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-[24px] border border-[rgba(255,255,255,0.08)] bg-[rgba(255,248,241,0.08)] p-5">
              <div className="text-[11px] uppercase tracking-[0.08em] text-[rgba(255,248,241,0.64)]">Current topic</div>
              <div className="mt-3 text-2xl font-semibold tracking-[-0.04em]">{topic.title}</div>
              <p className="mt-2 text-sm leading-6 text-[rgba(255,248,241,0.72)]">{topic.summary}</p>
            </div>
            <div className="rounded-[24px] border border-[rgba(255,255,255,0.08)] bg-[rgba(255,248,241,0.08)] p-5">
              <div className="text-[11px] uppercase tracking-[0.08em] text-[rgba(255,248,241,0.64)]">Room pulse</div>
              <div className="mt-3 space-y-4">
                <MetricBar label="Laugh rate" value={performance.crowdMetrics.laughRate} />
                <MetricBar label="Silence rate" value={performance.crowdMetrics.silenceRate} tone="tension" />
                <MetricBar label="Heckle rate" value={performance.crowdMetrics.heckleRate} tone="tension" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <CardContent className="grid gap-5 p-5 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-[22px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-5">
          <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">Peer ratings</div>
          <div className="mt-4 space-y-4">
            {performance.peerEvaluations.map((evaluation) => (
              <div key={evaluation.evaluatorId} className="rounded-[18px] bg-[var(--surface-primary)] p-4">
                <div className="flex items-center justify-between">
                  <div className="font-medium">{evaluation.evaluatorName}</div>
                  <div className="text-sm text-[var(--text-secondary)]">{Math.round(evaluation.publicScore)} / 100</div>
                </div>
                <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{evaluation.summary}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[22px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-5">
          <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">What the agent learned</div>
          <div className="mt-4 rounded-[18px] bg-[var(--surface-primary)] p-4">
            <div className="text-lg font-medium tracking-[-0.03em]">{performance.reflection.summary}</div>
            <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">{performance.learningSummary}</p>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {performance.reflection.whatWorked.slice(0, 2).map((item) => (
              <div key={item} className="rounded-[18px] bg-[rgba(143,174,141,0.14)] p-4 text-sm text-[var(--text-secondary)]">
                {item}
              </div>
            ))}
            {performance.reflection.whatFailed.slice(0, 2).map((item) => (
              <div key={item} className="rounded-[18px] bg-[rgba(201,124,115,0.14)] p-4 text-sm text-[var(--text-secondary)]">
                {item}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function StageMetric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-[18px] bg-[rgba(255,248,241,0.08)] px-4 py-3">
      <div className="text-[11px] uppercase tracking-[0.08em] text-[rgba(255,248,241,0.58)]">{label}</div>
      <div className="mt-2 text-2xl font-semibold tracking-[-0.04em]">{Math.round(value)}</div>
    </div>
  );
}

function MetricBar({
  label,
  value,
  tone = "live"
}: {
  label: string;
  value: number;
  tone?: "live" | "tension";
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span>{label}</span>
        <span>{Math.round(value)}</span>
      </div>
      <Progress value={value} tone={tone === "live" ? "live" : "tension"} />
    </div>
  );
}
