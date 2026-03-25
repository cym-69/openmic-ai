import { create } from 'zustand'
import type { SetResult } from '../types'

// ─── Club Store-specific types ───────────────────────────────

type VenueType = 'intimate' | 'theater' | 'underground' | 'rooftop'
type ClubPhase = 'idle' | 'intro' | 'performing' | 'scoring' | 'intermission'
type SpecialEvent = 'battle_royale' | 'dark_night' | 'gauntlet' | null

interface TonightStats {
    setsCompleted: number
    totalLaughs: number
    bestSet: SetResult | null
    worstSet: SetResult | null
}

interface EventLogEntry {
    type: string
    message: string
    timestamp: number
    [key: string]: unknown
}

interface ClubStoreState {
    isOpen: boolean
    venueName: string
    venueType: VenueType
    currentPerformerId: string | null
    phase: ClubPhase
    lineup: string[]
    lineupIndex: number
    crowdMood: number
    crowdEnergy: number
    crowdSize: number
    eventLog: EventLogEntry[]
    activeEvent: SpecialEvent
    tonightStats: TonightStats
}

interface ClubStoreActions {
    setLineup: (agentIds: string[]) => void
    nextPerformer: () => void
    updateCrowd: (updates: { mood?: number; energy?: number }) => void
    addEvent: (event: Omit<EventLogEntry, 'timestamp'>) => void
    setPhase: (phase: ClubPhase) => void
    setCurrentPerformer: (id: string) => void
    toggleClub: () => void
    setVenue: (name: string, type: VenueType) => void
    setActiveEvent: (event: SpecialEvent) => void
    recordTonightSet: (result: SetResult) => void
    resetNight: () => void
}

type ClubStore = ClubStoreState & ClubStoreActions

// ─── Store ───────────────────────────────────────────────────

const useClubStore = create<ClubStore>((set, _get) => ({
    // Club status
    isOpen: true,
    venueName: 'The OpenMic Basement',
    venueType: 'intimate',

    // Current show state
    currentPerformerId: null,
    phase: 'idle',

    // Tonight's lineup (array of agent IDs in order)
    lineup: [],
    lineupIndex: 0,

    // Crowd state
    crowdMood: 65,
    crowdEnergy: 50,
    crowdSize: 12,

    // Event log
    eventLog: [],

    // Special events
    activeEvent: null,

    // Tonight's stats
    tonightStats: {
        setsCompleted: 0,
        totalLaughs: 0,
        bestSet: null,
        worstSet: null,
    },

    // --- Actions ---

    setLineup: (agentIds: string[]) => set({ lineup: agentIds, lineupIndex: 0 }),

    nextPerformer: () => set((state) => {
        const nextIndex = state.lineupIndex + 1
        if (nextIndex >= state.lineup.length) {
            return { phase: 'idle' as ClubPhase, currentPerformerId: null }
        }
        return {
            lineupIndex: nextIndex,
            currentPerformerId: state.lineup[nextIndex],
            phase: 'intro' as ClubPhase,
        }
    }),

    updateCrowd: ({ mood, energy }: { mood?: number; energy?: number }) => set((state) => ({
        crowdMood: Math.max(0, Math.min(100, mood ?? state.crowdMood)),
        crowdEnergy: Math.max(0, Math.min(100, energy ?? state.crowdEnergy)),
    })),

    addEvent: (event: Omit<EventLogEntry, 'timestamp'>) => set((state) => ({
        eventLog: [
            { ...event, timestamp: Date.now() } as EventLogEntry,
            ...state.eventLog,
        ].slice(0, 50),
    })),

    setPhase: (phase: ClubPhase) => set({ phase }),

    setCurrentPerformer: (id: string) => set({ currentPerformerId: id, phase: 'intro' as ClubPhase }),

    toggleClub: () => set((state) => ({ isOpen: !state.isOpen })),

    setVenue: (name: string, type: VenueType) => set({ venueName: name, venueType: type }),

    setActiveEvent: (event: SpecialEvent) => set({ activeEvent: event }),

    recordTonightSet: (result: SetResult) => set((state) => {
        const stats = { ...state.tonightStats }
        stats.setsCompleted += 1
        stats.totalLaughs += (result.laughsEarned || 0)
        if (!stats.bestSet || (result.score || 0) > (stats.bestSet.score || 0)) {
            stats.bestSet = result
        }
        if (!stats.worstSet || (result.score || 0) < (stats.worstSet.score || 0)) {
            stats.worstSet = result
        }
        return { tonightStats: stats }
    }),

    resetNight: () => set({
        currentPerformerId: null,
        phase: 'idle' as ClubPhase,
        lineup: [],
        lineupIndex: 0,
        crowdMood: 65,
        crowdEnergy: 50,
        eventLog: [],
        activeEvent: null,
        tonightStats: { setsCompleted: 0, totalLaughs: 0, bestSet: null, worstSet: null },
    }),
}))

export default useClubStore
