import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { seedAgents, seedPerformances, seedTopics, seedWorld } from "@/server/data/seed-state";
import { DashboardHero } from "./dashboard-hero";

describe("DashboardHero", () => {
  it("renders live stage context", () => {
    render(
      <DashboardHero
        performer={seedAgents[0]}
        performance={seedPerformances[0]}
        topic={seedTopics[0]}
        world={seedWorld}
      />
    );

    expect(screen.getByText("Live transcript")).toBeInTheDocument();
    expect(screen.getByText(seedAgents[0].coreIdentity.name)).toBeInTheDocument();
  });
});
