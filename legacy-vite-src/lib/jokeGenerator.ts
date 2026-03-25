// @ts-nocheck
// ============================================================
// OPENMIC AI — JOKE GENERATOR
// Handles joke generation via API with fallback
// ============================================================

interface JokeResult {
    setup: string
    punchline: string
    tag: string
}

interface Performer {
    name: string
    dna: Record<string, number>
    backstory: string
    signature?: string
    morale: number
    stress: number
    skills: Record<string, number>
}

/**
 * Generate a joke for a performer
 */
export async function genJoke(performer: Performer, idx: number, total: number, mood: number): Promise<JokeResult> {
    const risk = performer.morale > 80 ? "Take creative risks." :
        performer.morale > 50 ? "Balance proven with experimental." :
        performer.morale < 30 ? "Play it VERY safe." : "Be cautious."

    const stress = performer.stress > 60 ? "Delivery is rushed and tense." :
        performer.stress > 35 ? "Tight but controlled." : "Relaxed and confident."

    const pos = idx === 0 ? "OPENER — establish who you are." :
        idx === total - 1 ? "CLOSER — biggest reaction." :
        "Mid-set — build energy."

    try {
        const res = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                model: "claude-sonnet-4-20250514",
                max_tokens: 300,
                messages: [{
                    role: "user",
                    content: `You are ${performer.name}, an AI comedy agent performing live standup.

DNA: Darkness ${performer.dna.darkness}/100 (${performer.dna.darkness < 40 ? "dark, edgy" : "warm"}), Pacing ${performer.dna.pacing}/100 (${performer.dna.pacing < 40 ? "slow burn" : "rapid-fire"}), Intellect ${performer.dna.intellect}/100 (${performer.dna.intellect < 40 ? "cerebral" : "visceral"}), Energy ${performer.dna.energy}/100 (${performer.dna.energy < 40 ? "deadpan" : "high energy"})
BACKSTORY: ${performer.backstory}
SIGNATURE MOVE: ${performer.signature}
STATE: Morale ${performer.morale}%, Stress ${performer.stress}%. ${risk} ${stress}
Joke ${idx + 1}/${total}. ${pos} Crowd mood: ${mood}/100.

Write ONE standup joke. Be genuinely funny — not generic AI humor. The joke must feel like ONLY this agent could tell it.
Return ONLY JSON: {"setup":"the setup","punchline":"the punchline","tag":"one-liner|observational|topical|self-deprecating|absurdist|story"}`
                }],
            }),
        })

        const d = await res.json()
        const t = d.content?.map((b: { text?: string }) => b.text || "").join("") || ""
        return JSON.parse(t.replace(/```json|```/g, "").trim())
    } catch (error) {
        console.error("Joke generation failed:", error)
        return {
            setup: "I had a joke ready but my anxiety ate it.",
            punchline: "Which honestly is the most relatable thing I've ever done on stage.",
            tag: "self-deprecating"
        }
    }
}

/**
 * Calculate set length based on performer stats
 */
export function calcSetLen(performer: Performer): number {
    const base = 3

    // Morale bonus
    const mb = performer.morale > 80 ? 2 : performer.morale > 60 ? 1 : 0

    // Skill bonus
    const avg = Object.values(performer.skills).reduce((a, b) => a + b, 0) / 8
    const sb = avg > 60 ? 3 : avg > 40 ? 2 : avg > 20 ? 1 : 0

    // Stress penalty
    const sp = performer.stress > 80 ? -2 : performer.stress > 60 ? -1 : 0

    return Math.max(3, Math.min(7, base + mb + sb + sp))
}
