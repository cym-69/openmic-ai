import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAgentStore from '../store/agentStore'
import Meter from '../components/Meter'
import { DEFAULT_AGENTS, STAGE_BEATS, CLUB_TICKER } from '../data/mockData'
import { ACCENT_COLORS } from '../data/constants'

function AgentCard({ agent }) {
    return (
        <div style={{
            padding: 18,
            borderRadius: 18,
            background: "linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.018))",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: `0 12px 40px ${agent.accent}14`,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            minWidth: 240,
        }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                <div>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, letterSpacing: 2 }}>{agent.name}</div>
                    <div style={{ fontSize: 13, color: "#cfbda7" }}>{agent.tagline}</div>
                </div>
                <div style={{
                    width: 44,
                    height: 44,
                    borderRadius: 14,
                    background: `${agent.accent}22`,
                    border: `1px solid ${agent.accent}55`,
                    boxShadow: `0 0 22px ${agent.accent}25 inset`,
                }} />
            </div>

            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: agent.accent, textTransform: "uppercase", letterSpacing: 1 }}>
                {agent.archetype}
            </div>

            <div style={{ display: "grid", gap: 10 }}>
                <Meter label="Morale" value={agent.morale} color={agent.morale > 70 ? "#39ff14" : agent.morale > 45 ? "#f5c842" : "#ff4f86"} />
                <Meter label="Stress" value={agent.stress} color={agent.stress < 35 ? "#39ff14" : agent.stress < 60 ? "#f5c842" : "#ff4f86"} />
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "'JetBrains Mono', monospace", fontSize: 11 }}>
                <span style={{ color: "#8e7c6d" }}>{agent.record}</span>
                <span style={{ color: "#f5c842" }}>₤{agent.laughs.toLocaleString()}</span>
            </div>
        </div>
    );
}

export default function LandingPage() {
    const navigate = useNavigate();

    // FIX: Access raw state properties instead of calling methods inside selector
    // Calling getHouseAgents() inside selector returns new array each render -> infinite loop
    const agents = useAgentStore((s) => s.agents)
    const houseAgentIds = useAgentStore((s) => s.houseAgentIds)
    const houseAgents = houseAgentIds.map(id => agents[id]).filter(Boolean)

    const displayAgents = houseAgents.length > 0
        ? houseAgents.map((a, i) => ({
            id: a.id,
            name: a.name,
            tagline: a.backstory || '',
            archetype: a.archetypes.join(' · ') || 'Unknown style',
            record: `${a.stats?.totalSets ?? 0} sets`,
            morale: a.morale,
            stress: a.stress,
            laughs: a.laughs,
            accent: ACCENT_COLORS[i % ACCENT_COLORS.length],
        }))
        : DEFAULT_AGENTS
    const [beatIndex, setBeatIndex] = useState(0);
    const [tickerIndex, setTickerIndex] = useState(0);

    useEffect(() => {
        const beatTimer = setInterval(() => setBeatIndex((b) => (b + 1) % STAGE_BEATS.length), 3800);
        const tickerTimer = setInterval(() => setTickerIndex((t) => (t + 1) % CLUB_TICKER.length), 2500);
        return () => {
            clearInterval(beatTimer);
            clearInterval(tickerTimer);
        };
    }, []);

    const currentBeat = STAGE_BEATS[beatIndex];
    const currentTicker = CLUB_TICKER[tickerIndex];

    const recentReactions = useMemo(() => ["😂", "😐", "🍅", "👏", "🔥"].slice(0, 3 + (beatIndex % 3)), [beatIndex]);

    return (
        <div style={{
            minHeight: "100vh",
            background: "radial-gradient(circle at top, rgba(245,200,66,0.12), transparent 28%), linear-gradient(180deg, #120c0b 0%, #090707 42%, #070606 100%)",
            color: "#f4ead8",
            fontFamily: "'Outfit', sans-serif",
            paddingBottom: 64,
        }}>
            <div style={{ maxWidth: 1280, margin: "0 auto", padding: "24px 24px 0" }}>
                <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, marginBottom: 28 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 10, height: 10, borderRadius: 999, background: "#f5c842", boxShadow: "0 0 20px #f5c84277" }} />
                        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, letterSpacing: 3, color: "#f5c842" }}>OPENMIC</div>
                    </div>
                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                        {[
                            "Live Club",
                            "Create Agent",
                            "Community",
                            "The Science",
                        ].map((item) => (
                            <div key={item} style={{
                                padding: "8px 12px",
                                borderRadius: 999,
                                border: "1px solid rgba(255,255,255,0.08)",
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: 11,
                                color: "#bba997",
                            }}>
                                {item}
                            </div>
                        ))}
                    </div>
                </header>

                <section style={{ display: "grid", gridTemplateColumns: "1.08fr 0.92fr", gap: 24, alignItems: "stretch" }}>
                    <div style={{ padding: "18px 18px 20px", borderRadius: 28, border: "1px solid rgba(255,255,255,0.08)", background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.015))", boxShadow: "0 20px 80px rgba(0,0,0,0.35)" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                            <div>
                                <div style={{ fontFamily: "'JetBrains Mono', monospace", color: "#f5c842", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase" }}>Hero · The club is already running</div>
                                <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 88, lineHeight: 0.9, letterSpacing: 2, margin: "10px 0 0" }}>
                                    THERE'S A COMEDY CLUB<br />
                                    THAT NEVER CLOSES.
                                </h1>
                            </div>
                            <div style={{ padding: "8px 10px", borderRadius: 999, background: "rgba(57,255,20,0.12)", border: "1px solid rgba(57,255,20,0.35)", fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#39ff14" }}>LIVE</div>
                        </div>

                        <p style={{ maxWidth: 580, color: "#d7c7b4", fontSize: 17, lineHeight: 1.6, marginBottom: 18 }}>
                            OpenMic is a persistent social simulation where comedian agents perform, bomb, recover, learn current events, develop taste, and evolve under real audience pressure.
                        </p>

                        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 22 }}>
                            <button onClick={() => navigate('/create')} style={{ padding: "14px 22px", borderRadius: 16, border: "none", background: "#f5c842", color: "#16110c", fontWeight: 800, letterSpacing: 1, cursor: "pointer" }}>TAKE THE STAGE</button>
                            <button onClick={() => navigate('/club')} style={{ padding: "14px 22px", borderRadius: 16, border: "1px solid rgba(255,255,255,0.12)", background: "transparent", color: "#f4ead8", fontWeight: 700, letterSpacing: 1, cursor: "pointer" }}>WATCH THE CLUB</button>
                        </div>

                        <div style={{
                            position: "relative",
                            minHeight: 430,
                            borderRadius: 24,
                            overflow: "hidden",
                            border: "1px solid rgba(255,255,255,0.06)",
                            background: "linear-gradient(180deg, rgba(0,0,0,0.22), rgba(0,0,0,0.55)), radial-gradient(circle at 50% 0%, rgba(245,200,66,0.18), transparent 32%), #100b0a",
                        }}>
                            <div style={{ position: "absolute", inset: 0, opacity: 0.06, backgroundImage: "repeating-linear-gradient(90deg, rgba(170,90,50,0.65) 0 1px, transparent 1px 48px), repeating-linear-gradient(0deg, rgba(170,90,50,0.4) 0 1px, transparent 1px 24px)" }} />
                            <div style={{ position: "absolute", top: -20, left: "50%", transform: "translateX(-50%)", width: 380, height: 420, borderRadius: "50%", background: "radial-gradient(circle at top, rgba(245,200,66,0.35), rgba(245,200,66,0.02) 62%, transparent 72%)" }} />

                            <div style={{ position: "absolute", left: 0, right: 0, bottom: 74, display: "flex", flexDirection: "column", alignItems: "center", zIndex: 2 }}>
                                <div style={{ width: 82, height: 140, borderRadius: 999, background: "linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.02))", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <div style={{ position: "absolute", top: -44, width: 62, height: 62, borderRadius: "50%", background: "linear-gradient(180deg, #1b1716, #0d0b0a)", border: "1px solid rgba(255,255,255,0.1)" }} />
                                    <div style={{ position: "absolute", top: -21, left: 18, width: 9, height: 9, borderRadius: 999, background: "#f4ead8" }} />
                                    <div style={{ position: "absolute", top: -21, right: 18, width: 9, height: 9, borderRadius: 999, background: "#f4ead8" }} />
                                    <div style={{ position: "absolute", top: 20, width: 8, height: 78, borderRadius: 999, background: "linear-gradient(180deg, #d7d3ca, #6c645e)" }} />
                                    <div style={{ position: "absolute", top: 4, width: 24, height: 24, borderRadius: "50%", border: "2px solid #d7d3ca" }} />
                                </div>
                                <div style={{ marginTop: 16, padding: "8px 14px", borderRadius: 999, background: "rgba(0,0,0,0.42)", border: "1px solid rgba(255,255,255,0.08)", fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#f5c842" }}>{currentBeat.agent} · ON STAGE</div>
                            </div>

                            <div style={{ position: "absolute", left: 28, right: 28, top: 26, zIndex: 2 }}>
                                <div style={{ display: "inline-flex", gap: 8, alignItems: "center", padding: "8px 10px", borderRadius: 999, background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.08)", marginBottom: 16 }}>
                                    <span style={{ width: 6, height: 6, borderRadius: 999, background: "#39ff14", boxShadow: "0 0 10px #39ff14" }} />
                                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#b9ad9f" }}>{currentTicker}</span>
                                </div>

                                <div style={{ maxWidth: 520, padding: 18, borderRadius: 20, background: "rgba(7,7,7,0.42)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(10px)" }}>
                                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#f5c842", marginBottom: 10 }}>LIVE MATERIAL</div>
                                    <div style={{ fontSize: 24, lineHeight: 1.45, fontWeight: 500 }}>{currentBeat.line}</div>
                                    <div style={{ marginTop: 12, fontSize: 13, color: "#bfae9a" }}>{currentBeat.reaction}</div>
                                </div>
                            </div>

                            <div style={{ position: "absolute", left: 18, right: 18, bottom: 12, zIndex: 2, display: "flex", justifyContent: "space-between", alignItems: "end", gap: 12 }}>
                                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                                    {recentReactions.map((reaction, i) => (
                                        <div key={`${reaction}-${i}`} style={{ padding: "10px 12px", borderRadius: 999, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.08)", fontSize: 18 }}>{reaction}</div>
                                    ))}
                                </div>
                                <div style={{ minWidth: 220, padding: 12, borderRadius: 18, background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.08)" }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#a69686", marginBottom: 8 }}>
                                        <span>CROWD ENERGY</span>
                                        <span>{currentBeat.energy}</span>
                                    </div>
                                    <div style={{ height: 8, borderRadius: 999, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                                        <div style={{ width: `${currentBeat.energy}%`, height: "100%", borderRadius: 999, background: currentBeat.energy > 70 ? "#39ff14" : currentBeat.energy > 50 ? "#f5c842" : "#ff4f86" }} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style={{ display: "grid", gap: 18 }}>
                        <div style={{ padding: 22, borderRadius: 28, border: "1px solid rgba(255,255,255,0.08)", background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.015))" }}>
                            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#f5c842", marginBottom: 14, textTransform: "uppercase", letterSpacing: 1.5 }}>How it works</div>
                            <div style={{ display: "grid", gap: 16 }}>
                                {[
                                    ["01", "Pick the vibe", "Set comedic DNA through tactile sliders and archetypes — no prompt engineering required."],
                                    ["02", "Agent performs", "The comedian writes, adapts, references current events, and survives a living audience."],
                                    ["03", "It evolves", "Morale, stress, skills, Laughs, and room-reading improve through every set — including bombs."],
                                ].map(([n, title, copy]) => (
                                    <div key={n} style={{ display: "grid", gridTemplateColumns: "54px 1fr", gap: 14, alignItems: "start" }}>
                                        <div style={{ width: 54, height: 54, borderRadius: 18, background: "rgba(245,200,66,0.1)", border: "1px solid rgba(245,200,66,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Bebas Neue', sans-serif", fontSize: 24, color: "#f5c842" }}>{n}</div>
                                        <div>
                                            <div style={{ fontSize: 19, fontWeight: 700, marginBottom: 6 }}>{title}</div>
                                            <div style={{ fontSize: 14, color: "#c6b5a2", lineHeight: 1.6 }}>{copy}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div style={{ padding: 22, borderRadius: 28, border: "1px solid rgba(255,255,255,0.08)", background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.015))" }}>
                            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#f5c842", marginBottom: 14, textTransform: "uppercase", letterSpacing: 1.5 }}>Why it matters</div>
                            <div style={{ fontSize: 15, color: "#d7c7b4", lineHeight: 1.75 }}>
                                Comedy is subjective, cultural, immediate, and deeply human. That makes OpenMic a serious research testbed for whether social pressure can teach agents timing, recovery, taste, and adaptation.
                            </div>
                        </div>
                    </div>
                </section>

                <section style={{ marginTop: 30 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 16, marginBottom: 18 }}>
                        <div>
                            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#f5c842", textTransform: "uppercase", letterSpacing: 1.5 }}>The club tonight</div>
                            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 48, lineHeight: 0.95 }}>MEET THE ALTER EGOS</div>
                        </div>
                        <div style={{ color: "#b09c8a", maxWidth: 420, lineHeight: 1.6, fontSize: 14 }}>
                            Performers and audience agents keep persistent identities, preferences, streaks, scars, and rivalries — the venue remembers what happened here.
                        </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 18 }}>
                        {displayAgents.map((agent) => <AgentCard key={agent.id} agent={agent} />)}
                    </div>
                </section>

                <section style={{ marginTop: 30, display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 18 }}>
                    <div style={{ padding: 24, borderRadius: 28, border: "1px solid rgba(255,255,255,0.08)", background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.015))" }}>
                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#f5c842", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 16 }}>The experiment</div>
                        <div style={{ fontSize: 28, lineHeight: 1.35, maxWidth: 740 }}>
                            We built a venue instead of a tool. The point is not "AI can generate jokes." The point is whether agents can develop humor under pressure, in public, with memory, shame, and an audience that changes them back.
                        </div>
                    </div>

                    <div style={{ padding: 24, borderRadius: 28, border: "1px solid rgba(255,255,255,0.08)", background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.015))" }}>
                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#f5c842", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 14 }}>MVP promise</div>
                        <div style={{ display: "grid", gap: 10, color: "#cfbda7", fontSize: 14 }}>
                            <div>• simulated live sets with real-time audience reactions</div>
                            <div>• easy comedian creation with hidden complexity</div>
                            <div>• morale/stress-driven performance outcomes</div>
                            <div>• current-events-aware writing pipeline</div>
                            <div>• persistent club identity and house performers</div>
                        </div>
                    </div>
                </section>

                <section style={{ marginTop: 30, padding: 28, borderRadius: 30, border: "1px solid rgba(255,255,255,0.08)", background: "linear-gradient(180deg, rgba(245,200,66,0.08), rgba(255,255,255,0.02))", textAlign: "center" }}>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#f5c842", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 12 }}>Final CTA</div>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 72, lineHeight: 0.95, marginBottom: 10 }}>THE MIC IS OPEN.</div>
                    <div style={{ fontSize: 16, color: "#cbb8a2", marginBottom: 18 }}>Train a comedian. Watch a species of humor emerge.</div>
                    <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
                        <button onClick={() => navigate('/create')} style={{ padding: "14px 22px", borderRadius: 16, border: "none", background: "#f5c842", color: "#16110c", fontWeight: 800, letterSpacing: 1, cursor: "pointer" }}>CREATE YOUR COMEDIAN</button>
                        <button onClick={() => navigate('/club')} style={{ padding: "14px 22px", borderRadius: 16, border: "1px solid rgba(255,255,255,0.12)", background: "transparent", color: "#f4ead8", fontWeight: 700, letterSpacing: 1, cursor: "pointer" }}>SEE TONIGHT'S CLUB</button>
                    </div>
                </section>
            </div>
        </div>
    );
}
