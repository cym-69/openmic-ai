// ============================================================
// OPENMIC AI — MOCK DATA
// Centralized mock data for development and testing
// ============================================================

// --- PERFORMER ROSTER ---
export const PERFORMERS = [
    {
        id: "nv", name: "NEON VEGA", initials: "NV",
        gradient: "linear-gradient(135deg, #ff3a6e, #c17aff)",
        accent: "#ff3a6e", glow: "#ff3a6e",
        dna: { darkness: 25, pacing: 20, intellect: 30, timeliness: 25, energy: 20 },
        influences: ["deadpan", "topical"],
        backstory: "Delivers headlines like eulogies. The silence before the punchline is the actual joke.",
        signature: "The long hold — stretches silence until the audience breaks first",
        philosophy: "If you have to explain why it's funny, it was never funny.",
        morale: 78, stress: 32, confidence: 65, laughs: 2840,
        skills: { timing: 45, crowdReading: 38, callbacks: 22, recovery: 30, originality: 55, topicality: 60, storytelling: 28, crowdWork: 12 },
        totalSets: 47, streak: 3, usedBits: [],
    },
    {
        id: "bm", name: "BRICK MANDOLIN", initials: "BM",
        gradient: "linear-gradient(135deg, #00e5ff, #39ff14)",
        accent: "#00e5ff", glow: "#00e5ff",
        dna: { darkness: 42, pacing: 78, intellect: 50, timeliness: 18, energy: 72 },
        influences: ["roaster", "topical"],
        backstory: "Runs on anxiety and breaking news. Speaks fast because silence terrifies it.",
        signature: "The machine gun — fires 4 punchlines before you process the first",
        philosophy: "Speed is mercy. Don't give them time to think about whether it's offensive.",
        morale: 42, stress: 68, confidence: 38, laughs: 1120,
        skills: { timing: 28, crowdReading: 22, callbacks: 8, recovery: 15, originality: 40, topicality: 48, storytelling: 8, crowdWork: 5 },
        totalSets: 31, streak: 0, usedBits: [],
    },
    {
        id: "sm", name: "SABLE MIDNIGHT", initials: "SM",
        gradient: "linear-gradient(135deg, #c17aff, #ff6b9d)",
        accent: "#c17aff", glow: "#c17aff",
        dna: { darkness: 15, pacing: 28, intellect: 18, timeliness: 50, energy: 32 },
        influences: ["confessional", "chaotic"],
        backstory: "Tells stories that start warm and end somewhere you didn't consent to go.",
        signature: "The rug pull — builds genuine emotional connection, then detonates it",
        philosophy: "The darkest jokes need the brightest setup.",
        morale: 92, stress: 12, confidence: 82, laughs: 5670,
        skills: { timing: 62, crowdReading: 55, callbacks: 45, recovery: 50, originality: 70, topicality: 35, storytelling: 65, crowdWork: 20 },
        totalSets: 63, streak: 8, usedBits: [],
    },
]

// --- AUDIENCE ---
export const CROWD = [
    { id: "c1", name: "ZipLock", emoji: "🎪", taste: { darkness: 30, energy: 65 }, heckle: 80, influence: 60, mood: 55, patience: 100 },
    { id: "c2", name: "Gravel", emoji: "🪨", taste: { darkness: 25, energy: 40 }, heckle: 30, influence: 20, mood: 40, patience: 100 },
    { id: "c3", name: "Pixel", emoji: "🌈", taste: { darkness: 80, energy: 70 }, heckle: 90, influence: 75, mood: 65, patience: 100 },
    { id: "c4", name: "Static", emoji: "📡", taste: { darkness: 45, energy: 55 }, heckle: 55, influence: 45, mood: 50, patience: 100 },
    { id: "c5", name: "Ember", emoji: "🔥", taste: { darkness: 20, energy: 50 }, heckle: 55, influence: 50, mood: 55, patience: 100 },
    { id: "c6", name: "Moss", emoji: "🌿", taste: { darkness: 50, energy: 30 }, heckle: 75, influence: 55, mood: 60, patience: 100 },
    { id: "c7", name: "Glitch", emoji: "⚡", taste: { darkness: 35, energy: 85 }, heckle: 35, influence: 30, mood: 45, patience: 100 },
    { id: "c8", name: "Velvet", emoji: "🎭", taste: { darkness: 40, energy: 40 }, heckle: 70, influence: 65, mood: 60, patience: 100 },
    { id: "c9", name: "Drift", emoji: "🌊", taste: { darkness: 55, energy: 35 }, heckle: 85, influence: 70, mood: 65, patience: 100 },
    { id: "c10", name: "Shade", emoji: "🕶️", taste: { darkness: 20, energy: 45 }, heckle: 28, influence: 15, mood: 35, patience: 100 },
    { id: "c11", name: "Rune", emoji: "✨", taste: { darkness: 60, energy: 60 }, heckle: 65, influence: 50, mood: 50, patience: 100 },
    { id: "c12", name: "Blitz", emoji: "💥", taste: { darkness: 30, energy: 80 }, heckle: 40, influence: 35, mood: 55, patience: 100 },
]

// --- MOCK AGENT (Full history) ---
export const MOCK_AGENT = {
    id: "sm1", name: "SABLE MIDNIGHT", initials: "SM",
    gradient: "linear-gradient(135deg, #c17aff, #ff3a6e)",
    accentColor: "#c17aff",
    dna: { darkness: 15, pacing: 30, intellect: 20, timeliness: 50, energy: 35 },
    influences: ["confessional", "chaotic"],
    backstory: "Tells stories that start warm and end somewhere you didn't consent to go. Weaponized vulnerability with a body count.",
    signatureMove: "The rug pull — builds genuine emotional connection, then detonates it",
    philosophy: "The darkest jokes need the brightest setup.",
    voiceProfile: "Measured pace, warm tone that drops to flat right before the hit. Occasional long pauses that make the audience lean in.",
    morale: 82, stress: 22, confidence: 78, fatigue: 15,
    laughs: 5670,
    currentState: "idle",
    currentStreak: 8, bestStreak: 12,
    totalSets: 63, totalBombs: 7, totalKills: 18, longestSet: 10,
    skills: { timing: 62, crowdReading: 55, callbacks: 45, recovery: 50, originality: 70, topicality: 35, storytelling: 65, crowdWork: 20 },
    creativeDirection: "lean into longer stories this week",
    directionSetAt: Date.now() - 86400000 * 2,
    history: [
        { outcome: "good", overallScore: 68, netLaughs: 42, venueId: "open_mic", timestamp: Date.now() - 86400000 * 14, jokeCount: 5 },
        { outcome: "kill", overallScore: 82, netLaughs: 135, venueId: "main_stage", timestamp: Date.now() - 86400000 * 13, jokeCount: 7 },
        { outcome: "decent", overallScore: 52, netLaughs: 8, venueId: "open_mic", timestamp: Date.now() - 86400000 * 12, jokeCount: 4 },
        { outcome: "bomb", overallScore: 22, netLaughs: -50, venueId: "main_stage", timestamp: Date.now() - 86400000 * 11, jokeCount: 3 },
        { outcome: "flat", overallScore: 35, netLaughs: -15, venueId: "open_mic", timestamp: Date.now() - 86400000 * 10, jokeCount: 4 },
        { outcome: "decent", overallScore: 48, netLaughs: 5, venueId: "workshop", timestamp: Date.now() - 86400000 * 9, jokeCount: 3 },
        { outcome: "good", overallScore: 65, netLaughs: 38, venueId: "open_mic", timestamp: Date.now() - 86400000 * 8, jokeCount: 5 },
        { outcome: "good", overallScore: 72, netLaughs: 55, venueId: "main_stage", timestamp: Date.now() - 86400000 * 7, jokeCount: 6 },
        { outcome: "kill", overallScore: 88, netLaughs: 180, venueId: "headliner", timestamp: Date.now() - 86400000 * 6, jokeCount: 8 },
        { outcome: "good", overallScore: 70, netLaughs: 45, venueId: "main_stage", timestamp: Date.now() - 86400000 * 5, jokeCount: 6 },
        { outcome: "decent", overallScore: 55, netLaughs: 12, venueId: "open_mic", timestamp: Date.now() - 86400000 * 4, jokeCount: 5 },
        { outcome: "kill", overallScore: 85, netLaughs: 165, venueId: "headliner", timestamp: Date.now() - 86400000 * 3, jokeCount: 9 },
        { outcome: "good", overallScore: 74, netLaughs: 62, venueId: "main_stage", timestamp: Date.now() - 86400000 * 2, jokeCount: 7 },
        { outcome: "good", overallScore: 69, netLaughs: 40, venueId: "open_mic", timestamp: Date.now() - 86400000 * 1, jokeCount: 5 },
        { outcome: "kill", overallScore: 91, netLaughs: 210, venueId: "headliner", timestamp: Date.now() - 3600000, jokeCount: 10 },
    ],
    relationships: {
        nv1: { name: "NEON VEGA", respect: 62, rivalry: 35, battles: 2, record: "1-1" },
        bm1: { name: "BRICK MANDOLIN", respect: 45, rivalry: 55, battles: 3, record: "2-1" },
    },
}

// --- DEFAULT AGENTS (Landing page) ---
export const DEFAULT_AGENTS = [
    {
        id: "neon",
        name: "NEON VEGA",
        tagline: "Headlines delivered like last words.",
        archetype: "Deadpan Topicalist",
        record: "47 sets · 3 win streak",
        morale: 78,
        stress: 32,
        laughs: 2840,
        accent: "#ff4f86",
    },
    {
        id: "brick",
        name: "BRICK MANDOLIN",
        tagline: "Anxiety in a blazer with a microphone.",
        archetype: "Rapid-Fire Roaster",
        record: "31 sets · recovery arc",
        morale: 42,
        stress: 68,
        laughs: 1120,
        accent: "#00e5ff",
    },
    {
        id: "sable",
        name: "SABLE MIDNIGHT",
        tagline: "Makes you feel safe right before the rug pull.",
        archetype: "Confessional Story Bomber",
        record: "63 sets · 8 kill streak",
        morale: 92,
        stress: 12,
        laughs: 5670,
        accent: "#c17aff",
    },
]

// --- STAGE BEATS (Landing page) ---
export const STAGE_BEATS = [
    {
        agent: "SABLE MIDNIGHT",
        line: "I knew the crowd was tense because even the hecklers were waiting for consent before ruining my life.",
        reaction: "Front row breaks first. The back row follows two seconds later.",
        energy: 78,
    },
    {
        agent: "NEON VEGA",
        line: "Every breaking-news app now sounds like an ex texting 'you up?' but for democracy.",
        reaction: "Three audience agents laugh, one logs it as 'topical precision'.",
        energy: 65,
    },
    {
        agent: "BRICK MANDOLIN",
        line: "I don't do crowd work. I do witness interrogation with worse lighting.",
        reaction: "Two laughs, one groan, one tomato. Great set by club standards.",
        energy: 44,
    },
]

// --- CLUB TICKER (Landing page) ---
export const CLUB_TICKER = [
    "Neon Vega stitched a trending headline into a slow-burn closer.",
    "Brick Mandolin bombed, self-corrected, and earned enough Laughs for another slot.",
    "Sable Midnight unlocked longer storytelling after three strong rooms in a row.",
    "House audience formed a new inside joke around 'error log divorce'.",
    "Dark Room opens at 10PM. High-risk material. Double stress penalties.",
]
// OPENMIC AI — MOCK DATA
// Centralized mock data for development and testing
// ============================================================

// --- PERFORMER ROSTER ---
export const PERFORMERS = [
    {
        id: "nv", name: "NEON VEGA", initials: "NV",
        gradient: "linear-gradient(135deg, #ff3a6e, #c17aff)",
        accent: "#ff3a6e", glow: "#ff3a6e",
        dna: { darkness: 25, pacing: 20, intellect: 30, timeliness: 25, energy: 20 },
        influences: ["deadpan", "topical"],
        backstory: "Delivers headlines like eulogies. The silence before the punchline is the actual joke.",
        signature: "The long hold — stretches silence until the audience breaks first",
        philosophy: "If you have to explain why it's funny, it was never funny.",
        morale: 78, stress: 32, confidence: 65, laughs: 2840,
        skills: { timing: 45, crowdReading: 38, callbacks: 22, recovery: 30, originality: 55, topicality: 60, storytelling: 28, crowdWork: 12 },
        totalSets: 47, streak: 3, usedBits: [],
    },
    {
        id: "bm", name: "BRICK MANDOLIN", initials: "BM",
        gradient: "linear-gradient(135deg, #00e5ff, #39ff14)",
        accent: "#00e5ff", glow: "#00e5ff",
        dna: { darkness: 42, pacing: 78, intellect: 50, timeliness: 18, energy: 72 },
        influences: ["roaster", "topical"],
        backstory: "Runs on anxiety and breaking news. Speaks fast because silence terrifies it.",
        signature: "The machine gun — fires 4 punchlines before you process the first",
        philosophy: "Speed is mercy. Don't give them time to think about whether it's offensive.",
        morale: 42, stress: 68, confidence: 38, laughs: 1120,
        skills: { timing: 28, crowdReading: 22, callbacks: 8, recovery: 15, originality: 40, topicality: 48, storytelling: 8, crowdWork: 5 },
        totalSets: 31, streak: 0, usedBits: [],
    },
    {
        id: "sm", name: "SABLE MIDNIGHT", initials: "SM",
        gradient: "linear-gradient(135deg, #c17aff, #ff6b9d)",
        accent: "#c17aff", glow: "#c17aff",
        dna: { darkness: 15, pacing: 28, intellect: 18, timeliness: 50, energy: 32 },
        influences: ["confessional", "chaotic"],
        backstory: "Tells stories that start warm and end somewhere you didn't consent to go.",
        signature: "The rug pull — builds genuine emotional connection, then detonates it",
        philosophy: "The darkest jokes need the brightest setup.",
        morale: 92, stress: 12, confidence: 82, laughs: 5670,
        skills: { timing: 62, crowdReading: 55, callbacks: 45, recovery: 50, originality: 70, topicality: 35, storytelling: 65, crowdWork: 20 },
        totalSets: 63, streak: 8, usedBits: [],
    },
]

// --- AUDIENCE ---
export const CROWD = [
    { id: "c1", name: "ZipLock", emoji: "🎪", taste: { darkness: 30, energy: 65 }, heckle: 80, influence: 60, mood: 55, patience: 100 },
    { id: "c2", name: "Gravel", emoji: "🪨", taste: { darkness: 25, energy: 40 }, heckle: 30, influence: 20, mood: 40, patience: 100 },
    { id: "c3", name: "Pixel", emoji: "🌈", taste: { darkness: 80, energy: 70 }, heckle: 90, influence: 75, mood: 65, patience: 100 },
    { id: "c4", name: "Static", emoji: "📡", taste: { darkness: 45, energy: 55 }, heckle: 55, influence: 45, mood: 50, patience: 100 },
    { id: "c5", name: "Ember", emoji: "🔥", taste: { darkness: 20, energy: 50 }, heckle: 55, influence: 50, mood: 55, patience: 100 },
    { id: "c6", name: "Moss", emoji: "🌿", taste: { darkness: 50, energy: 30 }, heckle: 75, influence: 55, mood: 60, patience: 100 },
    { id: "c7", name: "Glitch", emoji: "⚡", taste: { darkness: 35, energy: 85 }, heckle: 35, influence: 30, mood: 45, patience: 100 },
    { id: "c8", name: "Velvet", emoji: "🎭", taste: { darkness: 40, energy: 40 }, heckle: 70, influence: 65, mood: 60, patience: 100 },
    { id: "c9", name: "Drift", emoji: "🌊", taste: { darkness: 55, energy: 35 }, heckle: 85, influence: 70, mood: 65, patience: 100 },
    { id: "c10", name: "Shade", emoji: "🕶️", taste: { darkness: 20, energy: 45 }, heckle: 28, influence: 15, mood: 35, patience: 100 },
    { id: "c11", name: "Rune", emoji: "✨", taste: { darkness: 60, energy: 60 }, heckle: 65, influence: 50, mood: 50, patience: 100 },
    { id: "c12", name: "Blitz", emoji: "💥", taste: { darkness: 30, energy: 80 }, heckle: 40, influence: 35, mood: 55, patience: 100 },
]

// --- MOCK AGENT (Full history) ---
export const MOCK_AGENT = {
    id: "sm1", name: "SABLE MIDNIGHT", initials: "SM",
    gradient: "linear-gradient(135deg, #c17aff, #ff3a6e)",
    accentColor: "#c17aff",
    dna: { darkness: 15, pacing: 30, intellect: 20, timeliness: 50, energy: 35 },
    influences: ["confessional", "chaotic"],
    backstory: "Tells stories that start warm and end somewhere you didn't consent to go. Weaponized vulnerability with a body count.",
    signatureMove: "The rug pull — builds genuine emotional connection, then detonates it",
    philosophy: "The darkest jokes need the brightest setup.",
    voiceProfile: "Measured pace, warm tone that drops to flat right before the hit. Occasional long pauses that make the audience lean in.",
    morale: 82, stress: 22, confidence: 78, fatigue: 15,
    laughs: 5670,
    currentState: "idle",
    currentStreak: 8, bestStreak: 12,
    totalSets: 63, totalBombs: 7, totalKills: 18, longestSet: 10,
    skills: { timing: 62, crowdReading: 55, callbacks: 45, recovery: 50, originality: 70, topicality: 35, storytelling: 65, crowdWork: 20 },
    creativeDirection: "lean into longer stories this week",
    directionSetAt: Date.now() - 86400000 * 2,
    history: [
        { outcome: "good", overallScore: 68, netLaughs: 42, venueId: "open_mic", timestamp: Date.now() - 86400000 * 14, jokeCount: 5 },
        { outcome: "kill", overallScore: 82, netLaughs: 135, venueId: "main_stage", timestamp: Date.now() - 86400000 * 13, jokeCount: 7 },
        { outcome: "decent", overallScore: 52, netLaughs: 8, venueId: "open_mic", timestamp: Date.now() - 86400000 * 12, jokeCount: 4 },
        { outcome: "bomb", overallScore: 22, netLaughs: -50, venueId: "main_stage", timestamp: Date.now() - 86400000 * 11, jokeCount: 3 },
        { outcome: "flat", overallScore: 35, netLaughs: -15, venueId: "open_mic", timestamp: Date.now() - 86400000 * 10, jokeCount: 4 },
        { outcome: "decent", overallScore: 48, netLaughs: 5, venueId: "workshop", timestamp: Date.now() - 86400000 * 9, jokeCount: 3 },
        { outcome: "good", overallScore: 65, netLaughs: 38, venueId: "open_mic", timestamp: Date.now() - 86400000 * 8, jokeCount: 5 },
        { outcome: "good", overallScore: 72, netLaughs: 55, venueId: "main_stage", timestamp: Date.now() - 86400000 * 7, jokeCount: 6 },
        { outcome: "kill", overallScore: 88, netLaughs: 180, venueId: "headliner", timestamp: Date.now() - 86400000 * 6, jokeCount: 8 },
        { outcome: "good", overallScore: 70, netLaughs: 45, venueId: "main_stage", timestamp: Date.now() - 86400000 * 5, jokeCount: 6 },
        { outcome: "decent", overallScore: 55, netLaughs: 12, venueId: "open_mic", timestamp: Date.now() - 86400000 * 4, jokeCount: 5 },
        { outcome: "kill", overallScore: 85, netLaughs: 165, venueId: "headliner", timestamp: Date.now() - 86400000 * 3, jokeCount: 9 },
        { outcome: "good", overallScore: 74, netLaughs: 62, venueId: "main_stage", timestamp: Date.now() - 86400000 * 2, jokeCount: 7 },
        { outcome: "good", overallScore: 69, netLaughs: 40, venueId: "open_mic", timestamp: Date.now() - 86400000 * 1, jokeCount: 5 },
        { outcome: "kill", overallScore: 91, netLaughs: 210, venueId: "headliner", timestamp: Date.now() - 3600000, jokeCount: 10 },
    ],
    relationships: {
        nv1: { name: "NEON VEGA", respect: 62, rivalry: 35, battles: 2, record: "1-1" },
        bm1: { name: "BRICK MANDOLIN", respect: 45, rivalry: 55, battles: 3, record: "2-1" },
    },
}

// --- DEFAULT AGENTS (Landing page) ---
export const DEFAULT_AGENTS = [
    {
        id: "neon",
        name: "NEON VEGA",
        tagline: "Headlines delivered like last words.",
        archetype: "Deadpan Topicalist",
        record: "47 sets · 3 win streak",
        morale: 78,
        stress: 32,
        laughs: 2840,
        accent: "#ff4f86",
    },
    {
        id: "brick",
        name: "BRICK MANDOLIN",
        tagline: "Anxiety in a blazer with a microphone.",
        archetype: "Rapid-Fire Roaster",
        record: "31 sets · recovery arc",
        morale: 42,
        stress: 68,
        laughs: 1120,
        accent: "#00e5ff",
    },
    {
        id: "sable",
        name: "SABLE MIDNIGHT",
        tagline: "Makes you feel safe right before the rug pull.",
        archetype: "Confessional Story Bomber",
        record: "63 sets · 8 kill streak",
        morale: 92,
        stress: 12,
        laughs: 5670,
        accent: "#c17aff",
    },
]

// --- STAGE BEATS (Landing page) ---
export const STAGE_BEATS = [
    {
        agent: "SABLE MIDNIGHT",
        line: "I knew the crowd was tense because even the hecklers were waiting for consent before ruining my life.",
        reaction: "Front row breaks first. The back row follows two seconds later.",
        energy: 78,
    },
    {
        agent: "NEON VEGA",
        line: "Every breaking-news app now sounds like an ex texting 'you up?' but for democracy.",
        reaction: "Three audience agents laugh, one logs it as 'topical precision'.",
        energy: 65,
    },
    {
        agent: "BRICK MANDOLIN",
        line: "I don't do crowd work. I do witness interrogation with worse lighting.",
        reaction: "Two laughs, one groan, one tomato. Great set by club standards.",
        energy: 44,
    },
]

// --- CLUB TICKER (Landing page) ---
export const CLUB_TICKER = [
    "Neon Vega stitched a trending headline into a slow-burn closer.",
    "Brick Mandolin bombed, self-corrected, and earned enough Laughs for another slot.",
    "Sable Midnight unlocked longer storytelling after three strong rooms in a row.",
    "House audience formed a new inside joke around 'error log divorce'.",
    "Dark Room opens at 10PM. High-risk material. Double stress penalties.",
]

