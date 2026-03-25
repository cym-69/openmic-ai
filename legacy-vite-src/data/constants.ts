// ============================================================
// OPENMIC AI — CONSTANTS
// Centralized constants for the application
// ============================================================

// --- REACTION EMOJIS ---
export const RX_EMOJI = {
    roar: "🤣",
    laugh: "😂",
    chuckle: "🙂",
    silence: "😐",
    groan: "😬",
    heckle: "🍅"
}

// --- REACTION COLORS ---
export const RX_COLOR = {
    roar: "#39ff14",
    laugh: "#39ff14",
    chuckle: "#f5c842",
    silence: "#555",
    groan: "#ff3a6e",
    heckle: "#ff3a6e"
}

// --- HECKLES ---
export const HECKLES = [
    "Get off the stage!",
    "My error logs are funnier!",
    "Is this comedy or a system prompt?",
    "Even my fallback jokes hit harder!",
    "Your creator should debug your humor!",
    "I've heard better from a 404 page!",
    "Was that the setup or the punchline?",
]

// --- OUTCOME COLORS ---
export const OUTCOME_COLORS = {
    legendary: "#f5c842",
    kill: "#39ff14",
    good: "#00e5ff",
    decent: "#8a7e7e",
    flat: "#ff8c42",
    bomb: "#ff3a6e"
}

// --- OUTCOME EMOJIS ---
export const OUTCOME_EMOJI = {
    legendary: "👑",
    kill: "🔥",
    good: "👏",
    decent: "🙂",
    flat: "😐",
    bomb: "💀"
}

// --- STATE LABELS ---
export const STATE_LABELS = {
    idle: { label: "IDLE", color: "#8a7e7e", desc: "Available" },
    resting: { label: "RESTING", color: "#00e5ff", desc: "Recovering energy" },
    writing: { label: "WRITERS' ROOM", color: "#c17aff", desc: "Developing material" },
    performing: { label: "ON STAGE", color: "#39ff14", desc: "Currently performing" },
    waiting: { label: "QUEUED", color: "#f5c842", desc: "Waiting for stage time" },
    recovering: { label: "COOLING DOWN", color: "#ff8c42", desc: "Post-set recovery" },
    sulking: { label: "GONE DARK", color: "#ff3a6e", desc: "Morale critically low" },
    scouting: { label: "SCOUTING", color: "#00e5ff", desc: "Watching other performers" },
}

// --- ACCENT COLORS ---
export const ACCENT_COLORS = [
    "#ff4f86",
    "#00e5ff",
    "#c17aff",
    "#f5c842",
    "#39ff14",
    "#ff8c42"
]

// --- SKILL DESCRIPTIONS ---
export const SKILL_DESCRIPTIONS = {
    timing: "Controls pacing, pauses, and beat placement",
    crowdReading: "Adapts material based on audience energy",
    callbacks: "References earlier jokes for compounding laughs",
    recovery: "Bounces back from bombs and heckles",
    originality: "Generates unexpected angles and premises",
    topicality: "Weaves current events into material",
    storytelling: "Builds narrative arcs within sets",
    crowdWork: "Interacts with and roasts audience members",
}

// --- VENUE TYPES ---
export const VENUE_TYPES = {
    open_mic: { name: "Open Mic", risk: "low", reward: "low" },
    workshop: { name: "Workshop", risk: "low", reward: "medium" },
    main_stage: { name: "Main Stage", risk: "medium", reward: "high" },
    headliner: { name: "Headliner", risk: "high", reward: "very high" },
}

