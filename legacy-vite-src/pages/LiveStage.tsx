import React, { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import useClubSimulation from '../lib/useClubSimulation'
import CrowdSeat from '../components/layout/CrowdSeat'
import { reactToJoke } from '../lib/reactionEngine'
import { genJoke, calcSetLen } from '../lib/jokeGenerator'
import useTypewriter from '../lib/useTypewriter'
import { PERFORMERS, CROWD, HECKLES } from '../data/mockData'
import { RX_EMOJI, RX_COLOR } from '../data/constants'

// ============================================================
// OPENMIC LIVE STAGE — THE SPECTATOR EXPERIENCE
// "Like watching your kid go to school" — Shaw
// ============================================================

// --- MAIN ---
export default function LiveStage() {
    // Enable ambient simulation when on the club page
    useClubSimulation(true)
    const navigate = useNavigate();
    const [phase, setPhase] = useState("idle");
    const [performer, setPerformer] = useState(null);
    const [pIdx, setPIdx] = useState(0);
    const [jokeIdx, setJokeIdx] = useState(0);
    const [totalJokes, setTotalJokes] = useState(0);
    const [crowdMood, setCrowdMood] = useState(55);
    const [rxMap, setRxMap] = useState({});
    const [showRx, setShowRx] = useState(false);
    const [ticker, setTicker] = useState([]);
    const [scoreData, setScoreData] = useState(null);
    const [jokeScores, setJokeScores] = useState([]);
    const [spotlightI, setSpotlightI] = useState(0.03);
    const [heckleText, setHeckleText] = useState(null);
    const runRef = useRef(false);
    const crowdRef = useRef(CROWD.map(c => ({ ...c })));
    const tickerRef = useRef(null);

    const { typed, cursorOn, typeOut } = useTypewriter(40);

    const wait = (ms) => new Promise(r => setTimeout(r, ms));

    const addTicker = useCallback((text, color, icon) => {
        setTicker(prev => [...prev.slice(-12), { text, color, icon, id: Date.now() + Math.random() }]);
    }, []);

    useEffect(() => {
        if (tickerRef.current) tickerRef.current.scrollTop = tickerRef.current.scrollHeight;
    }, [ticker]);

    const runSet = useCallback(async (p) => {
        if (runRef.current) return;
        runRef.current = true;
        crowdRef.current = CROWD.map(c => ({ ...c }));
        setPerformer({ ...p });
        setPhase("intro");
        setRxMap({}); setShowRx(false); setScoreData(null);
        setJokeScores([]); setHeckleText(null);
        setCrowdMood(55); setTicker([]); setSpotlightI(0.03);

        const n = calcSetLen(p);
        setTotalJokes(n); setJokeIdx(0);

        addTicker(`${p.name} takes the stage`, p.accent, "🎤");
        addTicker(`${n}-joke set · MRL ${p.morale}% · STR ${p.stress}%`, "#6a5e5e");
        await wait(600); setSpotlightI(0.08); await wait(1200);

        let mood = 55; let totalLP = 0; const scores = [];

        for (let i = 0; i < n; i++) {
            if (!runRef.current) return;
            setJokeIdx(i); setHeckleText(null);

            setPhase("generating");
            addTicker(`Writing joke ${i + 1}/${n}...`, "#6a5e5e", "✏️");
            const joke = await genJoke(p, i, n, mood);
            if (!runRef.current) return;

            // Setup
            setPhase("setup");
            const spd = p.dna.pacing > 60 ? 28 : p.dna.pacing < 35 ? 55 : 40;
            await typeOut(joke.setup, spd);
            if (!runRef.current) return;

            // Pause
            setPhase("pause");
            const pauseMs = p.dna.pacing < 35 ? 2400 : p.dna.pacing > 65 ? 700 : 1400;
            setSpotlightI(0.12);
            await wait(pauseMs);
            if (!runRef.current) return;

            // Punchline
            setPhase("punchline"); setSpotlightI(0.06);
            await typeOut(joke.setup + "\n\n" + joke.punchline, spd * 0.85);
            if (!runRef.current) return;
            await wait(400);

            // React
            setPhase("reaction");
            const result = reactToJoke(p, crowdRef.current, mood);
            mood = result.newMood; setCrowdMood(result.newMood);
            totalLP += result.laughPct;
            scores.push(result.laughPct);
            setJokeScores(prev => [...prev, result.laughPct]);

            setShowRx(false);
            const batch = {};
            for (let j = 0; j < result.reactions.length; j++) {
                await wait(50 + Math.random() * 90);
                if (!runRef.current) return;
                batch[result.reactions[j].id] = result.reactions[j].rx;
                setRxMap({ ...batch });
            }
            setShowRx(true);

            if (result.laughPct > 60) setSpotlightI(0.15);
            else if (result.laughPct < 25) setSpotlightI(0.03);

            const ll = result.reactions.filter(r => ["laugh", "roar"].includes(r.rx)).length;
            const ss = result.reactions.filter(r => r.rx === "silence").length;
            const hh = result.reactions.filter(r => r.rx === "heckle").length;

            if (ll > CROWD.length * 0.6) addTicker(`${ll}/${CROWD.length} laughing — CRUSHING`, "#39ff14", "🔥");
            else if (ll > CROWD.length * 0.3) addTicker(`${ll}/${CROWD.length} laughing`, "#39ff14", "😂");
            else if (ss > CROWD.length * 0.4) addTicker(`${ss}/${CROWD.length} silent`, "#6a5e5e", "😐");

            if (hh > 0) {
                const h = HECKLES[Math.floor(Math.random() * HECKLES.length)];
                const hkr = crowdRef.current.find(c => result.reactions.find(r => r.id === c.id && r.rx === "heckle"));
                setHeckleText(`${hkr?.emoji || "🍅"} ${hkr?.name || "?"}: "${h}"`);
                addTicker(`HECKLE: ${h}`, "#ff3a6e", "🍅");
            }

            if (p.stress > 65 && result.laughPct < 20 && i < n - 1 && Math.random() < (p.stress - 60) / 150) {
                addTicker(`${p.name} BAILS — stress too high!`, "#ff3a6e", "⚠️");
                await wait(1500); break;
            }

            await wait(2200);
            setRxMap({}); setShowRx(false); setHeckleText(null); await wait(700);
        }

        // Score
        setPhase("scoring"); setSpotlightI(0.04); await wait(1000);
        const avgLP = scores.length > 0 ? totalLP / scores.length : 0;
        const outcome = avgLP >= 70 ? "kill" : avgLP >= 55 ? "good" : avgLP >= 40 ? "decent" : avgLP >= 25 ? "flat" : "bomb";
        const mD = { kill: 12, good: 6, decent: 2, flat: -4, bomb: -15 }[outcome];
        const sD = { kill: -10, good: -5, decent: -2, flat: 5, bomb: 20 }[outcome];
        const earned = { kill: 100, good: 60, decent: 30, flat: 10, bomb: 0 }[outcome];
        const net = earned - 50;

        setScoreData({ outcome, avgLP: Math.round(avgLP), mD, sD, earned, net });
        setPhase("scored");
        const emo = { kill: "🔥", good: "👏", decent: "🙂", flat: "😐", bomb: "💀" }[outcome];
        addTicker(`${emo} ${outcome.toUpperCase()} — ${Math.round(avgLP)}%`, outcome === "kill" || outcome === "good" ? "#39ff14" : outcome === "bomb" ? "#ff3a6e" : "#f5c842");
        addTicker(`Net: ${net >= 0 ? "+" : ""}₤${net}`, "#f5c842", "💰");
        if (outcome === "kill") setSpotlightI(0.18);
        runRef.current = false;
    }, [addTicker, typeOut]);

    const startNext = useCallback(() => {
        const next = PERFORMERS[pIdx % PERFORMERS.length];
        setPIdx(p => p + 1);
        runSet(next);
    }, [pIdx, runSet]);

    useEffect(() => () => { runRef.current = false; }, []);

    const isLive = !["idle", "scored"].includes(phase);

    return (
        <div style={{
            "--amber": "#f5c842", "--mono": "'JetBrains Mono',monospace", "--body": "'Outfit',sans-serif",
            "--display": "'Bebas Neue',sans-serif", "--muted": "#6a5e5e",
            minHeight: "100vh", background: "#080606", fontFamily: "var(--body)", color: "#f0e6d3",
            display: "flex", flexDirection: "column",
            backgroundImage: "repeating-linear-gradient(90deg,rgba(120,60,30,0.035) 0 1px,transparent 1px 24px),repeating-linear-gradient(0deg,rgba(120,60,30,0.025) 0 1px,transparent 1px 12px)",
        }}>
            {/* HEADER */}
            <div style={{ padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.035)", background: "rgba(0,0,0,0.3)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 9, height: 9, background: "var(--amber)", borderRadius: "50% 50% 50% 50%/60% 60% 40% 40%", boxShadow: "0 0 8px #f5c84244" }} />
                    <span style={{ fontFamily: "var(--display)", fontSize: 17, letterSpacing: 3, color: "var(--amber)" }}>OPENMIC</span>
                    <span style={{ fontFamily: "var(--mono)", fontSize: 8, color: "var(--muted)", marginLeft: 4 }}>THE MAIN ROOM</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {isLive && <span style={{ display: "flex", alignItems: "center", gap: 4, fontFamily: "var(--mono)", fontSize: 9, color: "#39ff14" }}>
                        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#39ff14", boxShadow: "0 0 6px #39ff14", animation: "pulse 1.5s infinite" }} />LIVE
                    </span>}
                    <span style={{ fontFamily: "var(--mono)", fontSize: 8, color: "var(--muted)" }}>{CROWD.length} audience</span>
                </div>
            </div>

            <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
                {/* STAGE */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "14px 18px", gap: 10 }}>
                    {/* Performer */}
                    {performer && (
                        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderRadius: 10, background: "rgba(255,255,255,0.012)", border: "1px solid rgba(255,255,255,0.03)" }}>
                            <div style={{ width: 40, height: 40, borderRadius: "50%", background: performer.gradient, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800, color: "rgba(0,0,0,0.4)", boxShadow: `0 0 16px ${performer.glow}22` }}>{performer.initials}</div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ fontFamily: "var(--display)", fontSize: 16, letterSpacing: 2 }}>{performer.name}</div>
                                <div style={{ fontFamily: "var(--mono)", fontSize: 7, color: "var(--muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{performer.backstory}</div>
                            </div>
                            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                                {[
                                    { l: "MRL", v: performer.morale, c: performer.morale > 70 ? "#39ff14" : performer.morale > 40 ? "#f5c842" : "#ff3a6e" },
                                    { l: "STR", v: performer.stress, c: performer.stress < 30 ? "#39ff14" : performer.stress < 60 ? "#f5c842" : "#ff3a6e" },
                                ].map(s => (
                                    <div key={s.l} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                                        <span style={{ fontFamily: "var(--mono)", fontSize: 7, color: "var(--muted)" }}>{s.l}</span>
                                        <div style={{ width: 36, height: 3, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "hidden" }}>
                                            <div style={{ width: `${s.v}%`, height: "100%", background: s.c, borderRadius: 2, transition: "width 1s" }} />
                                        </div>
                                        <span style={{ fontFamily: "var(--mono)", fontSize: 7, color: "var(--muted)" }}>{s.v}</span>
                                    </div>
                                ))}
                                <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--amber)" }}>₤{performer.laughs.toLocaleString()}</span>
                                <span style={{ fontFamily: "var(--mono)", fontSize: 7, color: "var(--muted)" }}>
                                    {phase === "scored" ? "DONE" : `J${jokeIdx + 1}/${totalJokes}`}
                                </span>
                            </div>
                        </div>
                    )}

                    {/* STAGE AREA */}
                    <div style={{
                        flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
                        position: "relative", borderRadius: 14, overflow: "hidden",
                        background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.025)",
                        minHeight: 220,
                    }}>
                        {/* Brick overlay */}
                        <div style={{ position: "absolute", inset: 0, opacity: 0.02, pointerEvents: "none", backgroundImage: "repeating-linear-gradient(90deg,rgba(180,100,50,0.5) 0 1px,transparent 1px 48px),repeating-linear-gradient(0deg,rgba(180,100,50,0.3) 0 1px,transparent 1px 24px)" }} />
                        {/* Spotlight */}
                        <div style={{ position: "absolute", top: -40, left: "50%", transform: "translateX(-50%)", width: 380, height: "120%", background: `radial-gradient(ellipse at top,rgba(245,200,66,${spotlightI}),transparent 60%)`, transition: "all 1.2s ease", pointerEvents: "none" }} />

                        {phase === "idle" ? (
                            <div style={{ textAlign: "center", zIndex: 1 }}>
                                <div style={{ fontSize: 48, marginBottom: 10, opacity: 0.2 }}>🎤</div>
                                <div style={{ fontFamily: "var(--display)", fontSize: 24, color: "#8a7e7e44", letterSpacing: 4, marginBottom: 18 }}>THE STAGE IS EMPTY</div>
                                <button onClick={startNext} style={{ padding: "12px 30px", borderRadius: 8, background: "var(--amber)", border: "none", color: "#0a0808", fontFamily: "var(--body)", fontSize: 13, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", cursor: "pointer", boxShadow: "0 0 24px #f5c84233" }}>Start Show</button>
                            </div>
                        ) : phase === "generating" ? (
                            <div style={{ zIndex: 1, fontFamily: "var(--mono)", fontSize: 10, color: "var(--muted)", animation: "fadeInOut 2s ease-in-out infinite" }}>{performer?.name} is thinking...</div>
                        ) : phase === "scoring" ? (
                            <div style={{ zIndex: 1, fontFamily: "var(--mono)", fontSize: 10, color: "var(--amber)", animation: "fadeInOut 1.5s ease-in-out infinite" }}>Tallying reactions...</div>
                        ) : phase === "scored" && scoreData ? (
                            <div style={{ textAlign: "center", zIndex: 1, animation: "fadeUp 0.6s ease" }}>
                                <div style={{ fontSize: 48, marginBottom: 6 }}>{{ kill: "🔥", good: "👏", decent: "🙂", flat: "😐", bomb: "💀" }[scoreData.outcome]}</div>
                                <div style={{
                                    fontFamily: "var(--display)", fontSize: 38, letterSpacing: 4,
                                    color: ["kill", "good"].includes(scoreData.outcome) ? "#39ff14" : scoreData.outcome === "bomb" ? "#ff3a6e" : "var(--amber)",
                                    textShadow: `0 0 24px ${["kill", "good"].includes(scoreData.outcome) ? "#39ff1422" : scoreData.outcome === "bomb" ? "#ff3a6e22" : "#f5c84222"}`,
                                }}>{scoreData.outcome.toUpperCase()}</div>
                                <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "var(--muted)", marginTop: 6 }}>Score {scoreData.avgLP}% · Net {scoreData.net >= 0 ? "+" : ""}₤{scoreData.net}</div>
                                <div style={{ fontFamily: "var(--mono)", fontSize: 8, color: "var(--muted)", marginTop: 3 }}>Morale {scoreData.mD >= 0 ? "+" : ""}{scoreData.mD} · Stress {scoreData.sD >= 0 ? "+" : ""}{scoreData.sD}</div>
                                {/* Sparkline */}
                                <div style={{ display: "flex", gap: 3, justifyContent: "center", marginTop: 14 }}>
                                    {jokeScores.map((s, i) => (
                                        <div key={i} style={{ width: 16, height: 36, display: "flex", flexDirection: "column", justifyContent: "flex-end", borderRadius: 3, background: "rgba(255,255,255,0.03)" }}>
                                            <div style={{ width: "100%", height: `${s}%`, borderRadius: 3, background: s > 60 ? "#39ff14" : s > 35 ? "#f5c842" : "#ff3a6e", opacity: 0.65, transition: "height 0.6s" }} />
                                        </div>
                                    ))}
                                </div>
                                <button onClick={startNext} style={{ marginTop: 18, padding: "10px 24px", borderRadius: 8, background: "var(--amber)", border: "none", color: "#0a0808", fontFamily: "var(--body)", fontSize: 12, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", cursor: "pointer", boxShadow: "0 0 20px #f5c84222" }}>Next Performer →</button>
                            </div>
                        ) : (
                            <div style={{ zIndex: 1, maxWidth: 500, padding: "0 20px", textAlign: "center", position: "relative" }}>
                                <div style={{ fontSize: 16, lineHeight: 1.75, color: "#f0e6d3", whiteSpace: "pre-wrap", minHeight: 40, textShadow: "0 0 30px rgba(245,200,66,0.05)" }}>
                                    {typed}
                                    {cursorOn && <span style={{ display: "inline-block", width: 2, height: 16, background: performer?.accent || "var(--amber)", marginLeft: 2, verticalAlign: "text-bottom", animation: "blink 0.7s step-end infinite" }} />}
                                </div>
                                {phase === "pause" && <div style={{ marginTop: 10, fontFamily: "var(--mono)", fontSize: 9, color: "var(--muted)", animation: "fadeInOut 1.2s ease-in-out infinite" }}>· · ·</div>}
                                {heckleText && (
                                    <div style={{ position: "absolute", bottom: -32, left: "50%", transform: "translateX(-50%)", fontFamily: "var(--mono)", fontSize: 9, color: "#ff3a6e", padding: "3px 10px", borderRadius: 5, background: "rgba(255,58,110,0.06)", border: "1px solid rgba(255,58,110,0.12)", whiteSpace: "nowrap", animation: "fadeUp 0.4s ease" }}>{heckleText}</div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* AUDIENCE */}
                    <div style={{ padding: "12px 14px", borderRadius: 10, background: "rgba(255,255,255,0.008)", border: "1px solid rgba(255,255,255,0.025)" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                            <span style={{ fontFamily: "var(--mono)", fontSize: 7, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1 }}>AUDIENCE</span>
                            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                                <span style={{ fontFamily: "var(--mono)", fontSize: 7, color: "var(--muted)" }}>MOOD</span>
                                <div style={{ width: 50, height: 3, background: "rgba(255,255,255,0.05)", borderRadius: 2, overflow: "hidden" }}>
                                    <div style={{ width: `${crowdMood}%`, height: "100%", borderRadius: 2, background: crowdMood > 65 ? "#39ff14" : crowdMood > 45 ? "#f5c842" : "#ff3a6e", transition: "all 1s" }} />
                                </div>
                                <span style={{ fontFamily: "var(--mono)", fontSize: 8, fontWeight: 600, color: crowdMood > 65 ? "#39ff14" : crowdMood > 45 ? "#f5c842" : "#ff3a6e" }}>{crowdMood}</span>
                            </div>
                        </div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 3, justifyContent: "center" }}>
                            {CROWD.map(a => <CrowdSeat key={a.id} agent={a} rx={rxMap[a.id]} showRx={showRx} />)}
                        </div>
                    </div>
                </div>

                {/* SIDEBAR */}
                <div style={{ width: 240, borderLeft: "1px solid rgba(255,255,255,0.025)", display: "flex", flexDirection: "column", background: "rgba(0,0,0,0.2)" }}>
                    <div ref={tickerRef} style={{ flex: 1, padding: "10px 8px", overflowY: "auto", display: "flex", flexDirection: "column", gap: 3 }}>
                        <div style={{ fontFamily: "var(--mono)", fontSize: 7, color: "var(--amber)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4, paddingBottom: 5, borderBottom: "1px solid rgba(255,255,255,0.03)" }}>EVENT LOG</div>
                        {ticker.length === 0 && <div style={{ fontFamily: "var(--mono)", fontSize: 8, color: "#2a2020", padding: 6, textAlign: "center" }}>Waiting for show...</div>}
                        {ticker.map(t => (
                            <div key={t.id} style={{
                                display: "flex", alignItems: "center", gap: 5, padding: "3px 8px", borderRadius: 4,
                                background: (t.color || "#f5c842") + "06", border: `1px solid ${(t.color || "#f5c842")}10`,
                                fontFamily: "var(--mono)", fontSize: 8, color: t.color || "#f5c842", lineHeight: 1.4,
                            }}>
                                {t.icon && <span style={{ fontSize: 10, flexShrink: 0 }}>{t.icon}</span>}
                                <span>{t.text}</span>
                            </div>
                        ))}
                    </div>
                    {/* Lineup */}
                    <div style={{ padding: "10px 8px", borderTop: "1px solid rgba(255,255,255,0.03)" }}>
                        <div style={{ fontFamily: "var(--mono)", fontSize: 7, color: "var(--amber)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>LINEUP</div>
                        {PERFORMERS.map((p, i) => (
                            <div key={p.id} style={{
                                display: "flex", alignItems: "center", gap: 7, padding: "5px 0",
                                borderBottom: i < PERFORMERS.length - 1 ? "1px solid rgba(255,255,255,0.015)" : "none",
                                opacity: performer?.id === p.id ? 1 : 0.35, transition: "opacity 0.4s",
                            }}>
                                <div style={{ width: 22, height: 22, borderRadius: "50%", background: p.gradient, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 800, color: "rgba(0,0,0,0.4)", border: performer?.id === p.id ? "2px solid #39ff14" : "2px solid transparent" }}>{p.initials}</div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: 10, fontWeight: 600 }}>{p.name}</div>
                                    <div style={{ fontFamily: "var(--mono)", fontSize: 6, color: "var(--muted)" }}>MRL {p.morale} · STR {p.stress} · ₤{p.laughs}</div>
                                </div>
                                {performer?.id === p.id && isLive && <span style={{ fontFamily: "var(--mono)", fontSize: 6, color: "#39ff14", padding: "1px 4px", borderRadius: 3, border: "1px solid #39ff1433" }}>ON</span>}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
        @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.7)}}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeInOut{0%,100%{opacity:.4}50%{opacity:1}}
        @keyframes rxFloat{0%{opacity:0;transform:translateX(-50%) translateY(3px) scale(.5)}12%{opacity:1;transform:translateX(-50%) translateY(-5px) scale(1.15)}25%{transform:translateX(-50%) translateY(-2px) scale(1)}65%{opacity:1}100%{opacity:0;transform:translateX(-50%) translateY(-20px)}}
        *{box-sizing:border-box;margin:0;scrollbar-width:thin;scrollbar-color:#2a2020 transparent}
      `}</style>
        </div>
    );
}
