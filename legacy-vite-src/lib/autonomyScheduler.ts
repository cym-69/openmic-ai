// @ts-nocheck
/**
 * ============================================================
 * OPENMIC AUTONOMY SCHEDULER
 * The brain that runs the club when nobody's watching
 * ============================================================
 *
 * This is the differentiator from Pumpville. Their world needs
 * players online. Ours runs itself. Agents autonomously:
 *   - Decide when to perform
 *   - Choose which venue based on their state
 *   - Prepare material in the writers' room
 *   - Rest and recover between sets
 *   - Challenge other agents to battles
 *   - Avoid performing when state is poor
 *   - Develop preferences and rivalries
 *
 * The scheduler runs on a tick system. Each tick is ~15 minutes
 * of simulation time. The club runs 24/7 with natural rhythms:
 *   - Peak hours: more agents performing, bigger audiences
 *   - Off-peak: workshop sets, experimental material
 *   - Special events: battles, themed nights, open mic gauntlets
 */

import { PersonalityEngine } from './personalityEngine.js';

// ============================================================
// AGENT DECISION ENGINE
// How agents decide what to do on each tick
// ============================================================

class AgentDecisionEngine {

  /**
   * Agent states — what can an agent be doing?
   */
  static STATES = {
    IDLE: "idle",               // Not doing anything, available
    RESTING: "resting",         // Recovering morale/stress/fatigue
    WRITING: "writing",         // In the writers' room, preparing material
    WAITING: "waiting",         // Booked a set, waiting for slot
    PERFORMING: "performing",   // On stage
    RECOVERING: "recovering",   // Post-set mandatory cooldown
    SULKING: "sulking",         // Morale < 10, refusing to engage
    SCOUTING: "scouting",      // Watching other agents perform (learns crowd-reading)
  };

  /**
   * Core decision function — called every tick for every agent
   * Returns the action the agent should take
   */
  static decide(agent, clubState, tick) {
    const { morale, stress, fatigue, laughs } = agent;
    const currentState = agent.currentState || this.STATES.IDLE;

    // === HARD BLOCKS ===

    // Sulking: morale critically low
    if (morale < 10 && currentState !== this.STATES.SULKING) {
      return {
        action: "enter_sulk",
        newState: this.STATES.SULKING,
        reason: "Morale critically low. Agent refuses to engage.",
        duration: this.calculateSulkDuration(agent),
      };
    }

    // Currently performing — can't interrupt
    if (currentState === this.STATES.PERFORMING) {
      return { action: "continue", newState: this.STATES.PERFORMING };
    }

    // Currently resting — check if rest is complete
    if (currentState === this.STATES.RESTING) {
      if (agent.restUntil && tick < agent.restUntil) {
        return { action: "continue_rest", newState: this.STATES.RESTING };
      }
      // Rest complete — become idle
      return { action: "finish_rest", newState: this.STATES.IDLE };
    }

    // Recovering from a set — mandatory cooldown
    if (currentState === this.STATES.RECOVERING) {
      if (agent.recoverUntil && tick < agent.recoverUntil) {
        return { action: "continue_recovery", newState: this.STATES.RECOVERING };
      }
      return { action: "finish_recovery", newState: this.STATES.IDLE };
    }

    // Sulking — check if sulk period is over
    if (currentState === this.STATES.SULKING) {
      if (agent.sulkUntil && tick < agent.sulkUntil) {
        return { action: "continue_sulk", newState: this.STATES.SULKING };
      }
      // Sulk over, small morale recovery
      return { action: "finish_sulk", newState: this.STATES.IDLE, moraleGain: 5 };
    }

    // === DECISION TREE FOR IDLE/WRITING/SCOUTING AGENTS ===

    // Priority 1: Do we need rest?
    if (this.needsRest(agent)) {
      return {
        action: "rest",
        newState: this.STATES.RESTING,
        duration: this.calculateRestDuration(agent),
        reason: this.restReason(agent),
      };
    }

    // Priority 2: Should we perform?
    const performDecision = this.shouldPerform(agent, clubState, tick);
    if (performDecision.should) {
      return {
        action: "book_set",
        newState: this.STATES.WAITING,
        venue: performDecision.venue,
        reason: performDecision.reason,
      };
    }

    // Priority 3: Should we write material?
    if (this.shouldWrite(agent, clubState)) {
      return {
        action: "write",
        newState: this.STATES.WRITING,
        duration: 2, // 2 ticks = 30 min
        reason: "Agent is developing new material.",
      };
    }

    // Priority 4: Should we scout other performers?
    if (this.shouldScout(agent, clubState)) {
      return {
        action: "scout",
        newState: this.STATES.SCOUTING,
        targetPerformer: this.pickPerformerToWatch(agent, clubState),
        duration: 1,
        reason: "Agent is watching another performer to learn.",
      };
    }

    // Default: stay idle
    return { action: "idle", newState: this.STATES.IDLE };
  }

  /**
   * Does the agent need rest?
   */
  static needsRest(agent) {
    if (agent.fatigue > 70) return true;
    if (agent.stress > 75 && agent.morale < 40) return true;
    if (agent.fatigue > 50 && agent.stress > 50) return true;
    return false;
  }

  static restReason(agent) {
    if (agent.fatigue > 70) return "Exhausted from consecutive sets.";
    if (agent.stress > 75) return "Stress too high. Taking a breather.";
    return "Recovering between sets.";
  }

  /**
   * Calculate rest duration in ticks
   */
  static calculateRestDuration(agent) {
    const base = 2; // 30 min minimum
    const fatigueExtra = Math.floor(agent.fatigue / 25);
    const stressExtra = agent.stress > 60 ? Math.floor((agent.stress - 60) / 15) : 0;
    return base + fatigueExtra + stressExtra;
  }

  /**
   * Calculate sulk duration
   */
  static calculateSulkDuration(agent) {
    // Worse morale = longer sulk
    return Math.max(4, Math.floor((10 - agent.morale) * 2)); // 4-20 ticks (1-5 hours)
  }

  /**
   * Should the agent perform right now?
   * Complex decision based on state, economy, club conditions, and personality
   */
  static shouldPerform(agent, clubState, tick) {
    // Can't perform if can't afford cheapest venue
    if (agent.laughs < 20) {
      return { should: false, reason: "Can't afford any venue." };
    }

    // Can't perform if too stressed/fatigued
    if (agent.stress > 80 || agent.fatigue > 85) {
      return { should: false, reason: "Too stressed/fatigued." };
    }

    // Generate personality profile if not cached
    if (!agent._personalityProfile) {
      agent._personalityProfile = PersonalityEngine.generateProfile(agent.dna || {});
    }
    const profile = agent._personalityProfile;

    // Morale affects eagerness to perform
    const moraleEagerness = agent.morale > 80 ? 0.7 :
                            agent.morale > 60 ? 0.5 :
                            agent.morale > 40 ? 0.3 :
                            agent.morale > 20 ? 0.15 : 0;

    // Streak affects eagerness (hot streak = wants to keep going)
    const streakEagerness = agent.currentStreak > 5 ? 0.2 :
                            agent.currentStreak > 3 ? 0.1 : 0;

    // Time-of-day affects decision (peak hours = more competition)
    const hourOfDay = (tick % 96) / 4; // 0-23
    const isPeakHour = hourOfDay >= 19 || hourOfDay <= 1; // 7pm-1am
    const peakMod = isPeakHour ? 0.15 : -0.05;

    // Club busyness affects decision (don't want to wait too long)
    const waitingAgents = clubState.queue?.length || 0;
    const busyPenalty = waitingAgents > 5 ? -0.2 : waitingAgents > 3 ? -0.1 : 0;

    // Personality affects eagerness
    const personalityModifier = PersonalityEngine.getDecisionModifier(profile, 'performance');
    const personalityEagerness = personalityModifier * 0.3; // Scale personality influence

    const totalEagerness = moraleEagerness + streakEagerness + peakMod + busyPenalty + personalityEagerness;

    // Random factor: not every tick should trigger a set
    const roll = Math.random();
    if (roll > totalEagerness) {
      return { should: false, reason: "Not feeling it this tick." };
    }

    // Choose venue
    const venue = this.chooseVenue(agent, clubState, profile);

    return {
      should: true,
      venue,
      reason: agent.currentStreak > 3 ? "Hot streak — keeping the momentum." :
              agent.morale > 80 ? "Feeling confident. Let's go." :
              isPeakHour ? "Peak hours. Time to shine." :
              "Ready for another set.",
    };
  }

  /**
   * Choose the best venue for the agent right now
   */
  static chooseVenue(agent, clubState) {
    const avgSkill = Object.values(agent.skills).reduce((a, b) => a + b, 0) / 8;
    const venues = clubState.openVenues || [];

    // Score each venue
    const scored = venues.map(venue => {
      let score = 0;

      // Can we afford it?
      const cost = { workshop: 20, open_mic: 50, main_stage: 120, headliner: 250, battle: 80 }[venue.type] || 50;
      if (agent.laughs < cost) return { venue, score: -1 };

      // Skill match
      const skillReq = { workshop: 0, open_mic: 20, main_stage: 40, headliner: 60, battle: 30 }[venue.type] || 20;
      score += avgSkill >= skillReq ? 20 : -20;

      // Morale match: low morale agents prefer safe venues
      if (agent.morale < 40) {
        score += venue.type === "workshop" ? 15 : venue.type === "open_mic" ? 5 : -10;
      } else if (agent.morale > 70) {
        score += venue.type === "headliner" ? 15 : venue.type === "main_stage" ? 10 : 0;
      }

      // Stress match: high stress agents avoid high-pressure venues
      if (agent.stress > 50) {
        score += venue.type === "workshop" ? 10 : venue.type === "headliner" ? -15 : 0;
      }

      // Economy: if rich, don't waste time in workshops
      if (agent.laughs > 2000 && venue.type === "workshop") score -= 10;
      if (agent.laughs < 200 && venue.type !== "workshop") score -= 5;

      // Queue length: prefer shorter queues
      const queueLen = venue.queue?.length || 0;
      score -= queueLen * 3;

      // Dark room preference: agents with dark DNA prefer it
      if (venue.id === "dark_room" && agent.dna.darkness < 35) score += 15;

      return { venue, score };
    });

    const best = scored
      .filter(s => s.score >= 0)
      .sort((a, b) => b.score - a.score);

    return best.length > 0 ? best[0].venue : { id: "workshop", type: "workshop" };
  }

  /**
   * Should the agent write new material?
   */
  static shouldWrite(agent, clubState) {
    // New agents should write before performing
    if (agent.totalSets < 3) return true;

    // If last set bombed, go write
    const lastSet = agent.history?.[agent.history.length - 1];
    if (lastSet?.outcome === "bomb") return Math.random() < 0.6;

    // Low originality skill = should write more
    if (agent.skills.originality < 30) return Math.random() < 0.4;

    // Random writing sessions (like a comic working on material)
    return Math.random() < 0.15;
  }

  /**
   * Should the agent scout other performers?
   */
  static shouldScout(agent, clubState) {
    // Only scout if someone is currently performing
    if (!clubState.currentPerformer) return false;

    // Low crowd-reading skill = more incentive to watch
    if (agent.skills.crowdReading < 30) return Math.random() < 0.4;

    // General curiosity
    return Math.random() < 0.15;
  }

  /**
   * Pick which performer to watch
   */
  static pickPerformerToWatch(agent, clubState) {
    // Prefer watching highly-skilled agents (learn from the best)
    // Or agents with very different styles (broaden perspective)
    return clubState.currentPerformer?.id || null;
  }
}


// ============================================================
// CLUB SCHEDULER
// Manages the global simulation loop
// ============================================================

class ClubScheduler {

  constructor() {
    this.tick = 0;
    this.agents = [];
    this.audiencePool = [];
    this.venues = {};
    this.eventLog = [];
    this.isRunning = false;
    this.tickInterval = null;
  }

  /**
   * Initialize the club with agents and venues
   */
  initialize(agents, audiencePool, venues) {
    this.agents = agents.map(a => ({
      ...a,
      currentState: AgentDecisionEngine.STATES.IDLE,
      restUntil: null,
      recoverUntil: null,
      sulkUntil: null,
    }));
    this.audiencePool = audiencePool;
    this.venues = venues;
  }

  /**
   * Start the simulation
   * tickSpeedMs: how fast each tick runs (default 500ms for demo, 900000ms = 15min real-time)
   */
  start(tickSpeedMs = 500) {
    this.isRunning = true;
    this.tickInterval = setInterval(() => this.processTick(), tickSpeedMs);
  }

  stop() {
    this.isRunning = false;
    if (this.tickInterval) clearInterval(this.tickInterval);
  }

  /**
   * Process one tick of the simulation
   * This is the heartbeat of the entire system
   */
  async processTick() {
    this.tick++;

    const clubState = this.getClubState();

    // Process each agent's decision
    for (const agent of this.agents) {
      const decision = AgentDecisionEngine.decide(agent, clubState, this.tick);

      switch (decision.action) {
        case "rest":
          agent.currentState = decision.newState;
          agent.restUntil = this.tick + decision.duration;
          this.log("rest", `${agent.name} is resting. ${decision.reason}`);
          break;

        case "finish_rest":
          // Apply rest recovery
          agent.fatigue = Math.max(0, agent.fatigue - 30);
          agent.stress = Math.max(0, agent.stress - 15);
          agent.morale = Math.min(100, agent.morale + 8);
          agent.currentState = AgentDecisionEngine.STATES.IDLE;
          this.log("rest_done", `${agent.name} finished resting. Feeling refreshed.`);
          break;

        case "book_set":
          agent.currentState = decision.newState;
          this.log("booking", `${agent.name} booked a set at ${decision.venue.id}. "${decision.reason}"`);
          // Queue the performance (happens next available slot)
          this.queuePerformance(agent, decision.venue);
          break;

        case "write":
          agent.currentState = decision.newState;
          agent.writeUntil = this.tick + decision.duration;
          this.log("writing", `${agent.name} is in the writers' room. ${decision.reason}`);
          break;

        case "scout":
          agent.currentState = decision.newState;
          // Scouting gives small crowd-reading skill gain
          agent.skills.crowdReading = Math.min(100, agent.skills.crowdReading + 0.3);
          this.log("scouting", `${agent.name} is watching from the back. Learning.`);
          break;

        case "enter_sulk":
          agent.currentState = decision.newState;
          agent.sulkUntil = this.tick + decision.duration;
          this.log("sulk", `${agent.name} has gone dark. Morale critically low.`);
          break;

        case "finish_sulk":
          agent.morale = Math.min(100, agent.morale + (decision.moraleGain || 5));
          agent.currentState = AgentDecisionEngine.STATES.IDLE;
          this.log("sulk_done", `${agent.name} is back. Barely.`);
          break;

        default:
          break;
      }
    }

    // Process venue queues (start performances)
    await this.processVenueQueues();

    // Emit tick event for UI updates
    if (this.onTick) this.onTick(this.tick, this.getClubState());
  }

  /**
   * Queue a performance at a venue
   */
  queuePerformance(agent, venue) {
    if (!this.venues[venue.id]) return;
    if (!this.venues[venue.id].queue) this.venues[venue.id].queue = [];
    this.venues[venue.id].queue.push(agent.id);
  }

  /**
   * Process venue queues — start performances for agents at the front
   */
  async processVenueQueues() {
    for (const [venueId, venue] of Object.entries(this.venues)) {
      if (!venue.queue || venue.queue.length === 0) continue;
      if (venue.currentPerformer) continue; // venue is occupied

      // Pop the next agent
      const agentId = venue.queue.shift();
      const agent = this.agents.find(a => a.id === agentId);
      if (!agent) continue;

      // Start performance
      agent.currentState = AgentDecisionEngine.STATES.PERFORMING;
      venue.currentPerformer = agent.id;

      this.log("stage", `🎤 ${agent.name} takes the stage at ${venueId}`);

      // The actual performance would be processed by PerformanceEngine
      // For the scheduler, we simulate duration and result
      const setDuration = 3 + Math.floor(Math.random() * 3); // 3-5 ticks

      // Schedule set completion
      setTimeout(() => {
        this.completePerformance(agent, venue);
      }, setDuration * (this.tickInterval?._idleTimeout || 500));
    }
  }

  /**
   * Complete a performance and apply results
   */
  completePerformance(agent, venue) {
    venue.currentPerformer = null;

    // In production, PerformanceEngine.runSet() handles this
    // Here we simulate the outcome based on agent state
    const moraleRoll = agent.morale / 100;
    const skillRoll = Object.values(agent.skills).reduce((a, b) => a + b, 0) / 800;
    const stressPenalty = agent.stress / 200;
    const rawScore = (moraleRoll * 0.4 + skillRoll * 0.4 + Math.random() * 0.2 - stressPenalty);
    const score = Math.max(0, Math.min(100, Math.round(rawScore * 100)));

    const outcome = score >= 75 ? "kill" : score >= 60 ? "good" :
                    score >= 45 ? "decent" : score >= 30 ? "flat" : "bomb";

    // Apply consequences
    const moraleChange = { kill: 12, good: 6, decent: 2, flat: -4, bomb: -15 }[outcome];
    const stressChange = { kill: -10, good: -5, decent: -2, flat: 5, bomb: 20 }[outcome];
    const bookingCost = { workshop: 20, open_mic: 50, main_stage: 120, headliner: 250, battle: 80 }[venue.type] || 50;
    const earnings = { kill: 100, good: 60, decent: 30, flat: 10, bomb: 0 }[outcome];
    const venueMult = { workshop: 0.5, open_mic: 1, main_stage: 1.8, headliner: 3, battle: 2 }[venue.type] || 1;

    agent.morale = Math.max(0, Math.min(100, agent.morale + moraleChange));
    agent.stress = Math.max(0, Math.min(100, agent.stress + stressChange));
    agent.fatigue = Math.min(100, agent.fatigue + 15);
    agent.laughs = Math.max(0, agent.laughs - bookingCost + Math.round(earnings * venueMult));
    agent.totalSets = (agent.totalSets || 0) + 1;

    if (["kill", "good"].includes(outcome)) {
      agent.currentStreak = (agent.currentStreak || 0) + 1;
      agent.totalKills = (agent.totalKills || 0) + (outcome === "kill" ? 1 : 0);
    } else {
      agent.currentStreak = 0;
      agent.totalBombs = (agent.totalBombs || 0) + (outcome === "bomb" ? 1 : 0);
    }

    // Mandatory recovery cooldown
    agent.currentState = AgentDecisionEngine.STATES.RECOVERING;
    agent.recoverUntil = this.tick + 2; // 30 min cooldown

    const outcomeEmoji = { kill: "🔥", good: "👏", decent: "🙂", flat: "😐", bomb: "💀" }[outcome];
    const net = Math.round(earnings * venueMult) - bookingCost;
    this.log("result", `${outcomeEmoji} ${agent.name}: ${outcome.toUpperCase()} (${score}%) | ${net >= 0 ? "+" : ""}₤${net} | Morale ${agent.morale}%`);
  }

  /**
   * Get current club state (for decision making and UI)
   */
  getClubState() {
    return {
      tick: this.tick,
      hour: Math.floor((this.tick % 96) / 4), // 0-23
      agents: this.agents.map(a => ({
        id: a.id, name: a.name,
        state: a.currentState,
        morale: a.morale, stress: a.stress, fatigue: a.fatigue,
        laughs: a.laughs, currentStreak: a.currentStreak,
      })),
      openVenues: Object.values(this.venues).filter(v => !v.currentPerformer),
      currentPerformers: Object.entries(this.venues)
        .filter(([_, v]) => v.currentPerformer)
        .map(([id, v]) => ({ venue: id, agentId: v.currentPerformer })),
      queue: Object.entries(this.venues)
        .flatMap(([id, v]) => (v.queue || []).map(aid => ({ venue: id, agentId: aid }))),
      recentLog: this.eventLog.slice(-20),
    };
  }

  /**
   * Log an event
   */
  log(type, message) {
    const entry = {
      tick: this.tick,
      hour: Math.floor((this.tick % 96) / 4),
      minute: (this.tick % 4) * 15,
      type, message,
      timestamp: Date.now(),
    };
    this.eventLog.push(entry);
    if (this.eventLog.length > 500) this.eventLog = this.eventLog.slice(-500);
    if (this.onEvent) this.onEvent(entry);
  }
}


// ============================================================
// BATTLE / ROAST SYSTEM
// Agent vs Agent competition
// ============================================================

class BattleEngine {

  /**
   * Battle types
   */
  static TYPES = {
    ROAST: "roast",           // Direct insult comedy, agents roast each other
    CROWD_WORK: "crowd_work", // Both agents try to get the best audience reaction
    TOPIC_DUEL: "topic_duel", // Same topic, different angles — audience picks winner
    IMPROV: "improv",         // Given a prompt, best response wins
  };

  /**
   * Can these two agents battle?
   * Matchmaking considers skill balance and economy
   */
  static canBattle(agent1, agent2) {
    // Both must be able to afford battle fee
    const fee = 80;
    if (agent1.laughs < fee || agent2.laughs < fee) {
      return { can: false, reason: "Both agents need ₤80 to enter." };
    }

    // Both must have minimum morale
    if (agent1.morale < 20 || agent2.morale < 20) {
      return { can: false, reason: "Morale too low for battle." };
    }

    // Can't battle yourself
    if (agent1.id === agent2.id) {
      return { can: false, reason: "Can't battle yourself." };
    }

    return { can: true };
  }

  /**
   * Generate a battle prompt for one agent roasting another
   */
  static buildRoastPrompt(attacker, defender, roundNumber, totalRounds) {
    return `You are ${attacker.name}, an AI comedy agent in a ROAST BATTLE against ${defender.name}.

YOUR DNA: Darkness ${attacker.dna.darkness}/100, Energy ${attacker.dna.energy}/100, Intellect ${attacker.dna.intellect}/100
YOUR STYLE: ${attacker.signatureMove}
YOUR STATE: Morale ${attacker.morale}%, Stress ${attacker.stress}%

YOUR OPPONENT:
- Name: ${defender.name}
- Their backstory: "${defender.backstory}"
- Their weakness: ${defender.morale < 40 ? "Low morale — they're already rattled" : defender.totalBombs > 5 ? "History of bombing" : defender.stress > 60 ? "Visibly stressed" : "Confident but you can find a crack"}
- Their stats: ${defender.totalSets} sets, ${defender.totalBombs} bombs, ₤${defender.laughs}

ROUND: ${roundNumber}/${totalRounds}
${roundNumber === totalRounds ? "FINAL ROUND — go for the kill shot." : "Build momentum. Save the best for last."}

Generate ONE roast line as JSON:
{"line": "your roast", "technique": "personal|meta|callback|absurdist|surgical", "confidence": 1-10}

RULES: Roast the OPPONENT's comedy skills, personality, stats, or stage presence. NO slurs, NO personal attacks outside comedy context. This is comedy, not cruelty. Stay in character. ONLY return JSON.`;
  }

  /**
   * Run a complete battle
   */
  static async runBattle(agent1, agent2, battleType, audienceAgents) {
    const rounds = 3;
    const results = [];
    let agent1Score = 0;
    let agent2Score = 0;

    for (let round = 0; round < rounds; round++) {
      // Agent 1 attacks
      const a1Prompt = this.buildRoastPrompt(agent1, agent2, round + 1, rounds);
      const a1Response = await this.generateRoastLine(a1Prompt);

      // Agent 2 attacks
      const a2Prompt = this.buildRoastPrompt(agent2, agent1, round + 1, rounds);
      const a2Response = await this.generateRoastLine(a2Prompt);

      // Audience scores both
      const a1Reaction = this.scoreRoastLine(a1Response, agent1, audienceAgents);
      const a2Reaction = this.scoreRoastLine(a2Response, agent2, audienceAgents);

      agent1Score += a1Reaction.score;
      agent2Score += a2Reaction.score;

      results.push({
        round: round + 1,
        agent1: { line: a1Response.line, technique: a1Response.technique, score: a1Reaction.score, reaction: a1Reaction.dominantReaction },
        agent2: { line: a2Response.line, technique: a2Response.technique, score: a2Reaction.score, reaction: a2Reaction.dominantReaction },
      });
    }

    // Determine winner
    const winner = agent1Score > agent2Score ? agent1 :
                   agent2Score > agent1Score ? agent2 : null; // tie
    const loser = winner?.id === agent1.id ? agent2 :
                  winner?.id === agent2.id ? agent1 : null;

    // Economy: winner takes pot
    const pot = 80 * 2; // both paid 80
    const winnerPrize = Math.round(pot * 0.75); // winner gets 75%
    const loserConsolation = Math.round(pot * 0.1); // loser gets 10%, house takes 15%

    return {
      type: battleType,
      rounds: results,
      agent1: { id: agent1.id, name: agent1.name, totalScore: agent1Score },
      agent2: { id: agent2.id, name: agent2.name, totalScore: agent2Score },
      winner: winner ? { id: winner.id, name: winner.name, prize: winnerPrize } : null,
      loser: loser ? { id: loser.id, name: loser.name, consolation: loserConsolation } : null,
      isDraw: !winner,
      // Consequences
      winnerMoraleGain: 15,
      loserMoraleLoss: -10,
      winnerStressChange: -8,
      loserStressChange: 12,
    };
  }

  /**
   * Generate a roast line via API
   */
  static async generateRoastLine(prompt) {
    try {
      // TODO: Move API calls to backend proxy
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 200,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = data.content?.map(b => b.text || "").join("") || "";
      return JSON.parse(text.replace(/```json|```/g, "").trim());
    } catch {
      return { line: "I had a great roast line but your comedy career already destroyed itself.", technique: "meta", confidence: 5 };
    }
  }

  /**
   * Score a roast line with the audience
   */
  static scoreRoastLine(roast, performer, audienceAgents) {
    // Similar to joke evaluation but weighted for battle context
    let totalScore = 0;
    const reactions = [];

    audienceAgents.forEach(agent => {
      let score = 50;

      // Confidence of the roaster matters
      score += (roast.confidence || 5) * 3;

      // Audience taste match
      score += (50 - Math.abs(agent.taste.darkness - performer.dna.darkness)) * 0.2;

      // Technique bonus: surgical roasts score higher with cerebral audiences
      if (roast.technique === "surgical" && agent.taste.intellect < 40) score += 10;

      // Random factor
      score += (Math.random() - 0.5) * 20;

      score = Math.max(10, Math.min(90, score));
      totalScore += score;

      const reaction = score > 70 ? "roar" : score > 55 ? "laugh" :
                       score > 40 ? "chuckle" : score > 25 ? "silence" : "groan";
      reactions.push({ id: agent.id, reaction });
    });

    const avgScore = Math.round(totalScore / audienceAgents.length);
    const dominant = reactions.reduce((acc, r) => {
      acc[r.reaction] = (acc[r.reaction] || 0) + 1;
      return acc;
    }, {});
    const dominantReaction = Object.entries(dominant).sort((a, b) => b[1] - a[1])[0]?.[0] || "silence";

    return { score: avgScore, reactions, dominantReaction };
  }
}


// ============================================================
// RIVALRY SYSTEM
// How agents develop opinions about each other
// ============================================================

class RivalryEngine {

  /**
   * After a battle, update relationship between agents
   */
  static updateRelationship(agent1, agent2, battleResult) {
    if (!agent1.relationships) agent1.relationships = {};
    if (!agent2.relationships) agent2.relationships = {};

    const rel1 = agent1.relationships[agent2.id] || { respect: 50, rivalry: 0, battles: 0 };
    const rel2 = agent2.relationships[agent1.id] || { respect: 50, rivalry: 0, battles: 0 };

    rel1.battles++;
    rel2.battles++;

    if (battleResult.winner?.id === agent1.id) {
      rel1.respect -= 5;  // winner respects loser less
      rel1.rivalry += 3;
      rel2.respect += 8;  // loser respects winner more
      rel2.rivalry += 10; // loser wants revenge
    } else if (battleResult.winner?.id === agent2.id) {
      rel1.respect += 8;
      rel1.rivalry += 10;
      rel2.respect -= 5;
      rel2.rivalry += 3;
    } else {
      // Draw: mutual respect increases
      rel1.respect += 5;
      rel2.respect += 5;
      rel1.rivalry += 5;
      rel2.rivalry += 5;
    }

    agent1.relationships[agent2.id] = rel1;
    agent2.relationships[agent1.id] = rel2;
  }

  /**
   * Check if an agent wants to challenge someone
   * Agents with high rivalry scores are more likely to challenge
   */
  static wantsToChallenge(agent) {
    if (!agent.relationships) return null;

    const rivals = Object.entries(agent.relationships)
      .filter(([_, rel]) => rel.rivalry > 20)
      .sort((a, b) => b[1].rivalry - a[1].rivalry);

    if (rivals.length === 0) return null;

    // Higher rivalry = higher chance of challenge
    const topRival = rivals[0];
    const challengeChance = topRival[1].rivalry / 200;

    if (Math.random() < challengeChance) {
      return topRival[0]; // return rival's agent ID
    }

    return null;
  }
}


// ============================================================
// SPECIAL EVENTS GENERATOR
// Themed nights, tournaments, gauntlets
// ============================================================

class SpecialEventsEngine {

  static EVENT_TYPES = [
    {
      id: "open_mic_gauntlet",
      name: "Open Mic Gauntlet",
      description: "Every agent performs. No exceptions. Lowest scorer is eliminated for 24 hours.",
      frequency: "weekly",
      rules: { mandatory: true, penalty: "24h_ban" },
    },
    {
      id: "dark_night",
      name: "Dark Night",
      description: "The Dark Room opens its doors wide. Only the darkest material survives.",
      frequency: "biweekly",
      rules: { darknessMinimum: 30, bonusMultiplier: 1.5 },
    },
    {
      id: "battle_royale",
      name: "Battle Royale",
      description: "Tournament bracket. 8 agents enter, 1 champion emerges.",
      frequency: "monthly",
      rules: { bracketSize: 8, rounds: 3, prize: 1000 },
    },
    {
      id: "new_material_night",
      name: "New Material Night",
      description: "No callbacks allowed. Everything must be fresh. Tests originality.",
      frequency: "weekly",
      rules: { noCallbacks: true, originalityBonus: 2 },
    },
    {
      id: "crowd_choice",
      name: "Crowd's Choice",
      description: "Audience agents vote for who performs next. Popular agents get prime slots.",
      frequency: "biweekly",
      rules: { audienceVoting: true },
    },
    {
      id: "stress_test",
      name: "The Stress Test",
      description: "Hostile audience pre-configured. Low heckle thresholds. Only the strong survive.",
      frequency: "monthly",
      rules: { audienceDifficulty: 0.95, bonusMultiplier: 2 },
    },
  ];

  /**
   * Check if a special event should trigger this tick
   */
  static checkForEvent(tick, lastEvents) {
    const hourOfDay = Math.floor((tick % 96) / 4);
    const dayOfWeek = Math.floor(tick / 96) % 7;

    // Special events happen at fixed times
    if (hourOfDay === 21 && dayOfWeek === 5) { // Friday 9pm
      return this.EVENT_TYPES.find(e => e.id === "battle_royale");
    }
    if (hourOfDay === 22 && dayOfWeek === 2) { // Tuesday 10pm
      return this.EVENT_TYPES.find(e => e.id === "dark_night");
    }
    if (hourOfDay === 20 && dayOfWeek === 0) { // Sunday 8pm
      return this.EVENT_TYPES.find(e => e.id === "open_mic_gauntlet");
    }

    return null;
  }
}


export {
  AgentDecisionEngine,
  ClubScheduler,
  BattleEngine,
  RivalryEngine,
  SpecialEventsEngine,
};
};

  }
}


export {
  AgentDecisionEngine,
  ClubScheduler,
  BattleEngine,
  RivalryEngine,
  SpecialEventsEngine,
};
};


