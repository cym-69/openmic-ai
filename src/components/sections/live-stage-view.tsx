"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  createInitialPlayback,
  deriveLiveStageFrame,
  getNextPlaybackState
} from "@/lib/live-stage/runtime";
import { cn } from "@/lib/utils";
import type { LivePerformanceState } from "@/types/domain";

export function LiveStageView({
  state,
  className
}: {
  state: LivePerformanceState;
  className?: string;
}) {
  const [playback, setPlayback] = useState(() => createInitialPlayback(state));

  useEffect(() => {
    setPlayback(createInitialPlayback(state));
  }, [state]);

  const frame = deriveLiveStageFrame(state, playback);
  const activeBeat = frame.activeBeat;

  useEffect(() => {
    if (frame.nextAdvanceMs === null) {
      return;
    }

    const timeout = window.setTimeout(
      () => {
        setPlayback((current) => getNextPlaybackState(state, current, "advance"));
      },
      frame.nextAdvanceMs
    );

    return () => window.clearTimeout(timeout);
  }, [frame.nextAdvanceMs, state]);

  const spotlightOpacity =
    frame.performer.spotlight.opacity;
  const spotlightHue =
    frame.performer.spotlight.paletteKey === "cool"
      ? "rgba(160, 188, 214, 0.22)"
      : frame.performer.spotlight.paletteKey === "warm"
        ? "rgba(231, 198, 163, 0.48)"
        : "rgba(231, 198, 163, 0.34)";

  return (
    <section
        className={cn(
          "overflow-hidden rounded-[34px] border border-[var(--border-soft)] bg-[linear-gradient(180deg,#201410_0%,#2d1c17_24%,#f3eee8_24%,#f7f3ef_100%)] shadow-[var(--shadow-shell)]",
          className
        )}
    >
      <p className="sr-only" aria-live="polite" data-testid="stage-live-text">
        {frame.currentLine}
      </p>
      <div className="border-b border-[rgba(255,255,255,0.08)] bg-[rgba(24,15,12,0.76)] px-5 py-4 text-white backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Badge tone="live" className="bg-[rgba(231,198,163,0.16)] text-[var(--accent-glow)]">
              Live stage
            </Badge>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Badge tone={frame.status === "playing" ? "success" : "technical"}>
                {frame.status === "playing" ? "Show mode" : "Paused"}
              </Badge>
              <Badge tone="neutral" className="tabular-nums" data-testid="active-beat-indicator">
                {frame.beatLabel}
              </Badge>
            </div>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em]">{state.performer.name}</h2>
            <p className="mt-1 text-sm text-[rgba(255,248,241,0.7)]">{state.performer.archetype}</p>
            {state.world.specialEventNight ? (
              <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-[rgba(255,248,241,0.5)]">
                {state.world.specialEventNight}
              </p>
            ) : null}
          </div>
          <div className="space-y-3">
            <div className="grid gap-2 text-right text-sm text-[rgba(255,248,241,0.82)] sm:grid-cols-2 sm:text-left">
              <MetaPill label="Topic" value={state.topic.title} />
              <MetaPill label="Venue" value={state.venue.name} />
              <MetaPill label="Tick" value={`#${state.tick}`} />
              <MetaPill label="Score" value={Math.round(state.learning.finalScore).toString()} />
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              <Button
                type="button"
                size="sm"
                variant={frame.status === "playing" ? "secondary" : "primary"}
                className="border-white/10 bg-[rgba(255,248,241,0.08)] text-white hover:bg-[rgba(255,248,241,0.14)]"
                onClick={() => setPlayback((current) => getNextPlaybackState(state, current, "toggle"))}
              >
                {frame.primaryAction === "pause" ? "Pause" : frame.primaryAction === "replay" ? "Replay" : "Play"}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="text-[rgba(255,248,241,0.78)] hover:bg-[rgba(255,248,241,0.08)] hover:text-white disabled:text-[rgba(255,248,241,0.28)]"
                disabled={!frame.canPrevious}
                onClick={() => setPlayback((current) => getNextPlaybackState(state, current, "previous"))}
              >
                Previous
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="text-[rgba(255,248,241,0.78)] hover:bg-[rgba(255,248,241,0.08)] hover:text-white disabled:text-[rgba(255,248,241,0.28)]"
                disabled={!frame.canNext}
                onClick={() => setPlayback((current) => getNextPlaybackState(state, current, "next"))}
              >
                Next
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="text-[rgba(255,248,241,0.78)] hover:bg-[rgba(255,248,241,0.08)] hover:text-white"
                onClick={() => setPlayback((current) => getNextPlaybackState(state, current, "restart"))}
              >
                Restart set
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-0 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="relative min-h-[560px] overflow-hidden bg-[radial-gradient(circle_at_top,rgba(231,198,163,0.26),transparent_26%),linear-gradient(180deg,#2c1b16_0%,#1f1310_46%,#100b09_100%)] px-6 pb-6 pt-5 text-white">
          <StageGlow spotlightOpacity={spotlightOpacity} spotlightHue={spotlightHue} />
          <div className="relative z-10 flex h-full flex-col">
            <div className="flex items-start justify-between gap-4">
              <div className="max-w-xl">
                <div className="text-[11px] uppercase tracking-[0.14em] text-[rgba(255,248,241,0.55)]">Current line</div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeBeat?.id ?? "fallback-line"}
                    data-testid="stage-current-line"
                    className="mt-2 text-lg leading-8 text-[rgba(255,248,241,0.9)]"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {frame.currentLine}
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="rounded-[18px] border border-[rgba(255,255,255,0.1)] bg-[rgba(255,248,241,0.08)] px-4 py-3 text-right">
                <div className="text-[11px] uppercase tracking-[0.08em] text-[rgba(255,248,241,0.55)]">Dominant reaction</div>
                <div className="mt-1 text-lg font-medium">{activeBeat?.dominantReaction ?? "flat"}</div>
              </div>
            </div>

            <div className="relative flex min-h-[420px] flex-1 items-end justify-center py-10">
              <div className="absolute inset-x-10 bottom-4 h-40 rounded-full bg-[radial-gradient(circle,rgba(231,198,163,0.3),transparent_68%)] blur-3xl" />
              <motion.div
                className="relative flex flex-col items-center"
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
                  <Badge
                    tone={
                      frame.performer.expression === "hit"
                        ? "success"
                        : frame.performer.expression === "strained"
                          ? "tension"
                          : "technical"
                    }
                  >
                    {frame.performer.expression}
                  </Badge>
                  <Badge tone="neutral">{frame.performer.posture}</Badge>
                </div>
                <motion.div
                  aria-label={`${state.performer.name} on stage`}
                  data-testid="performer-expression"
                  data-expression={frame.performer.expression}
                  data-posture={frame.performer.posture}
                  className="relative"
                  animate={{
                    y: [-2, -(frame.performer.motion.lift + getPostureLift(frame.performer.posture)), -2],
                    x: [0, frame.performer.motion.driftX, 0],
                    rotate: [-0.4, frame.performer.motion.rotate, -0.4],
                    scale: frame.performer.motion.scale
                  }}
                  transition={{
                    duration: frame.performer.motion.cycleMs / 1000,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut"
                  }}
                >
                  <div className="absolute inset-x-[-52px] top-0 h-44 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.12),transparent_62%)] blur-2xl" />
                  <div className="absolute bottom-[-22px] left-1/2 h-10 w-40 -translate-x-1/2 rounded-full bg-black/40 blur-xl" />
                  <div className="relative z-10">
                    <div className="absolute left-1/2 top-10 h-36 w-2 -translate-x-1/2 rounded-full bg-[linear-gradient(180deg,rgba(255,248,241,0.35),rgba(255,248,241,0.02))]" />
                    <div className="absolute left-1/2 top-18 h-2 w-10 -translate-x-1/2 rounded-full bg-[rgba(255,248,241,0.2)]" />
                    <div className="relative mx-auto h-40 w-40">
                      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_28%,rgba(255,248,241,0.28),rgba(231,198,163,0.22)_30%,rgba(85,55,49,0.95)_72%)] shadow-[0_30px_60px_rgba(0,0,0,0.32)]" />
                      <div
                        className={cn(
                          "absolute inset-x-10 top-10 h-18 bg-[linear-gradient(180deg,#f3d9b8_0%,#b77959_52%,#5b342b_100%)]",
                          frame.performer.posture === "turn" ? "rounded-[40%_48%_42%_38%]" : "rounded-[44%_44%_40%_40%]"
                        )}
                      />
                      <div className="absolute left-1/2 top-6 h-10 w-20 -translate-x-1/2 rounded-[50%_50%_44%_44%] bg-[linear-gradient(180deg,#f4d4af_0%,#d29a72_58%,#764938_100%)] shadow-[inset_0_-6px_14px_rgba(0,0,0,0.16)]" />
                      <div className="absolute left-1/2 top-[2.55rem] flex w-12 -translate-x-1/2 items-center justify-between">
                        <div
                          className={cn(
                            "h-1.5 w-3 rounded-full bg-[#2f1f19] transition-all",
                            frame.performer.expression === "hit"
                              ? "translate-y-[-1px]"
                              : frame.performer.expression === "strained"
                                ? "scale-y-75"
                                : ""
                          )}
                        />
                        <div
                          className={cn(
                            "h-1.5 w-3 rounded-full bg-[#2f1f19] transition-all",
                            frame.performer.expression === "hit"
                              ? "translate-y-[-1px]"
                              : frame.performer.expression === "strained"
                                ? "scale-y-75"
                                : ""
                          )}
                        />
                      </div>
                      <div
                        className={cn(
                          "absolute left-1/2 top-[3.35rem] -translate-x-1/2 bg-[rgba(47,31,25,0.9)] transition-all",
                          frame.performer.expression === "hit"
                            ? "h-2.5 w-7 rounded-[0_0_18px_18px]"
                            : frame.performer.expression === "strained"
                              ? "h-1.5 w-7 rounded-full"
                              : "h-2 w-5 rounded-[0_0_12px_12px]"
                        )}
                      />
                      <div className="absolute left-1/2 top-16 h-6 w-[6.5rem] -translate-x-1/2 rounded-[18px] bg-[linear-gradient(180deg,#2f1f19_0%,#120c0a_100%)]" />
                      <div className="absolute left-1/2 top-[4.5rem] h-20 w-[7rem] -translate-x-1/2 rounded-[30px_30px_24px_24px] bg-[linear-gradient(180deg,#6b4a3d_0%,#3d2921_100%)] shadow-[0_20px_30px_rgba(0,0,0,0.24)]" />
                      <div className="absolute bottom-4 left-1/2 h-20 w-36 -translate-x-1/2 rounded-[44px_44px_28px_28px] bg-[linear-gradient(180deg,#a67a58_0%,#6a4735_48%,#33221c_100%)]" />
                      <div className="absolute bottom-0 left-1/2 h-12 w-44 -translate-x-1/2 rounded-[50%] bg-[rgba(0,0,0,0.26)] blur-sm" />
                      <div
                        className={cn(
                          "absolute left-1/2 top-[8.5rem] h-24 w-52 -translate-x-1/2 rounded-[54px] border border-[rgba(255,248,241,0.08)] bg-[linear-gradient(180deg,rgba(255,248,241,0.12),rgba(255,248,241,0.03))] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]",
                          frame.performer.posture === "punch"
                            ? "scale-x-[1.02]"
                            : frame.performer.posture === "turn"
                              ? "translate-x-[-54%]"
                              : ""
                        )}
                      />
                      <div className="absolute left-1/2 top-40 h-4 w-24 -translate-x-1/2 rounded-full bg-[rgba(0,0,0,0.3)] blur-sm" />
                    </div>
                  </div>
                </motion.div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeBeat?.id ?? "fallback-bubble"}
                    className="mt-6 max-w-xl rounded-[24px] border border-[rgba(255,255,255,0.08)] bg-[rgba(255,248,241,0.09)] px-5 py-4 text-center shadow-[0_18px_60px_rgba(0,0,0,0.18)]"
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] uppercase tracking-[0.12em] text-[rgba(255,248,241,0.55)]">
                      <span>{activeBeat?.phase ?? "setup"}</span>
                      <span>·</span>
                      <span>{activeBeat?.delivery.intent ?? "recovery"}</span>
                      <span>·</span>
                      <span>{state.strategy.tone}</span>
                    </div>
                    <div className="mt-3 text-xl leading-8 text-white">
                      {frame.currentLine}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>

            <div className="mt-4 flex items-end justify-center gap-2 px-3" data-testid="crowd-pulse-band">
              {frame.crowd.band.map((bar, index) => (
                <motion.div
                  key={`${bar.tone}-${index}`}
                  className="w-4 rounded-t-full"
                  animate={
                    frame.status === "playing"
                      ? {
                          height: [
                            `${Math.max(8, bar.height - bar.pulseDepth)}%`,
                            `${Math.min(100, bar.height + bar.pulseDepth)}%`,
                            `${bar.height}%`
                          ],
                          opacity: [Math.max(0.2, bar.opacity - 0.12), bar.opacity, Math.max(0.2, bar.opacity - 0.08)]
                        }
                      : {
                          height: `${bar.height}%`,
                          opacity: bar.opacity
                        }
                  }
                  transition={{
                    duration: frame.status === "playing" ? 1.6 : 0.28,
                    delay: frame.status === "playing" ? bar.delayMs / 1000 : index * 0.03,
                    repeat: frame.status === "playing" ? Number.POSITIVE_INFINITY : 0,
                    ease: "easeInOut"
                  }}
                  style={{
                    background:
                      bar.tone === "success" || bar.tone === "live"
                        ? "linear-gradient(180deg, rgba(231,198,163,0.95), rgba(213,159,101,0.35))"
                        : bar.tone === "tension"
                          ? "linear-gradient(180deg, rgba(201,124,115,0.92), rgba(201,124,115,0.22))"
                          : "linear-gradient(180deg, rgba(255,248,241,0.62), rgba(255,248,241,0.16))"
                  }}
                />
              ))}
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <SignalBar label="Confidence" value={frame.metrics.confidence} tone="live" />
              <SignalBar label="Stress" value={frame.metrics.stress} tone="tension" />
              <SignalBar label="Momentum" value={frame.metrics.momentum} tone="success" />
            </div>
          </div>
        </div>

        <aside className="border-t border-[var(--border-faint)] bg-[var(--surface-primary)] xl:border-l xl:border-t-0">
          <div className="space-y-5 p-5">
            <PanelBlock title="Feeling read" subtitle="Current emotional state">
              <div className="grid gap-3 sm:grid-cols-2">
                <SignalChip label="Morale" value={frame.metrics.morale} tone="success" />
                <SignalChip label="Confidence" value={frame.metrics.confidence} tone="live" />
                <SignalChip label="Stress" value={frame.metrics.stress} tone="tension" />
                <SignalChip label="Momentum" value={frame.metrics.momentum} tone="technical" />
              </div>
            </PanelBlock>

            <PanelBlock title="Room read" subtitle="Crowd and peer layer">
              <div className="space-y-3">
                <MetricRow label="Laugh rate" value={state.audience.laughRate} tone="success" />
                <MetricRow label="Heckle rate" value={state.audience.heckleRate} tone="tension" />
                <MetricRow label="Peer average" value={state.peerLayer.averageScore} tone="technical" />
                <MetricRow
                  label="Room pulse"
                  value={frame.metrics.currentPulse}
                  tone="live"
                />
              </div>
            </PanelBlock>

            <PanelBlock title="Beat note" subtitle="What the stage is saying now">
              <div className="rounded-[24px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    {activeBeat ? `Beat ${activeBeat.sequence}` : "No beat"}
                  </div>
                  {activeBeat ? <Badge tone="technical">{activeBeat.dominantReaction}</Badge> : null}
                </div>
                  <div className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                  {frame.currentLine}
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <MiniStat label="Tone" value={state.strategy.tone} />
                  <MiniStat label="Pacing" value={state.strategy.pacing} />
                  <MiniStat label="Intent" value={activeBeat?.delivery.intent ?? "setup"} />
                  <MiniStat label="Intensity" value={`${Math.round(activeBeat?.delivery.intensity ?? 0)}`} />
                </div>
                {activeBeat?.explainability.reasons.length ? (
                  <div className="mt-4 rounded-[18px] bg-[var(--surface-primary)] px-4 py-3">
                    <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                      {activeBeat.explainability.headline}
                    </div>
                    <div className="mt-3 space-y-2 text-sm leading-6 text-[var(--text-secondary)]">
                      {activeBeat.explainability.reasons.map((reason) => (
                        <p key={reason}>{reason}</p>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </PanelBlock>

            <PanelBlock title="Social aftershock" subtitle="How the room and peers changed the story">
              <div
                className={cn(
                  "space-y-3 rounded-[24px] p-1 transition-shadow",
                  frame.social.aftershockTone === "success"
                    ? "shadow-[0_0_0_1px_rgba(143,174,141,0.28),0_12px_28px_rgba(143,174,141,0.08)]"
                    : frame.social.aftershockTone === "tension"
                      ? "shadow-[0_0_0_1px_rgba(201,124,115,0.28),0_12px_28px_rgba(201,124,115,0.08)]"
                      : ""
                )}
              >
                {state.stage.socialFocus ? (
                  <div className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] px-4 py-3 text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">
                    {frame.social.hasMajorSwing ? "Major swing" : "Social focus"}: {state.stage.socialFocus.summary}
                  </div>
                ) : null}
                {state.peerLayer.relationshipDeltas.length === 0 ? (
                  <div className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-4 text-sm leading-6 text-[var(--text-secondary)]">
                    This set landed without a major social swing yet.
                  </div>
                ) : (
                  state.peerLayer.relationshipDeltas.map((delta) => (
                    <div key={`${delta.agentId}-${delta.targetAgentId}`} className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-sm font-medium text-[var(--text-primary)]">{delta.cause.replace("-", " ")}</div>
                        <Badge tone={delta.respectDelta >= 0 ? "success" : "tension"}>
                          Respect {delta.respectDelta >= 0 ? "+" : ""}
                          {delta.respectDelta.toFixed(1)}
                        </Badge>
                      </div>
                      <div className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{delta.summary}</div>
                      <div className="mt-3 text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                        Rivalry {delta.rivalryDelta >= 0 ? "+" : ""}
                        {delta.rivalryDelta.toFixed(1)}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </PanelBlock>
          </div>
        </aside>
      </div>

      <div className="border-t border-[var(--border-faint)] bg-[var(--surface-secondary)] px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">Beat progression</div>
            <div className="mt-1 text-sm text-[var(--text-secondary)]">
              {state.beats.length} beats, {state.learning.outcome}, {Math.round(state.learning.finalScore)} score
            </div>
          </div>
          <div className="text-sm text-[var(--text-secondary)]">{state.learning.learningSummary}</div>
        </div>
        <div className="mt-4 grid gap-3 lg:grid-cols-3">
          {state.beats.map((beat, index) => {
            const isActive = index === frame.activeBeatIndex;
            return (
              <motion.button
                key={beat.id}
                type="button"
                aria-label={`Select beat ${beat.sequence}`}
                aria-pressed={isActive}
                className={cn(
                  "rounded-[22px] border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[rgba(114,119,166,0.12)]",
                  isActive
                    ? "border-[rgba(213,159,101,0.55)] bg-[rgba(255,248,241,0.9)] shadow-[0_18px_30px_rgba(31,27,24,0.08)]"
                    : "border-[var(--border-faint)] bg-[var(--surface-primary)]"
                )}
                onClick={() => {
                  setPlayback((current) => getNextPlaybackState(state, current, { type: "select", index }));
                }}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.28 }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                    Beat {beat.sequence}
                  </div>
                  <Badge tone={isActive ? "live" : "neutral"}>{beat.phase}</Badge>
                </div>
                <div className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">{beat.text}</div>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                    <span>Delivery</span>
                    <span>
                      {beat.delivery.intent} · {beat.delivery.confidence}
                    </span>
                  </div>
                  <Progress value={beat.reactionScore} tone={isActive ? "live" : "technical"} />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function StageGlow({
  spotlightOpacity,
  spotlightHue
}: {
  spotlightOpacity: number;
  spotlightHue: string;
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div
        className="absolute left-[-12%] top-[-8%] h-72 w-72 rounded-full blur-3xl"
        style={{ background: spotlightHue, opacity: spotlightOpacity }}
      />
      <div className="absolute right-[-6%] top-20 h-64 w-64 rounded-full bg-[rgba(201,124,115,0.1)] blur-3xl" />
      <div className="absolute inset-x-14 top-24 h-px bg-[linear-gradient(90deg,transparent,rgba(255,248,241,0.16),transparent)]" />
      <div className="absolute inset-x-16 bottom-20 h-px bg-[linear-gradient(90deg,transparent,rgba(255,248,241,0.08),transparent)]" />
      <div className="absolute left-8 top-10 h-[1px] w-[calc(100%-4rem)] bg-[linear-gradient(90deg,transparent,rgba(255,248,241,0.08),transparent)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.34))]" />
    </div>
  );
}

function getPostureLift(intent: LivePerformanceState["beats"][number]["delivery"]["intent"]) {
  if (intent === "punch") return 6;
  if (intent === "turn") return 3;
  if (intent === "recovery") return 1;
  return 0;
}

function PanelBlock({
  title,
  subtitle,
  children
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-3">
      <div>
        <div className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">{title}</div>
        <div className="mt-1 text-sm text-[var(--text-secondary)]">{subtitle}</div>
      </div>
      {children}
    </div>
  );
}

function MetricRow({
  label,
  value,
  tone
}: {
  label: string;
  value: number;
  tone: "live" | "success" | "tension" | "technical";
}) {
  return (
    <div className="space-y-2 rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-3">
      <div className="flex items-center justify-between text-sm text-[var(--text-secondary)]">
        <span>{label}</span>
        <span>{Math.round(value)}</span>
      </div>
      <Progress value={value} tone={tone} />
    </div>
  );
}

function SignalBar({
  label,
  value,
  tone
}: {
  label: string;
  value: number;
  tone: "live" | "success" | "tension";
}) {
  return (
    <div className="rounded-[18px] border border-[rgba(255,255,255,0.08)] bg-[rgba(255,248,241,0.08)] p-4">
      <div className="flex items-center justify-between text-sm">
        <span>{label}</span>
        <span>{Math.round(value)}</span>
      </div>
      <div className="mt-3">
        <Progress value={value} tone={tone} />
      </div>
    </div>
  );
}

function SignalChip({
  label,
  value,
  tone
}: {
  label: string;
  value: number;
  tone: "live" | "success" | "tension" | "technical";
}) {
  return (
    <div className="rounded-[18px] border border-[var(--border-faint)] bg-[var(--surface-secondary)] p-3">
      <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">{label}</div>
      <div className="mt-2 text-xl font-semibold tracking-[-0.04em]">{Math.round(value)}</div>
      <div className="mt-3">
        <Progress value={value} tone={tone} />
      </div>
    </div>
  );
}

function MiniStat({
  label,
  value
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[16px] bg-[var(--surface-primary)] px-3 py-2">
      <div className="text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">{label}</div>
      <div className="mt-1 text-sm font-medium text-[var(--text-primary)]">{value}</div>
    </div>
  );
}

function MetaPill({
  label,
  value
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[16px] bg-[rgba(255,248,241,0.08)] px-3 py-2">
      <div className="text-[10px] uppercase tracking-[0.1em] text-[rgba(255,248,241,0.55)]">{label}</div>
      <div className="mt-1 text-sm font-medium text-white">{value}</div>
    </div>
  );
}
