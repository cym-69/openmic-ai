import { clamp } from "@/lib/utils";
import type { LivePerformanceStageTone, LivePerformanceState } from "@/types/domain";

export interface LiveStagePlaybackState {
  activeBeatIndex: number;
  isPlaying: boolean;
}

export type LiveStageAction =
  | "advance"
  | "toggle"
  | "previous"
  | "next"
  | "restart"
  | { type: "select"; index: number };

export interface LiveStageFrame {
  status: "playing" | "paused" | "completed";
  primaryAction: "play" | "pause" | "replay";
  canPrevious: boolean;
  canNext: boolean;
  nextAdvanceMs: number | null;
  activeBeatIndex: number;
  beatLabel: string;
  currentLine: string;
  activeBeat: LivePerformanceState["beats"][number] | null;
  openingBeat: LivePerformanceState["beats"][number] | null;
  metrics: {
    confidence: number;
    stress: number;
    momentum: number;
    morale: number;
    roomPulse: number;
    currentPulse: number;
  };
  performer: {
    expression: LivePerformanceState["beats"][number]["stageCue"]["expression"];
    posture: LivePerformanceState["beats"][number]["delivery"]["intent"];
    motion: {
      lift: number;
      driftX: number;
      rotate: number;
      scale: number;
      cycleMs: number;
    };
    spotlight: {
      tone: LivePerformanceStageTone;
      opacity: number;
      paletteKey: "warm" | "soft" | "cool";
    };
  };
  crowd: {
    tone: LivePerformanceStageTone;
    band: Array<{
      tone: LivePerformanceStageTone;
      height: number;
      opacity: number;
      pulseDepth: number;
      delayMs: number;
    }>;
  };
  social: {
    aftershockTone: LivePerformanceStageTone;
    hasMajorSwing: boolean;
  };
}

export function createInitialPlayback(state: LivePerformanceState): LiveStagePlaybackState {
  return {
    activeBeatIndex: 0,
    isPlaying: state.beats.length > 1
  };
}

export function getPlaybackBeatDuration(
  beat: LivePerformanceState["beats"][number] | undefined,
  pacing: LivePerformanceState["strategy"]["pacing"]
) {
  const text = beat?.text ?? "";
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  const phaseBase =
    beat?.phase === "setup" ? 2300 : beat?.phase === "pause" ? 1500 : beat?.phase === "punchline" ? 2800 : 2200;
  const baseDuration = phaseBase + wordCount * 85;
  const pacingMultiplier = pacing === "fast" ? 0.78 : pacing === "slow" ? 1.18 : 1;

  return clamp(Math.round(baseDuration * pacingMultiplier), 1400, 4800);
}

export function getNextPlaybackState(
  state: LivePerformanceState,
  playback: LiveStagePlaybackState,
  action: LiveStageAction
): LiveStagePlaybackState {
  const lastBeatIndex = Math.max(0, state.beats.length - 1);
  const activeBeatIndex = clamp(playback.activeBeatIndex, 0, lastBeatIndex);

  if (action === "advance") {
    if (activeBeatIndex >= lastBeatIndex) {
      return { activeBeatIndex: lastBeatIndex, isPlaying: false };
    }

    const nextIndex = Math.min(lastBeatIndex, activeBeatIndex + 1);
    return {
      activeBeatIndex: nextIndex,
      isPlaying: nextIndex < lastBeatIndex
    };
  }

  if (action === "toggle") {
    if (playback.isPlaying) {
      return {
        activeBeatIndex,
        isPlaying: false
      };
    }

    if (activeBeatIndex >= lastBeatIndex && state.beats.length > 1) {
      return createInitialPlayback(state);
    }

    return {
      activeBeatIndex,
      isPlaying: state.beats.length > 1
    };
  }

  if (action === "previous") {
    return {
      activeBeatIndex: Math.max(0, activeBeatIndex - 1),
      isPlaying: false
    };
  }

  if (action === "next") {
    return {
      activeBeatIndex: Math.min(lastBeatIndex, activeBeatIndex + 1),
      isPlaying: false
    };
  }

  if (action === "restart") {
    return createInitialPlayback(state);
  }

  return {
    activeBeatIndex: clamp(action.index, 0, lastBeatIndex),
    isPlaying: false
  };
}

export function deriveLiveStageFrame(
  state: LivePerformanceState,
  playback: LiveStagePlaybackState
): LiveStageFrame {
  const beats = state.beats;
  const lastBeatIndex = Math.max(0, beats.length - 1);
  const activeBeatIndex = beats.length === 0 ? 0 : clamp(playback.activeBeatIndex, 0, lastBeatIndex);
  const activeBeat = beats[activeBeatIndex] ?? beats[lastBeatIndex] ?? null;
  const openingBeat = beats[0] ?? null;
  const currentLine = activeBeat?.text ?? openingBeat?.text ?? state.learning.learningSummary;
  const crowdTone = activeBeat?.stageCue.reactionTone ?? "neutral";
  const currentPulse = clamp(state.stage.roomPulse * 0.42 + (activeBeat?.stageCue.crowdPulse ?? state.stage.roomPulse) * 0.58);
  const status =
    playback.isPlaying && beats.length > 1 ? "playing" : activeBeatIndex >= lastBeatIndex && beats.length > 1 ? "completed" : "paused";

  return {
    status,
    primaryAction: status === "playing" ? "pause" : activeBeatIndex >= lastBeatIndex ? "replay" : "play",
    canPrevious: activeBeatIndex > 0,
    canNext: activeBeatIndex < lastBeatIndex,
    nextAdvanceMs: status === "playing" && activeBeatIndex < lastBeatIndex ? getPlaybackBeatDuration(activeBeat ?? undefined, state.strategy.pacing) : null,
    activeBeatIndex,
    beatLabel: beats.length === 0 ? "Beat 0 / 0" : `Beat ${activeBeatIndex + 1} / ${beats.length}`,
    currentLine,
    activeBeat,
    openingBeat,
    metrics: {
      confidence: clamp(activeBeat?.delivery.confidence ?? state.emotionalState.confidence),
      stress: clamp(state.emotionalState.stress),
      momentum: clamp(state.emotionalState.momentum),
      morale: clamp(state.emotionalState.morale),
      roomPulse: clamp(state.stage.roomPulse),
      currentPulse
    },
    performer: {
      expression: activeBeat?.stageCue.expression ?? "confident",
      posture: activeBeat?.delivery.intent ?? "setup",
      motion: {
        lift: activeBeat?.stageCue.movementLift ?? 4,
        driftX: activeBeat?.stageCue.swayX ?? 0,
        rotate: activeBeat?.stageCue.swayRotate ?? 0.3,
        scale: activeBeat?.stageCue.movementScale ?? 1,
        cycleMs: activeBeat?.stageCue.motionLoopMs ?? 3600
      },
      spotlight: {
        tone: crowdTone,
        opacity:
          crowdTone === "success"
            ? 0.42
            : crowdTone === "live"
              ? 0.34
              : crowdTone === "neutral"
                ? 0.22
                : 0.28,
        paletteKey: crowdTone === "tension" ? "cool" : crowdTone === "neutral" ? "soft" : "warm"
      }
    },
    crowd: {
      tone: crowdTone,
      band: state.audience.reactionStream.slice(0, 6).map((member, index) => {
        const pulseBase = activeBeat?.stageCue.crowdPulse ?? state.stage.roomPulse;
        const heightBase = clamp(pulseBase * 0.55 + member.score * 0.28 - index * 3, 16, 100);

        return {
          tone: crowdTone,
          height:
            crowdTone === "tension"
              ? clamp(heightBase - (index % 2 === 0 ? 8 : -4), 10, 100)
              : crowdTone === "success"
                ? clamp(heightBase + 6, 16, 100)
                : heightBase,
          opacity: crowdTone === "neutral" ? 0.42 : crowdTone === "tension" ? 0.7 : 0.9,
          pulseDepth: crowdTone === "tension" ? 12 : crowdTone === "success" ? 18 : crowdTone === "live" ? 14 : 8,
          delayMs: index * 70
        };
      })
    },
    social: {
      aftershockTone: state.stage.aftershockTone,
      hasMajorSwing: state.peerLayer.relationshipDeltas.some(
        (delta) => Math.abs(delta.respectDelta) >= 2 || Math.abs(delta.rivalryDelta) >= 2
      )
    }
  };
}
