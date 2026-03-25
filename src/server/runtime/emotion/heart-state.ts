import type { Agent } from "@/types/domain";

export interface HeartState {
  label: "surging" | "steady" | "taxed" | "fragile";
  summary: string;
  riskModifier: number;
}

export function evaluateHeartState(agent: Agent): HeartState {
  if (agent.emotion.confidence >= 72 && agent.emotion.momentum >= 68) {
    return {
      label: "surging",
      summary: "Confidence and momentum are aligned, so the agent can spend more risk budget.",
      riskModifier: 8
    };
  }

  if (agent.emotion.stress >= 65 || agent.emotion.confidence <= 42) {
    return {
      label: "fragile",
      summary: "Stress is outrunning confidence, so the set needs simpler structure and cleaner recoveries.",
      riskModifier: -10
    };
  }

  if (agent.emotion.fatigue >= 55) {
    return {
      label: "taxed",
      summary: "Fatigue is constraining range, so the runtime should avoid complexity for its own sake.",
      riskModifier: -6
    };
  }

  return {
    label: "steady",
    summary: "The emotional state is balanced enough for controlled experimentation.",
    riskModifier: 2
  };
}
