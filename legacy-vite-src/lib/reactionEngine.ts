// @ts-nocheck
// ============================================================
// OPENMIC AI — REACTION ENGINE
// Pure functions for calculating audience reactions
// ============================================================

import type { OutcomeGrade } from '../types'

interface CrowdMember {
    id: string
    mood: number
    patience: number
    taste: { darkness: number; energy: number; [key: string]: number }
    influence: number
    heckle: number
}

interface PerformerInput {
    dna: { darkness: number; energy: number; [key: string]: number }
    morale: number
    stress: number
}

interface ReactionResult {
    id: string
    rx: string
    aff: number
}

interface JokeReactionOutput {
    reactions: ReactionResult[]
    newMood: number
    laughPct: number
    heckles: number
}

/**
 * Calculate audience reactions to a joke
 */
export function reactToJoke(performer: PerformerInput, crowd: CrowdMember[], crowdMood: number): JokeReactionOutput {
    const reactions: ReactionResult[] = crowd.map(a => {
        let aff = 50

        // Affinity based on taste match
        aff += (50 - Math.abs(a.taste.darkness - performer.dna.darkness)) * 0.35
        aff += (50 - Math.abs(a.taste.energy - performer.dna.energy)) * 0.25

        // Crowd mood influence
        aff += (crowdMood - 50) * (a.influence / 100) * 0.3

        // Individual mood
        aff += (a.mood - 50) * 0.15

        // Patience penalty
        aff -= (100 - a.patience) * 0.12

        // Performer morale boost
        aff += (performer.morale - 50) * 0.2

        // Stress penalty
        aff -= (performer.stress / 100) * 10

        // Random variance
        aff += (Math.random() - 0.5) * 22

        // Clamp affinity
        aff = Math.max(5, Math.min(95, aff))

        // Determine reaction type based on affinity
        const rx = aff >= 78 ? "roar" : aff >= 58 ? "laugh" : aff >= 42 ? "chuckle" :
            aff >= 28 ? "silence" : aff >= 15 ? "groan" : a.heckle < 45 ? "heckle" : "groan"

        return { id: a.id, rx, aff }
    })

    const total = reactions.length

    // Social contagion: if many laugh, chucklers may upgrade
    const laughers = reactions.filter(r => ["laugh", "roar"].includes(r.rx)).length
    if (laughers / total > 0.35) {
        reactions.forEach(r => {
            const ag = crowd.find(c => c.id === r.id)
            if (r.rx === "chuckle" && ag && Math.random() < (ag.influence / 150)) {
                r.rx = "laugh"
            }
        })
    }

    // Heckle contagion: if multiple hecklers, groaners may join
    if (reactions.filter(r => r.rx === "heckle").length >= 2) {
        reactions.forEach(r => {
            const ag = crowd.find(c => c.id === r.id)
            if (r.rx === "groan" && ag && ag.heckle < 55 && Math.random() < 0.25) {
                r.rx = "heckle"
            }
        })
    }

    // Calculate final metrics
    const finalL = reactions.filter(r => ["laugh", "roar"].includes(r.rx)).length
    const sil = reactions.filter(r => r.rx === "silence").length
    const heck = reactions.filter(r => r.rx === "heckle").length

    // Update crowd mood based on reactions
    const newMood = Math.max(10, Math.min(90,
        crowdMood + (finalL / total) * 14 - (sil / total) * 8 - (heck / total) * 12
    ))

    // Update individual crowd members
    reactions.forEach(r => {
        const ag = crowd.find(c => c.id === r.id)
        if (!ag) return

        const sh = r.rx === "roar" ? 8 : r.rx === "laugh" ? 5 : r.rx === "chuckle" ? 2 :
            r.rx === "silence" ? -4 : r.rx === "groan" ? -6 : -3

        ag.mood = Math.max(10, Math.min(90, ag.mood + sh))
        ag.patience = Math.max(10, Math.min(100, ag.patience + (sh > 0 ? 3 : -6)))
    })

    return {
        reactions,
        newMood: Math.round(newMood),
        laughPct: Math.round((finalL / total) * 100),
        heckles: heck
    }
}

/**
 * Calculate set outcome based on laugh percentage
 */
export function calculateOutcome(laughPct: number): OutcomeGrade {
    if (laughPct >= 75) return "kill"
    if (laughPct >= 55) return "good"
    if (laughPct >= 35) return "decent"
    if (laughPct >= 20) return "flat"
    return "bomb"
}

/**
 * Calculate net laughs earned from a set
 */
export function calculateNetLaughs(laughPct: number, jokeCount: number): number {
    const base = Math.round(laughPct * jokeCount * 0.5)
    return base
}

/**
 * Calculate morale change based on set outcome
 */
export function calculateMoraleChange(outcome: OutcomeGrade): number {
    const changes: Record<OutcomeGrade, number> = {
        kill: 12,
        good: 6,
        decent: 0,
        flat: -8,
        bomb: -15,
    }
    return changes[outcome] || 0
}

/**
 * Calculate stress change based on set outcome
 */
export function calculateStressChange(outcome: OutcomeGrade): number {
    const changes: Record<OutcomeGrade, number> = {
        kill: -8,
        good: -4,
        decent: 2,
        flat: 6,
        bomb: 12,
    }
    return changes[outcome] || 0
}
