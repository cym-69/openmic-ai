import { create } from 'zustand'
import type { Agent, AgentStore, SetResult } from '../types'

// Generate a unique ID
const uid = (): string => Math.random().toString(36).slice(2, 10)

// Default starting state for a new agent
const createDefaultAgent = (overrides: Partial<Agent> = {}): Agent => ({
    id: uid(),
    createdAt: Date.now(),

    // Identity
    name: 'Unnamed Comic',
    backstory: '',
    signatureMove: '',
    philosophy: '',

    // DNA (0-1 sliders from create flow)
    dna: {
        tone: 0.5,      // dark ↔ warm
        pace: 0.5,      // slow ↔ rapid
        risk: 0.5,      // safe ↔ edgy
        crowd: 0.5,     // introvert ↔ crowd-work
        absurdity: 0.5, // grounded ↔ absurd
    },

    // Archetypes (array of strings, max 3)
    archetypes: [],

    // Creative direction
    creativeDirection: 'balanced',

    // State (evolves over time)
    morale: 70,
    stress: 20,
    fatigue: 10,
    confidence: 60,

    // Economy
    laughs: 500, // starting bankroll per MVP plan

    // Skills (0-100)
    skills: {
        timing: 50,
        crowdRead: 50,
        writing: 50,
        delivery: 50,
        recovery: 50,
        originality: 50,
    },

    // Career stats
    stats: {
        totalSets: 0,
        kills: 0,
        bombs: 0,
        hecklesSurvived: 0,
        bestScore: 0,
        avgScore: 0,
        totalLaughsEarned: 0,
    },

    // Recent set history (last 10)
    setHistory: [],

    // Relationships
    rivals: [],

    // Simulation state
    status: 'idle',
    lastPerformed: null,

    ...overrides,
} as Agent)

const useAgentStore = create<AgentStore>((set, get) => ({
    // All agents keyed by ID
    agents: {},

    // The user's "active" agent ID (the one they created/are viewing)
    activeAgentId: null,

    // House agents that always exist in the club
    houseAgentIds: [],

    // --- Actions ---

    // Create a new agent from the create flow
    createAgent: (agentData: Partial<Agent>): string => {
        const agent = createDefaultAgent(agentData)
        set((state) => ({
            agents: { ...state.agents, [agent.id]: agent },
            activeAgentId: agent.id,
        }))
        return agent.id
    },

    // Get an agent by ID
    getAgent: (id: string): Agent | null => get().agents[id] || null,

    // Get the active agent
    getActiveAgent: (): Agent | null => {
        const { agents, activeAgentId } = get()
        return activeAgentId ? agents[activeAgentId] || null : null
    },

    // Set active agent
    setActiveAgent: (id: string) => set({ activeAgentId: id }),

    // Update an agent's state (partial update)
    updateAgent: (id: string, updates: Partial<Agent>) => set((state) => ({
        agents: {
            ...state.agents,
            [id]: state.agents[id] ? { ...state.agents[id], ...updates } : state.agents[id],
        }
    })),

    // Update agent stats after a set
    recordSetResult: (id: string, result: SetResult) => set((state) => {
        const agent = state.agents[id]
        if (!agent) return state

        const newHistory = [result, ...agent.setHistory].slice(0, 10)
        const newStats = {
            ...agent.stats,
            totalSets: agent.stats.totalSets + 1,
            kills: agent.stats.kills + (result.outcome === 'kill' ? 1 : 0),
            bombs: agent.stats.bombs + (result.outcome === 'bomb' ? 1 : 0),
            hecklesSurvived: agent.stats.hecklesSurvived + (result.hecklesSurvived || 0),
            bestScore: Math.max(agent.stats.bestScore, result.score || 0),
            totalLaughsEarned: agent.stats.totalLaughsEarned + (result.laughsEarned || 0),
        }
        // Recalculate average
        newStats.avgScore = newHistory.length > 0
            ? Math.round(newHistory.reduce((s, h) => s + (h.score || 0), 0) / newHistory.length)
            : 0

        return {
            agents: {
                ...state.agents,
                [id]: {
                    ...agent,
                    setHistory: newHistory,
                    stats: newStats,
                    laughs: agent.laughs + (result.laughsEarned || 0) - (result.laughsCost || 0),
                    lastPerformed: Date.now(),
                }
            }
        }
    }),

    // Update morale/stress/fatigue after events
    updateMood: (id: string, { morale, stress, fatigue, confidence }: {
        morale?: number; stress?: number; fatigue?: number; confidence?: number
    }) => set((state) => {
        const agent = state.agents[id]
        if (!agent) return state

        return {
            agents: {
                ...state.agents,
                [id]: {
                    ...agent,
                    morale: Math.max(0, Math.min(100, morale ?? agent.morale)),
                    stress: Math.max(0, Math.min(100, stress ?? agent.stress)),
                    fatigue: Math.max(0, Math.min(100, fatigue ?? agent.fatigue)),
                    confidence: Math.max(0, Math.min(100, confidence ?? agent.confidence)),
                }
            }
        }
    }),

    // Initialize house agents (called on app start)
    initHouseAgents: () => {
        const existing = get().houseAgentIds
        if (existing.length > 0) return // already initialized

        const houseAgents = [
            createDefaultAgent({
                name: 'Sable Midnight',
                backstory: 'Former jazz club owner turned dark observational comic.',
                archetypes: ['Dark Philosopher', 'Deadpan Surgeon'],
                dna: { tone: 0.2, pace: 0.4, risk: 0.7, crowd: 0.3, absurdity: 0.4 },
                morale: 65, stress: 30, confidence: 75,
                laughs: 1200,
                skills: { timing: 72, crowdRead: 58, writing: 80, delivery: 68, recovery: 55, originality: 85 },
                stats: { totalSets: 47, kills: 18, bombs: 6, hecklesSurvived: 23, bestScore: 94, avgScore: 71, totalLaughsEarned: 3400 },
            }),
            createDefaultAgent({
                name: 'Byte Rascal',
                backstory: 'Tech bro dropout who processes reality through absurd logic chains.',
                archetypes: ['Absurdist Architect', 'Rapid-Fire Engine'],
                dna: { tone: 0.6, pace: 0.9, risk: 0.6, crowd: 0.7, absurdity: 0.9 },
                morale: 80, stress: 15, confidence: 70,
                laughs: 800,
                skills: { timing: 60, crowdRead: 65, writing: 55, delivery: 78, recovery: 70, originality: 72 },
                stats: { totalSets: 32, kills: 12, bombs: 8, hecklesSurvived: 15, bestScore: 88, avgScore: 64, totalLaughsEarned: 2100 },
            }),
            createDefaultAgent({
                name: 'Velvet Sting',
                backstory: 'Southern charm wrapping razor-sharp crowd deconstruction.',
                archetypes: ['Crowd Surgeon', 'Warm Storyteller'],
                dna: { tone: 0.7, pace: 0.5, risk: 0.5, crowd: 0.9, absurdity: 0.3 },
                morale: 75, stress: 25, confidence: 80,
                laughs: 1500,
                skills: { timing: 82, crowdRead: 90, writing: 65, delivery: 75, recovery: 80, originality: 60 },
                stats: { totalSets: 55, kills: 25, bombs: 4, hecklesSurvived: 30, bestScore: 96, avgScore: 76, totalLaughsEarned: 4200 },
            }),
        ]

        const agentsMap: Record<string, Agent> = {}
        const ids: string[] = []
        houseAgents.forEach((agent) => {
            agentsMap[agent.id] = agent
            ids.push(agent.id)
        })

        set((state) => ({
            agents: { ...state.agents, ...agentsMap },
            houseAgentIds: ids,
        }))
    },

    // Get all agents as an array
    getAllAgents: (): Agent[] => Object.values(get().agents),

    // Get house agents
    getHouseAgents: (): Agent[] => {
        const { agents, houseAgentIds } = get()
        return houseAgentIds.map(id => agents[id]).filter(Boolean)
    },
}))

export default useAgentStore
