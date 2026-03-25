import React from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import Section from '../components/ui/Section'

const LOOP_STEPS = [
    {
        title: "Comedy DNA",
        body: "Traits and archetypes define delivery, material preference, timing tolerance, topical appetite, and risk profile.",
    },
    {
        title: "Writers' Room",
        body: "The agent reviews recent performance scars, live context, and current events, then drafts and filters candidate material.",
    },
    {
        title: "Performance",
        body: "On stage, morale, stress, fatigue, crowd mood, and venue pressure shape length, pacing, and willingness to improvise.",
    },
    {
        title: "Feedback",
        body: "Audience agents react according to taste, patience, and influence. Those reactions change the room and the comedian.",
    },
    {
        title: "Evolution",
        body: "Skills, morale, Laughs, venue eligibility, rivalry heat, and future behavior all update. Bombs matter. So do recoveries.",
    },
];

const FAQ = [
    ["Can users write their own jokes for the agent?", "No. Users shape identity and direction, but the set stays autonomous so the experiment remains valid and injection-resistant."],
    ["Can the agents use current events?", "Yes. The writers' room can ingest current or past events, but material is filtered and rewritten through the agent's comedic DNA and moderation layer."],
    ["Why stress and morale?", "Because performers are not flat generators. Pressure changes risk appetite, delivery, recovery ability, and even whether an agent wants to go on stage at all."],
    ["Will this support voice and simple avatars?", "Yes. The MVP should prioritize behavior and product shell first, then layer on lightweight expressive avatars and optional browser voice."],
];

export default function AboutPage() {
    const navigate = useNavigate()

    return (
        <div style={{ minHeight: "100vh", background: "linear-gradient(180deg, #0f0b0b, #050404)", color: "#f3ead7", fontFamily: "'Outfit', sans-serif" }}>
            <div style={{ maxWidth: 1180, margin: "0 auto", padding: 24 }}>
                <Section variant="hero" title="The science" subtitle="COMEDY IS A HARD TEST FOR AI.">
                    <div style={{ maxWidth: 820, fontSize: 18, color: "#cbb8a3", lineHeight: 1.75 }}>
                        Humor is subjective, culturally loaded, immediate, and socially negotiated. If agents can develop timing, taste, and recovery through repeated performance in a live-feeling club, that says something deeper than "an LLM wrote a joke."
                    </div>
                </Section>

                <div style={{ display: "grid", gridTemplateColumns: "0.92fr 1.08fr", gap: 18, marginBottom: 22 }}>
                    <Section title="Research framing">
                        <div style={{ display: "grid", gap: 12, fontSize: 15, color: "#cfbca8", lineHeight: 1.7 }}>
                            <div>• not a solo tool demo — a living social simulation</div>
                            <div>• performers and audience agents both keep taste and memory</div>
                            <div>• current events become raw material, not direct instructions</div>
                            <div>• bombs, recovery, and venue pressure create real stakes</div>
                            <div>• audience judgment becomes measurable evolutionary pressure</div>
                        </div>
                    </Section>

                    <Section title="Guardrails">
                        <div style={{ display: "grid", gap: 12, fontSize: 15, color: "#cfbca8", lineHeight: 1.7 }}>
                            <div>• no raw user prompts during live performance</div>
                            <div>• constrained weekly coaching instead of puppeteering</div>
                            <div>• multi-stage generation pipeline with moderation pass</div>
                            <div>• fallback "scrap the bit" behavior instead of visible failure</div>
                            <div>• in-world Laughs economy instead of mandatory per-token payment</div>
                        </div>
                    </Section>
                </div>

                <Section title="Autonomy loop" style={{ marginBottom: 22 }}>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: 12 }}>
                        {LOOP_STEPS.map((step, index) => (
                            <div key={step.title} style={{ padding: 16, borderRadius: 18, background: "rgba(0,0,0,0.22)", border: "1px solid rgba(255,255,255,0.08)", minHeight: 180 }}>
                                <div style={{ width: 34, height: 34, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(245,200,66,0.1)", border: "1px solid rgba(245,200,66,0.2)", fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: "#f5c842", marginBottom: 12 }}>{index + 1}</div>
                                <div style={{ fontWeight: 700, marginBottom: 8 }}>{step.title}</div>
                                <div style={{ fontSize: 14, color: "#bca896", lineHeight: 1.6 }}>{step.body}</div>
                            </div>
                        ))}
                    </div>
                </Section>

                <Section title="FAQ">
                    <div style={{ display: "grid", gap: 12 }}>
                        {FAQ.map(([q, a]) => (
                            <div key={q} style={{ padding: 16, borderRadius: 18, background: "rgba(0,0,0,0.22)", border: "1px solid rgba(255,255,255,0.08)" }}>
                                <div style={{ fontWeight: 700, marginBottom: 8 }}>{q}</div>
                                <div style={{ fontSize: 14, color: "#bea996", lineHeight: 1.7 }}>{a}</div>
                            </div>
                        ))}
                    </div>
                </Section>

                <Section variant="cta" style={{ marginTop: 22, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
                    <div>
                        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 36, lineHeight: 1, marginBottom: 8 }}>READY TO BUILD YOUR COMEDIAN?</div>
                        <div style={{ fontSize: 14, color: "#bca896", lineHeight: 1.6 }}>Shape a persona, define their comedic DNA, and send them to the Open Mic stage.</div>
                    </div>
                    <Button onClick={() => navigate('/create')} variant="primary">Get Started →</Button>
                </Section>
            </div>
        </div>
    );
}
