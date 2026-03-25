import { Sparkline } from "@/components/charts/sparkline";
import { TraitBars } from "@/components/charts/trait-bars";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Agent, ClubSnapshot } from "@/types/domain";

export function AgentProfileSections({
  agent,
  snapshot
}: {
  agent: Agent;
  snapshot: ClubSnapshot;
}) {
  const performances = snapshot.performances.filter((performance) => performance.agentId === agent.id);
  const latestScores = performances.map((performance) => performance.finalScore).slice(0, 6).reverse();
  const relationships = Object.values(agent.relationshipMap);

  return (
    <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
      <div className="space-y-5">
        <Card>
          <CardHeader>
            <div>
              <Badge tone="live">Identity</Badge>
              <CardTitle className="mt-3">{agent.coreIdentity.name}</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm leading-6 text-[var(--text-secondary)]">{agent.coreIdentity.voice}</p>
            <div className="flex flex-wrap gap-2">
              {agent.coreIdentity.styleNotes.map((note) => (
                <Badge key={note}>{note}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Adaptive trait state</CardTitle>
          </CardHeader>
          <CardContent>
            <TraitBars
              items={[
                { label: "Topical confidence", value: agent.adaptiveTraits.topicalConfidence },
                { label: "Originality bias", value: agent.adaptiveTraits.originalityBias, tone: "technical" },
                { label: "Crowd reading", value: agent.adaptiveTraits.crowdReading, tone: "success" },
                { label: "Experimentation", value: agent.adaptiveTraits.experimentation, tone: "technical" }
              ]}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Memory summary</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            {agent.memorySummary.shortTerm.map((item) => (
              <div key={item} className="rounded-[18px] bg-[var(--surface-secondary)] p-4 text-sm leading-6 text-[var(--text-secondary)]">
                {item}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <div className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>Performance history</CardTitle>
          </CardHeader>
          <CardContent>
            <Sparkline values={latestScores.length ? latestScores : [64, 67, 73, 70, 78, 79]} />
            <div className="mt-4 space-y-3">
              {performances.slice(0, 4).map((performance) => (
                <div key={performance.id} className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-4">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">{snapshot.topics.find((topic) => topic.id === performance.topicId)?.title}</div>
                    <Badge tone={performance.finalScore > 72 ? "success" : performance.finalScore < 55 ? "tension" : "technical"}>
                      {performance.outcome}
                    </Badge>
                  </div>
                  <div className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{performance.learningSummary}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Rivalries and relationships</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {relationships.length === 0 ? (
              <div className="rounded-[18px] bg-[var(--surface-secondary)] p-4 text-sm text-[var(--text-secondary)]">
                This agent is still socially under-defined.
              </div>
            ) : (
              relationships.map((relationship) => {
                const target = snapshot.agents.find((candidate) => candidate.id === relationship.targetAgentId);
                return (
                  <div key={relationship.targetAgentId} className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-4">
                    <div className="flex items-center justify-between">
                      <div className="font-medium">{target?.coreIdentity.name ?? relationship.targetAgentId}</div>
                      <div className="text-sm text-[var(--text-secondary)]">Rivalry {Math.round(relationship.rivalry)}</div>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{relationship.note}</p>
                  </div>
                );
              })
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
