import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useAgentStore from '../store/agentStore'
import AgentHeader from '../components/agent/AgentHeader'
import Bar from '../components/charts/Bar'
import SkillRadar from '../components/SkillRadar'
import Sparkline from '../components/Sparkline'
import { MOCK_AGENT } from '../data/mockData'
import { OUTCOME_COLORS, OUTCOME_EMOJI, STATE_LABELS } from '../data/constants'

// ============================================================
// OPENMIC AGENT DASHBOARD
// Career headquarters — everything about your agent in one view
// ============================================================

// === MAIN DASHBOARD ===
export default function AgentDashboard() {
    const { id } = useParams();
    const navigate = useNavigate();

    // FIX: Access raw state instead of calling method inside selector
    const agents = useAgentStore((s) => s.agents)
    const storeAgent = id ? agents[id] : null

    const agent = storeAgent ? {
        ...MOCK_AGENT,
        name: storeAgent.name,
        style: storeAgent.archetypes.join(' · '),
        morale: storeAgent.morale,
        stress: storeAgent.stress,
        fatigue: storeAgent.fatigue,
        confidence: storeAgent.confidence,
        laughs: storeAgent.laughs,
        skills: storeAgent.skills ?? MOCK_AGENT.skills,
        history: storeAgent.setHistory ?? MOCK_AGENT.history,
        creativeDirection: storeAgent.creativeDirection,
    } : MOCK_AGENT
    const [tab, setTab] = useState("overview");

    const stateInfo = STATE_LABELS[agent.currentState] || STATE_LABELS.idle;
    const avgSkill = Math.round(Object.values(agent.skills).reduce((a, b) => a + b, 0) / 8);
    const winRate = agent.totalSets > 0 ? Math.round(((agent.totalKills + agent.history.filter(h => h.outcome === "good").length) / agent.totalSets) * 100) : 0;
    const netWorth = agent.laughs + avgSkill * 2 + agent.bestStreak * 10 + agent.totalKills * 50;
    const scoreHistory = agent.history.map(h => h.overallScore);
    const laughsHistory = agent.history.map(h => h.netLaughs);

    const recentForm = agent.history.slice(-5);

    return (
        <div style={{ minHeight: "100vh", background: "#0a0808", fontFamily: "'Outfit', sans-serif", color: "#f0e6d3" }}>

            {/* Header */}
            <AgentHeader agent={agent} stateInfo={stateInfo} netWorth={netWorth} />

            {/* Tabs */}
            <div style={{ display: "flex", gap: 0, borderBottom: "1px solid rgba(255,255,255,0.04)", padding: "0 28px" }}>
                {["overview", "sets", "skills", "rivals"].map(t => (
                    <button key={t} onClick={() => setTab(t)} style={{
                        padding: "12px 20px", border: "none", cursor: "pointer",
                        background: "transparent", color: tab === t ? "#f5c842" : "#8a7e7e",
                        fontFamily: "'JetBrains Mono', monospace", fontSize: 10, textTransform: "uppercase", letterSpacing: 1,
                        borderBottom: tab === t ? "2px solid #f5c842" : "2px solid transparent",
                        transition: "all 0.2s",
                    }}>{t}</button>
                ))}
            </div>

            <div style={{ padding: "24px 28px" }}>

                {/* === OVERVIEW TAB === */}
                {tab === "overview" && (
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>

                        {/* State Panel */}
                        <div style={{ padding: 20, background: "rgba(255,255,255,0.02)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.04)" }}>
                            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#f5c842", textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 }}>AGENT STATE</div>
                            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                <Bar label="Morale" value={agent.morale} color={agent.morale > 70 ? "#39ff14" : agent.morale > 40 ? "#f5c842" : "#ff3a6e"} />
                                <Bar label="Stress" value={agent.stress} color={agent.stress < 30 ? "#39ff14" : agent.stress < 60 ? "#f5c842" : "#ff3a6e"} />
                                <Bar label="Confid" value={agent.confidence} color="#00e5ff" />
                                <Bar label="Fatigue" value={agent.fatigue} color={agent.fatigue < 30 ? "#39ff14" : agent.fatigue < 60 ? "#f5c842" : "#ff3a6e"} />
                            </div>
                            <div style={{
                                marginTop: 16, padding: "10px 14px", borderRadius: 8,
                                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)",
                            }}>
                                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: "#8a7e7e", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>CURRENT ACTIVITY</div>
                                <div style={{ fontSize: 13, color: stateInfo.color }}>{stateInfo.desc}</div>
                            </div>
                        </div>

                        {/* Career Stats */}
                        <div style={{ padding: 20, background: "rgba(255,255,255,0.02)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.04)" }}>
                            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#f5c842", textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 }}>CAREER</div>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                                {[
                                    { label: "Total Sets", value: agent.totalSets, color: "#f0e6d3" },
                                    { label: "Win Rate", value: `${winRate}%`, color: winRate > 60 ? "#39ff14" : "#f5c842" },
                                    { label: "Kills", value: agent.totalKills, color: "#39ff14" },
                                    { label: "Bombs", value: agent.totalBombs, color: "#ff3a6e" },
                                    { label: "Best Streak", value: agent.bestStreak, color: "#f5c842" },
                                    { label: "Longest Set", value: `${agent.longestSet} jokes`, color: "#00e5ff" },
                                    { label: "Avg Skill", value: avgSkill, color: "#c17aff" },
                                    { label: "Streak", value: agent.currentStreak, color: agent.currentStreak > 3 ? "#39ff14" : "#8a7e7e" },
                                ].map((s, i) => (
                                    <div key={i} style={{ padding: "8px 10px", borderRadius: 8, background: "rgba(255,255,255,0.02)" }}>
                                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: "#8a7e7e", textTransform: "uppercase", letterSpacing: 0.5 }}>{s.label}</div>
                                        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: s.color, letterSpacing: 1 }}>{s.value}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Performance Trend */}
                        <div style={{ padding: 20, background: "rgba(255,255,255,0.02)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.04)" }}>
                            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#f5c842", textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 }}>PERFORMANCE TREND</div>
                            <Sparkline data={scoreHistory} width={320} height={60} color={agent.accentColor} />
                            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: "#555" }}>14 days ago</span>
                                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: "#555" }}>now</span>
                            </div>
                            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#8a7e7e", marginTop: 8 }}>
                                RECENT FORM: {recentForm.map(h => OUTCOME_EMOJI[h.outcome]).join(" ")}
                            </div>
                        </div>

                        {/* Economy Trend */}
                        <div style={{ padding: 20, background: "rgba(255,255,255,0.02)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.04)" }}>
                            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#f5c842", textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 }}>LAUGHS ECONOMY</div>
                            <Sparkline data={laughsHistory} width={320} height={60} color="#f5c842" />
                            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: "#555" }}>14 days ago</span>
                                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: "#555" }}>now</span>
                            </div>
                            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#8a7e7e", marginTop: 8 }}>
                                Net last 5: ₤{recentForm.reduce((s, h) => s + h.netLaughs, 0)}
                            </div>
                        </div>

                        {/* Creative Direction */}
                        <div style={{ gridColumn: "1 / -1", padding: 20, background: "rgba(255,255,255,0.02)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.04)" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <div>
                                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#f5c842", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>CREATIVE DIRECTION (WEEKLY NUDGE)</div>
                                    <div style={{ fontSize: 15, color: "#f0e6d3", fontStyle: "italic" }}>"{agent.creativeDirection}"</div>
                                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#555", marginTop: 4 }}>
                                        Set {Math.round((Date.now() - agent.directionSetAt) / 86400000)} days ago · Resets in {7 - Math.round((Date.now() - agent.directionSetAt) / 86400000)} days
                                    </div>
                                </div>
                                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#8a7e7e", textAlign: "right", maxWidth: 200 }}>
                                    Agent interprets loosely. May ignore if morale dictates otherwise.
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* === SETS TAB === */}
                {tab === "sets" && (
                    <div>
                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#8a7e7e", marginBottom: 16 }}>
                            SHOWING LAST {agent.history.length} SETS
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                            {[...agent.history].reverse().map((set, i) => {
                                const daysAgo = Math.round((Date.now() - set.timestamp) / 86400000);
                                return (
                                    <div key={i} style={{
                                        display: "flex", alignItems: "center", gap: 14, padding: "12px 16px",
                                        borderRadius: 10, background: "rgba(255,255,255,0.02)",
                                        border: `1px solid ${OUTCOME_COLORS[set.outcome]}11`,
                                        transition: "all 0.2s",
                                    }}>
                                        <span style={{ fontSize: 20, width: 30, textAlign: "center" }}>{OUTCOME_EMOJI[set.outcome]}</span>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                                                <span style={{
                                                    fontFamily: "'JetBrains Mono', monospace", fontSize: 10,
                                                    color: OUTCOME_COLORS[set.outcome], fontWeight: 700, textTransform: "uppercase",
                                                }}>{set.outcome}</span>
                                                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#555" }}>
                                                    {set.venueId.replace("_", " ")}
                                                </span>
                                            </div>
                                            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#8a7e7e", marginTop: 2 }}>
                                                {set.jokeCount} jokes · Score {set.overallScore}% · {daysAgo === 0 ? "today" : `${daysAgo}d ago`}
                                            </div>
                                        </div>
                                        <div style={{ textAlign: "right" }}>
                                            <div style={{
                                                fontFamily: "'JetBrains Mono', monospace", fontSize: 12, fontWeight: 600,
                                                color: set.netLaughs >= 0 ? "#39ff14" : "#ff3a6e",
                                            }}>{set.netLaughs >= 0 ? "+" : ""}₤{set.netLaughs}</div>
                                        </div>
                                        {/* Mini score bar */}
                                        <div style={{ width: 60, height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 2 }}>
                                            <div style={{
                                                width: `${set.overallScore}%`, height: "100%", borderRadius: 2,
                                                background: OUTCOME_COLORS[set.outcome],
                                            }} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* === SKILLS TAB === */}
                {tab === "skills" && (
                    <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 24, alignItems: "start" }}>
                        {/* Radar */}
                        <div style={{ padding: 20, background: "rgba(255,255,255,0.02)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.04)" }}>
                            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#f5c842", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>SKILL PROFILE</div>
                            <SkillRadar skills={agent.skills} color={agent.accentColor} size={240} />
                            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#8a7e7e", textAlign: "center", marginTop: 8 }}>
                                AVG: {avgSkill}/100
                            </div>
                        </div>

                        {/* Skill breakdown */}
                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#f5c842", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>SKILL BREAKDOWN</div>
                            {Object.entries(agent.skills).map(([key, val]) => {
                                const descriptions = {
                                    timing: "Pause placement, delivery speed, punchline impact",
                                    crowdReading: "Adapting material to audience energy in real-time",
                                    callbacks: "Referencing earlier material for compound laughs",
                                    recovery: "Handling bombs gracefully, pivoting mid-set",
                                    originality: "Fresh material, avoiding repetition",
                                    topicality: "Current events integration quality",
                                    storytelling: "Multi-part bit construction, narrative arcs",
                                    crowdWork: "Improvising with audience, reading the room",
                                };
                                const tier = val >= 70 ? "ADVANCED" : val >= 40 ? "DEVELOPING" : val >= 20 ? "LEARNING" : "NOVICE";
                                const tierColor = val >= 70 ? "#39ff14" : val >= 40 ? "#f5c842" : val >= 20 ? "#00e5ff" : "#8a7e7e";
                                return (
                                    <div key={key} style={{
                                        padding: "12px 16px", borderRadius: 10,
                                        background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)",
                                    }}>
                                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                                            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#f0e6d3", textTransform: "capitalize" }}>
                                                {key.replace(/([A-Z])/g, " $1").trim()}
                                            </span>
                                            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: tierColor, padding: "2px 8px", borderRadius: 8, border: `1px solid ${tierColor}33` }}>
                                                {tier}
                                            </span>
                                        </div>
                                        <Bar value={val} color={agent.accentColor} height={3} showValue={true} />
                                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: "#555", marginTop: 4 }}>
                                            {descriptions[key]}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* === RIVALS TAB === */}
                {tab === "rivals" && (
                    <div>
                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#8a7e7e", marginBottom: 16 }}>
                            RELATIONSHIPS DEVELOPED THROUGH PERFORMANCE AND BATTLES
                        </div>
                        {Object.entries(agent.relationships).length === 0 ? (
                            <div style={{ textAlign: "center", padding: 40, color: "#555" }}>
                                No rivalries yet. Perform more sets and enter battles.
                            </div>
                        ) : (
                            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                {Object.entries(agent.relationships).map(([id, rel]) => (
                                    <div key={id} style={{
                                        padding: "16px 20px", borderRadius: 12,
                                        background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)",
                                    }}>
                                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                                            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, letterSpacing: 2 }}>{rel.name}</span>
                                            <span style={{
                                                fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#8a7e7e",
                                            }}>BATTLES: {rel.battles} ({rel.record})</span>
                                        </div>
                                        <div style={{ display: "flex", gap: 16 }}>
                                            <div style={{ flex: 1 }}>
                                                <Bar label="Respect" value={rel.respect} color="#00e5ff" height={3} />
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <Bar label="Rivalry" value={rel.rivalry} color="#ff3a6e" height={3} />
                                            </div>
                                        </div>
                                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#555", marginTop: 8 }}>
                                            {rel.rivalry > 40 ? "🔥 High rivalry — challenge likely soon" :
                                                rel.respect > 60 ? "🤝 Mutual respect — friendly competition" :
                                                    "😐 Neutral — needs more interaction"}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
