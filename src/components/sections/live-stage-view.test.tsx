import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createSeedSnapshot } from "@/server/data/seed-state";
import { buildLivePerformanceState } from "@/server/services/live-performance-service";
import { LiveStageView } from "./live-stage-view";

afterEach(() => {
  vi.useRealTimers();
});

function expectLatestStageLine(text: string) {
  expect(screen.getByTestId("stage-live-text")).toHaveTextContent(text);
}

function createPlaybackState() {
  const snapshot = createSeedSnapshot();
  const performance = {
    ...snapshot.performances[0],
    strategy: {
      ...snapshot.performances[0].strategy,
      pacing: "fast" as const
    }
  };
  const performer = snapshot.agents.find((agent) => agent.id === performance.agentId);
  const topic = snapshot.topics.find((item) => item.id === performance.topicId);
  const venue = snapshot.venues.find((item) => item.id === performance.venueId);

  if (!performer || !topic || !venue) {
    throw new Error("Seed snapshot is missing expected live stage data.");
  }

  return buildLivePerformanceState({
    performer,
    performance,
    topic,
    venue,
    world: snapshot.world
  });
}

function createReplacementPlaybackState() {
  const snapshot = createSeedSnapshot();
  const performance = {
    ...snapshot.performances[0],
    id: "perf-99-reset-check",
    transcript: snapshot.performances[0].transcript.slice(0, 2).map((beat, index) => ({
      ...beat,
      id: `replacement-${beat.id}`,
      sequence: index + 1,
      transcript:
        index === 0
          ? "A new set opens with a cleaner first line."
          : "The second beat lands before the room can overthink it."
    }))
  };
  const performer = snapshot.agents.find((agent) => agent.id === performance.agentId);
  const topic = snapshot.topics.find((item) => item.id === performance.topicId);
  const venue = snapshot.venues.find((item) => item.id === performance.venueId);

  if (!performer || !topic || !venue) {
    throw new Error("Seed snapshot is missing expected live stage data.");
  }

  return buildLivePerformanceState({
    performer,
    performance,
    topic,
    venue,
    world: snapshot.world
  });
}

describe("LiveStageView", () => {
  it("starts on the first beat in playback mode", () => {
    const state = createPlaybackState();

    render(<LiveStageView state={state} />);

    expect(screen.getByText("Live stage")).toBeInTheDocument();
    expect(screen.getByText("Sable Midnight")).toBeInTheDocument();
    expect(screen.getByText("Election Fallout")).toBeInTheDocument();
    expect(screen.getByText("Show mode")).toBeInTheDocument();
    expect(screen.getByTestId("active-beat-indicator")).toHaveTextContent("Beat 1 / 3");
    expectLatestStageLine(state.beats[0].text);
    expect(screen.getByText("Beat progression")).toBeInTheDocument();
    expect(screen.getAllByText("Confidence").length).toBeGreaterThan(0);
    expect(screen.getByText("Why the opener starts here")).toBeInTheDocument();
    expect(screen.getByText(/Policy Roast Test is biasing the room toward clarity and topical precision\./)).toBeInTheDocument();
  });

  it("auto-advances through beats and stops on the last beat", () => {
    vi.useFakeTimers();
    const state = createPlaybackState();

    render(<LiveStageView state={state} />);

    expectLatestStageLine(state.beats[0].text);

    act(() => {
      vi.advanceTimersByTime(3200);
    });

    expect(screen.getByTestId("active-beat-indicator")).toHaveTextContent("Beat 2 / 3");
    expectLatestStageLine(state.beats[1].text);

    act(() => {
      vi.advanceTimersByTime(4200);
    });

    expect(screen.getByTestId("active-beat-indicator")).toHaveTextContent("Beat 3 / 3");
    expectLatestStageLine(state.beats[2].text);

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(screen.getByText("Paused")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Replay" })).toBeInTheDocument();
  });

  it("manual beat selection keeps dialogue and highlighted beat in sync", () => {
    const state = createPlaybackState();

    render(<LiveStageView state={state} />);

    fireEvent.click(screen.getByRole("button", { name: "Select beat 2" }));

    expect(screen.getByTestId("active-beat-indicator")).toHaveTextContent("Beat 2 / 3");
    expect(screen.getByText("Paused")).toBeInTheDocument();
    expectLatestStageLine(state.beats[1].text);
    expect(screen.getByText("Why the set holds here")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Next" })).toBeEnabled();
  });

  it("resets playback state when a new performance arrives", () => {
    const initialState = createPlaybackState();
    const replacementState = createReplacementPlaybackState();
    const { rerender } = render(<LiveStageView state={initialState} />);

    fireEvent.click(screen.getByRole("button", { name: "Select beat 3" }));
    expect(screen.getByTestId("active-beat-indicator")).toHaveTextContent("Beat 3 / 3");

    rerender(<LiveStageView state={replacementState} />);

    expect(screen.getByTestId("active-beat-indicator")).toHaveTextContent("Beat 1 / 2");
    expectLatestStageLine(replacementState.beats[0].text);
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
    expect(screen.getByText("Show mode")).toBeInTheDocument();
  });
});
