import type { Agent } from "@/types/domain";

export interface SoulProfile {
  archetype: string;
  voice: string;
  styleAnchors: string[];
  comedicWorldview: string;
  guardrails: string[];
}

export function buildSoulProfile(agent: Agent): SoulProfile {
  const worldview =
    agent.coreIdentity.comedyDna.darkness >= 65
      ? "Search for tension before comfort."
      : agent.coreIdentity.comedyDna.warmth >= 65
        ? "Earn trust before escalating the idea."
        : "Keep the room engaged by sharpening the contradiction.";

  return {
    archetype: agent.coreIdentity.archetype,
    voice: agent.coreIdentity.voice,
    styleAnchors: agent.coreIdentity.styleNotes,
    comedicWorldview: worldview,
    guardrails: [
      `${agent.coreIdentity.name} should preserve ${agent.coreIdentity.archetype.toLowerCase()} continuity.`,
      "Do not abandon the authored voice just to chase a larger room response.",
      "Prefer explicit tactical adaptation over identity drift."
    ]
  };
}
