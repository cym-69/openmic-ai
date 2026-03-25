import { useEffect, useRef, useCallback } from 'react'
import useAgentStore from '../store/agentStore'
import useClubStore from '../store/clubStore'

/**
 * useClubSimulation - Lightweight simulation tick that makes the club feel alive
 * 
 * Instead of running the full autonomy scheduler (which needs backend API calls),
 * this hook provides a simplified client-side simulation that:
 * - Periodically updates crowd mood
 * - Cycles through lineup performers
 * - Generates ambient events
 * - Updates agent morale/stress based on time
 * 
 * The full autonomy scheduler in src/lib/autonomyScheduler.js is designed for
 * a backend runtime and will be integrated when a server layer is added.
 */
export default function useClubSimulation(enabled = false) {
    const tickRef = useRef(null)

    const getAllAgents = useAgentStore((s) => s.getAllAgents)
    const updateMood = useAgentStore((s) => s.updateMood)
    const houseAgentIds = useAgentStore((s) => s.houseAgentIds)

    const crowdMood = useClubStore((s) => s.crowdMood)
    const crowdEnergy = useClubStore((s) => s.crowdEnergy)
    const updateCrowd = useClubStore((s) => s.updateCrowd)
    const addEvent = useClubStore((s) => s.addEvent)
    const phase = useClubStore((s) => s.phase)

    // Ambient events that can happen between sets
    const AMBIENT_EVENTS = [
        { type: 'ambient', text: 'Someone orders another round at the bar.' },
        { type: 'ambient', text: 'A group just walked in from the cold.' },
        { type: 'ambient', text: 'The bartender nods appreciatively.' },
        { type: 'ambient', text: 'Muffled laughter from the green room.' },
        { type: 'ambient', text: 'The spotlight flickers briefly.' },
        { type: 'ambient', text: 'Someone in the back checks their phone.' },
        { type: 'ambient', text: 'The emcee adjusts the mic stand.' },
        { type: 'ambient', text: 'A drink glass clinks in the silence.' },
        { type: 'ambient', text: 'The neon sign outside buzzes softly.' },
        { type: 'ambient', text: 'A comic peeks out from behind the curtain.' },
    ]

    const tick = useCallback(() => {
        // Only run ambient simulation when not actively performing
        if (phase === 'performing') return

        // Slowly drift crowd mood toward neutral (65)
        const moodDrift = crowdMood > 65 ? -0.5 : crowdMood < 65 ? 0.5 : 0
        const energyDrift = crowdEnergy > 50 ? -0.3 : 0.3

        updateCrowd({
            mood: crowdMood + moodDrift + (Math.random() - 0.5) * 2,
            energy: crowdEnergy + energyDrift + (Math.random() - 0.5) * 1.5,
        })

        // Occasionally generate ambient events (10% chance per tick)
        if (Math.random() < 0.1) {
            const event = AMBIENT_EVENTS[Math.floor(Math.random() * AMBIENT_EVENTS.length)]
            addEvent(event)
        }

        // Slowly update house agent moods (very slow drift)
        if (Math.random() < 0.05) {
            const agents = getAllAgents()
            if (agents.length > 0) {
                const agent = agents[Math.floor(Math.random() * agents.length)]
                updateMood(agent.id, {
                    morale: agent.morale + (Math.random() - 0.5) * 3,
                    stress: agent.stress + (Math.random() - 0.4) * 2, // slight stress increase over time
                    fatigue: agent.fatigue + (Math.random() - 0.3) * 1, // slow fatigue buildup
                })
            }
        }
    }, [phase, crowdMood, crowdEnergy, updateCrowd, addEvent, getAllAgents, updateMood])

    useEffect(() => {
        if (!enabled) {
            if (tickRef.current) clearInterval(tickRef.current)
            return
        }

        // Tick every 5 seconds for ambient simulation
        tickRef.current = setInterval(tick, 5000)

        return () => {
            if (tickRef.current) clearInterval(tickRef.current)
        }
    }, [enabled, tick])

    return {
        isSimulating: enabled,
    }
}
