// ─── Agent Types ─────────────────────────────────────────────

/** Store's internal DNA representation (0-1 floats from the store defaults) */
export interface AgentDNAInternal {
    tone: number
    pace: number
    risk: number
    crowd: number
    absurdity: number
}

/** CreateAgent page DNA (0-100 integers from sliders) */
export interface AgentDNACreate {
    darkness: number
    pacing: number
    intellect: number
    timeliness: number
    energy: number
}

/** Union of both DNA shapes that the store accepts */
export type AgentDNA = AgentDNAInternal | AgentDNACreate

export interface AgentSkillsInternal {
    timing: number
    crowdRead: number
    writing: number
    delivery: number
    recovery: number
    originality: number
}

export interface AgentStats {
    totalSets: number
    kills: number
    bombs: number
    hecklesSurvived: number
    bestScore: number
    avgScore: number
    totalLaughsEarned: number
}

export type AgentStatus = 'idle' | 'resting' | 'writing' | 'waiting' | 'performing' | 'recovering' | 'sulking'

export interface SetResult {
    outcome: string
    score: number
    laughsEarned: number
    laughsCost?: number
    hecklesSurvived?: number
    timestamp?: number
}

export interface Agent {
    id: string
    createdAt: number
    name: string
    backstory: string
    signatureMove: string
    philosophy: string
    dna: AgentDNA
    archetypes: string[]
    creativeDirection: string
    morale: number
    stress: number
    fatigue: number
    confidence: number
    laughs: number
    skills: AgentSkillsInternal
    stats: AgentStats
    setHistory: SetResult[]
    rivals: string[]
    status: AgentStatus
    lastPerformed: number | null
}

// ─── Club Types ──────────────────────────────────────────────

export interface CrowdMember {
    id: string
    name: string
    mood: number
    patience: number
    taste: string
    influence: number
    reaction?: string
}

export interface ClubEvent {
    id: string
    message: string
    type: 'ambient' | 'performance' | 'crowd' | 'system'
    timestamp: number
}

export type ShowPhase = 'idle' | 'intro' | 'performing' | 'transition' | 'intermission' | 'closing'

export interface TonightStats {
    sets: number
    totalLaughs: number
    bestSet: string | null
    worstSet: string | null
    heckles: number
    walkouts: number
}

export interface ClubState {
    isOpen: boolean
    venueName: string
    venueType: string
    currentPerformer: string | null
    showPhase: ShowPhase
    crowdMood: number
    crowdEnergy: number
    crowdSize: number
    crowd: CrowdMember[]
    lineup: string[]
    events: ClubEvent[]
    tonight: TonightStats
}

// ─── Performance Types ───────────────────────────────────────

export interface Joke {
    setup: string
    punchline: string
    tags?: string[]
    style?: string
}

export type OutcomeGrade = 'kill' | 'good' | 'decent' | 'flat' | 'bomb'

export interface AudienceReaction {
    memberId: string
    emoji: string
    intensity: number
    type: 'laugh' | 'groan' | 'heckle' | 'silence' | 'cheer'
}

// ─── Store Types ─────────────────────────────────────────────

export interface AgentStoreState {
    agents: Record<string, Agent>
    activeAgentId: string | null
    houseAgentIds: string[]
}

export interface AgentStoreActions {
    createAgent: (agentData: Partial<Agent>) => string
    getAgent: (id: string) => Agent | null
    getActiveAgent: () => Agent | null
    setActiveAgent: (id: string) => void
    updateAgent: (id: string, updates: Partial<Agent>) => void
    recordSetResult: (id: string, result: SetResult) => void
    updateMood: (id: string, mood: { morale?: number; stress?: number; fatigue?: number; confidence?: number }) => void
    initHouseAgents: () => void
    getAllAgents: () => Agent[]
    getHouseAgents: () => Agent[]
}

export type AgentStore = AgentStoreState & AgentStoreActions

export interface ClubStoreActions {
    openClub: () => void
    closeClub: () => void
    setPerformer: (id: string | null) => void
    setLineup: (lineup: string[]) => void
    updateCrowdMood: (delta: number) => void
    setCrowdEnergy: (energy: number) => void
    addEvent: (event: Omit<ClubEvent, 'id' | 'timestamp'>) => void
    setShowPhase: (phase: ShowPhase) => void
    updateTonight: (updates: Partial<TonightStats>) => void
    resetTonight: () => void
}

export type ClubStoreType = ClubState & ClubStoreActions

// ─── Component Prop Types ────────────────────────────────────

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
}

export interface SectionProps {
    title?: string
    subtitle?: string
    variant?: 'default' | 'hero' | 'cta'
    style?: React.CSSProperties
    children?: React.ReactNode
}

export interface StatCardProps {
    title: string
    value: string | number
    subtitle?: string
    accent?: string
    onClick?: () => void
}

export interface MeterProps {
    value: number
    max?: number
    label?: string
    color?: string
}

export interface CardProps {
    style?: React.CSSProperties
    children?: React.ReactNode
}

export interface AgentAvatarProps {
    dna?: Partial<AgentDNAInternal>
    size?: number
    style?: React.CSSProperties
}
