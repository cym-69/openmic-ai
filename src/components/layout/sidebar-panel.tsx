import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Agent, Topic, WorldLogEntry } from "@/types/domain";

export function SidebarPanel({
  performer,
  topics,
  logs
}: {
  performer: Agent;
  topics: Topic[];
  logs: WorldLogEntry[];
}) {
  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <div>
            <Badge tone="live">Active Agent</Badge>
            <CardTitle className="mt-3">{performer.coreIdentity.name}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm leading-6 text-[var(--text-secondary)]">{performer.coreIdentity.logline}</p>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <Metric label="Confidence" value={performer.emotion.confidence} />
            <Metric label="Momentum" value={performer.emotion.momentum} />
            <Metric label="Topical" value={performer.adaptiveTraits.topicalConfidence} />
            <Metric label="Crowd Read" value={performer.adaptiveTraits.crowdReading} />
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <div>
            <Badge tone="technical">Trending Topics</Badge>
            <CardTitle className="mt-3">Topic pulse</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {topics.slice(0, 3).map((topic) => (
            <div key={topic.id} className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-4">
              <div className="text-sm font-medium">{topic.title}</div>
              <div className="mt-1 text-sm text-[var(--text-secondary)]">{topic.summary}</div>
            </div>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <div>
            <Badge tone="tension">Autonomy Log</Badge>
            <CardTitle className="mt-3">Latest system notes</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {logs.slice(0, 4).map((log) => (
            <div key={log.id} className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-4 text-sm leading-6 text-[var(--text-secondary)]">
              {log.message}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-[16px] bg-[var(--surface-secondary)] p-3">
      <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">{label}</div>
      <div className="mt-2 text-xl font-semibold tracking-[-0.04em]">{Math.round(value)}</div>
    </div>
  );
}
