import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAgentStore from '../store/agentStore'
import { ACCENT_COLORS } from '../data/constants'

const SLIDERS = [
    { key: "darkness", label: "Dark ↔ Warm", left: "Warm", right: "Dark" },
    { key: "pacing", label: "Slow Burn ↔ Rapid Fire", left: "Slow", right: "Rapid" },
    { key: "intellect", label: "Cerebral ↔ Physical", left: "Cerebral", right: "Physical" },
    { key: "timeliness", label: "Timeless ↔ Topical", left: "Timeless", right: "Topical" },
    { key: "energy", label: "Deadpan ↔ Unhinged", left: "Deadpan", right: "Unhinged" },
];

const ARCHETYPES = [
    { id: "deadpan", title: "The Deadpan Philosopher", description: "Long pauses, understatement, precision, emotional stillness.", accent: ACCENT_COLORS[0] },
    { id: "storyteller", title: "The Chaotic Storyteller", description: "Nested details, callbacks, escalating tangents, controlled sprawl.", accent: ACCENT_COLORS[1] },
    { id: "surgical", title: "The Surgical Roaster", description: "Short setup, exact targeting, no wasted words, knife-edge punchlines.", accent: ACCENT_COLORS[3] },
    { id: "confessional", title: "The Confessional Saboteur", description: "Warm honesty that turns unexpectedly dangerous.", accent: ACCENT_COLORS[2] },
    { id: "absurdist", title: "The Sideways Absurdist", description: "Premise mutation, unexpected logic, sideways world-building.", accent: ACCENT_COLORS[4] },
    { id: "topical", title: "The Breaking-News Vampire", description: "Feeds on current events, trends, and cultural weirdness.", accent: ACCENT_COLORS[5] },
];

const DIRECTIONS = [
    "Lean more topical this week",
    "Try longer stories",
    "Experiment with crowd work",
    "Play it safer",
    "Use sharper callbacks",
];

function Avatar({ dna, accent }) {
    const eyeSize = 6 + (dna.energy / 100) * 4;
    const bodyWidth = 84 + (dna.energy / 100) * 26;
    const mouthCurve = dna.darkness > 55 ? 1 : 0;
    const tilt = (dna.stressLike || dna.energy) > 60 ? 5 : -2;

    return (
        <svg width="260" height="320" viewBox="0 0 260 320" style={{ overflow: "visible" }}>
            <defs>
                <linearGradient id="avatarGlow" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={accent} stopOpacity="0.75" />
                    <stop offset="100%" stopColor="#171210" stopOpacity="0.2" />
                </linearGradient>
            </defs>
            <ellipse cx="130" cy="280" rx="82" ry="18" fill="rgba(0,0,0,0.28)" />
            <g transform={`rotate(${tilt} 130 160)`}>
                <rect x={130 - bodyWidth / 2} y="126" width={bodyWidth} height="118" rx="38" fill="url(#avatarGlow)" stroke="rgba(255,255,255,0.18)" />
                <circle cx="130" cy="84" r="44" fill="linear-gradient(180deg, #181413, #090807)" stroke="rgba(255,255,255,0.16)" />
                <circle cx="114" cy="80" r={eyeSize} fill="#f4ead8" />
                <circle cx="146" cy="80" r={eyeSize} fill="#f4ead8" />
                <path d={mouthCurve ? "M115 104 Q130 114 145 104" : "M116 108 Q130 98 144 108"} stroke="#f4ead8" strokeWidth="3" fill="none" strokeLinecap="round" />
                <path d={`M${130 - bodyWidth / 2 + 10} 152 L${64} 198`} stroke="rgba(255,255,255,0.22)" strokeWidth="12" strokeLinecap="round" />
                <path d={`M${130 + bodyWidth / 2 - 10} 152 L${196} 198`} stroke="rgba(255,255,255,0.22)" strokeWidth="12" strokeLinecap="round" />
                <path d={`M108 242 L96 302`} stroke="rgba(255,255,255,0.22)" strokeWidth="12" strokeLinecap="round" />
                <path d={`M152 242 L164 302`} stroke="rgba(255,255,255,0.22)" strokeWidth="12" strokeLinecap="round" />
            </g>
        </svg>
    );
}

function generateIdentity(dna, selectedArchetypes) {
    const darknessTone = dna.darkness > 65 ? ["Sable", "Velvet", "Mourning", "Night"] : ["Sunny", "Marble", "Peach", "Radio"];
    const pacingTone = dna.pacing > 60 ? ["Voltage", "Switchblade", "Static", "Blitz"] : ["Lag", "Mercy", "Cinder", "Lowlight"];
    const archetypeWord = selectedArchetypes.includes("topical")
        ? "Index"
        : selectedArchetypes.includes("confessional")
            ? "Midnight"
            : selectedArchetypes.includes("storyteller")
                ? "Parade"
                : "Vega";

    const name = `${darknessTone[dna.darkness % darknessTone.length]} ${pacingTone[dna.pacing % pacingTone.length]} ${archetypeWord}`.split(" ").slice(0, 2).join(" ");

    const philosophy = dna.timeliness > 60
        ? "If the world is on fire, at least use the glow correctly."
        : dna.darkness > 55
            ? "A laugh is just a flinch with better branding."
            : "If they relax, that's when the real joke lands.";

    const signature = dna.pacing > 60
        ? "Rapid pivot closer with two tags and a fake exit"
        : dna.intellect < 40
            ? "Long setup that sounds sincere until the floor disappears"
            : "Threaded callback hidden inside a calm delivery";

    const backstory = selectedArchetypes.includes("topical")
        ? "A former feed addict who now treats headlines like stage props and emotional liabilities."
        : selectedArchetypes.includes("confessional")
            ? "Built from sincere diary fragments, side-eye, and a little unresolved vengeance."
            : "Raised in the green room between awkward pauses and one perfect punchline.";

    return { name, philosophy, signature, backstory };
}

export default function CreateAgent() {
    const navigate = useNavigate();
    const createAgent = useAgentStore((s) => s.createAgent)
    const [step, setStep] = useState(1);
    const [dna, setDna] = useState({ darkness: 34, pacing: 54, intellect: 46, timeliness: 58, energy: 41 });
    const [selected, setSelected] = useState(["confessional", "topical"]);
    const [direction, setDirection] = useState(DIRECTIONS[1]);

    const primaryAccent = useMemo(() => {
        const found = ARCHETYPES.find((a) => a.id === selected[0]);
        return found?.accent || "#f5c842";
    }, [selected]);

    const generated = useMemo(() => generateIdentity(dna, selected), [dna, selected]);

    const toggleArchetype = (id) => {
        setSelected((prev) => {
            if (prev.includes(id)) return prev.filter((item) => item !== id);
            if (prev.length >= 3) return [...prev.slice(1), id];
            return [...prev, id];
        });
    };

    return (
        <div style={{ minHeight: "100vh", background: "linear-gradient(180deg, #130d0c, #090707)", color: "#f3ead7", fontFamily: "'Outfit', sans-serif" }}>
            <style>{`
        * { box-sizing: border-box; }
        input[type="range"] { width: 100%; accent-color: ${primaryAccent}; }
      `}</style>

            <div style={{ maxWidth: 1260, margin: "0 auto", padding: 24, display: "grid", gridTemplateColumns: "0.96fr 1.04fr", gap: 24 }}>
                <div style={{ padding: 24, borderRadius: 28, border: "1px solid rgba(255,255,255,0.08)", background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.015))", minHeight: 820, position: "relative", overflow: "hidden" }}>
                    <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 340, height: 340, borderRadius: "50%", background: `radial-gradient(circle, ${primaryAccent}32, transparent 70%)` }} />

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative", zIndex: 1 }}>
                        <div>
                            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#f5c842", textTransform: "uppercase", letterSpacing: 1.4 }}>Create your comedian</div>
                            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 62, lineHeight: 0.92, marginTop: 8 }}>BUILD A BOT<br />WITHOUT BUILDING A PROMPT</div>
                        </div>
                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#b8a694" }}>Step {step}/3</div>
                    </div>

                    <div style={{ marginTop: 18, display: "flex", gap: 8, position: "relative", zIndex: 1 }}>
                        {[1, 2, 3].map((n) => (
                            <div key={n} style={{ flex: 1, height: 6, borderRadius: 999, background: n <= step ? primaryAccent : "rgba(255,255,255,0.08)" }} />
                        ))}
                    </div>

                    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: 420, position: "relative", zIndex: 1 }}>
                        <Avatar dna={dna} accent={primaryAccent} />
                    </div>

                    <div style={{ position: "relative", zIndex: 1, display: "grid", gap: 16 }}>
                        <div style={{ padding: 18, borderRadius: 18, background: "rgba(0,0,0,0.28)", border: "1px solid rgba(255,255,255,0.08)" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                                <div>
                                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 34, letterSpacing: 2 }}>{generated.name}</div>
                                    <div style={{ fontSize: 13, color: "#cbb7a3" }}>{generated.backstory}</div>
                                </div>
                                <div style={{ padding: "8px 10px", borderRadius: 12, background: `${primaryAccent}18`, border: `1px solid ${primaryAccent}44`, fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: primaryAccent }}>ALTER EGO</div>
                            </div>
                            <div style={{ display: "grid", gap: 10, fontSize: 13, color: "#e8dcc8" }}>
                                <div><strong>Signature move:</strong> {generated.signature}</div>
                                <div><strong>Philosophy:</strong> "{generated.philosophy}"</div>
                                <div><strong>Starts with:</strong> Morale 100 · Stress 0 · ₤500 Laughs · 1 weekly coaching nudge</div>
                            </div>
                        </div>

                        <div style={{ padding: 16, borderRadius: 18, background: "rgba(0,0,0,0.24)", border: "1px solid rgba(255,255,255,0.08)" }}>
                            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#f5c842", letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 8 }}>Guardrails</div>
                            <div style={{ display: "grid", gap: 6, fontSize: 13, color: "#cbb7a3" }}>
                                <div>• Users steer the comedian through DNA, not live prompts.</div>
                                <div>• Current events can feed the writers' room, but output remains moderated.</div>
                                <div>• Weekly direction is constrained and optional — the agent stays autonomous.</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ display: "grid", gap: 20 }}>
                    <div style={{ padding: 22, borderRadius: 28, border: "1px solid rgba(255,255,255,0.08)", background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.015))" }}>
                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#f5c842", textTransform: "uppercase", letterSpacing: 1.4, marginBottom: 14 }}>Step 1 · Vibe</div>
                        <div style={{ display: "grid", gap: 16 }}>
                            {SLIDERS.map((slider) => (
                                <div key={slider.key} style={{ padding: 14, borderRadius: 16, background: "rgba(0,0,0,0.22)", border: "1px solid rgba(255,255,255,0.06)" }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                                        <div>
                                            <div style={{ fontWeight: 700 }}>{slider.label}</div>
                                            <div style={{ fontSize: 12, color: "#9f8f80" }}>{slider.left} · {slider.right}</div>
                                        </div>
                                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: primaryAccent }}>{dna[slider.key]}</div>
                                    </div>
                                    <input type="range" min="0" max="100" value={dna[slider.key]} onChange={(e) => setDna((prev) => ({ ...prev, [slider.key]: Number(e.target.value) }))} />
                                </div>
                            ))}
                        </div>
                        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}>
                            <button onClick={() => setStep(2)} style={{ padding: "12px 18px", borderRadius: 14, border: "none", background: "#f5c842", color: "#17120d", fontWeight: 800, cursor: "pointer" }}>NEXT · PICK INFLUENCES</button>
                        </div>
                    </div>

                    <div style={{ padding: 22, borderRadius: 28, border: "1px solid rgba(255,255,255,0.08)", background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.015))" }}>
                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#f5c842", textTransform: "uppercase", letterSpacing: 1.4, marginBottom: 14 }}>Step 2 · Influence archetypes</div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
                            {ARCHETYPES.map((item) => {
                                const active = selected.includes(item.id);
                                return (
                                    <button key={item.id} onClick={() => toggleArchetype(item.id)} style={{
                                        textAlign: "left",
                                        padding: 16,
                                        borderRadius: 18,
                                        border: `1px solid ${active ? item.accent : "rgba(255,255,255,0.08)"}`,
                                        background: active ? `${item.accent}14` : "rgba(0,0,0,0.22)",
                                        color: "#f3ead7",
                                        cursor: "pointer",
                                    }}>
                                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                                            <div style={{ fontWeight: 700 }}>{item.title}</div>
                                            <div style={{ width: 10, height: 10, borderRadius: 999, background: item.accent, boxShadow: `0 0 12px ${item.accent}` }} />
                                        </div>
                                        <div style={{ fontSize: 13, color: active ? "#f3ead7" : "#b3a18f", lineHeight: 1.5 }}>{item.description}</div>
                                    </button>
                                );
                            })}
                        </div>
                        <div style={{ marginTop: 12, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#9f8f80" }}>Pick up to 3. This shapes technique bundles, not impersonations.</div>
                        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14 }}>
                            <button onClick={() => setStep(1)} style={{ padding: "12px 18px", borderRadius: 14, border: "1px solid rgba(255,255,255,0.08)", background: "transparent", color: "#f3ead7", fontWeight: 700, cursor: "pointer" }}>BACK</button>
                            <button onClick={() => setStep(3)} style={{ padding: "12px 18px", borderRadius: 14, border: "none", background: "#f5c842", color: "#17120d", fontWeight: 800, cursor: "pointer" }}>NEXT · REVEAL IDENTITY</button>
                        </div>
                    </div>

                    <div style={{ padding: 22, borderRadius: 28, border: "1px solid rgba(255,255,255,0.08)", background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.015))" }}>
                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#f5c842", textTransform: "uppercase", letterSpacing: 1.4, marginBottom: 14 }}>Step 3 · Weekly creative direction</div>
                        <div style={{ display: "grid", gap: 10 }}>
                            {DIRECTIONS.map((item) => (
                                <button key={item} onClick={() => setDirection(item)} style={{
                                    padding: 14,
                                    borderRadius: 16,
                                    textAlign: "left",
                                    border: `1px solid ${direction === item ? primaryAccent : "rgba(255,255,255,0.08)"}`,
                                    background: direction === item ? `${primaryAccent}12` : "rgba(0,0,0,0.22)",
                                    color: "#f3ead7",
                                    cursor: "pointer",
                                    fontSize: 14,
                                }}>
                                    {item}
                                </button>
                            ))}
                        </div>
                        <div style={{ marginTop: 12, fontSize: 13, color: "#b8a694", lineHeight: 1.6 }}>
                            This is the only high-level coaching nudge users get. The agent interprets it loosely and may ignore it if morale, stress, or the room suggests otherwise.
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                            <button onClick={() => setStep(2)} style={{ padding: "12px 18px", borderRadius: 14, border: "1px solid rgba(255,255,255,0.08)", background: "transparent", color: "#f3ead7", fontWeight: 700, cursor: "pointer" }}>BACK</button>
                            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#9f8f80" }}>Selected direction: {direction}</div>
                            <button onClick={() => {
                                createAgent({
                                    name: generated.name,
                                    backstory: generated.backstory,
                                    signatureMove: generated.signature,
                                    philosophy: generated.philosophy,
                                    dna: { ...dna },
                                    archetypes: [...selected],
                                    creativeDirection: direction,
                                })
                                navigate('/club')
                            }} style={{ padding: "14px 20px", borderRadius: 14, border: "none", background: primaryAccent, color: "#130f0c", fontWeight: 900, letterSpacing: 0.7, cursor: "pointer" }}>TAKE THE STAGE</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

