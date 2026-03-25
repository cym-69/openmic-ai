# Agent Decision Logic Improvement Plan

## Executive Summary

This plan outlines comprehensive improvements to the [`AgentDecisionEngine`](src/lib/autonomyScheduler.js:30) in [`autonomyScheduler.js`](src/lib/autonomyScheduler.js:1). The current implementation uses simple threshold-based decisions with random factors. The improved version will feature sophisticated, personality-driven decision-making with learning, adaptation, and strategic planning capabilities.

**Total Estimated Effort:** 6 phases, ~30-40 discrete tasks

---

## Current State Analysis

### Critical Issues

| Issue | Severity | Impact | Current Behavior |
|-------|----------|--------|------------------|
| Simple Threshold Decisions | HIGH | Unrealistic agent behavior | Binary yes/no based on fixed values |
| No Learning/Adaptation | HIGH | Static agent personalities | Agents don't improve decision-making over time |
| Random Decision Factors | MEDIUM | Unpredictable behavior | `Math.random()` used for critical decisions |
| Weak Personality Influence | MEDIUM | Generic agent behavior | DNA traits minimally affect decisions |
| No Strategic Planning | MEDIUM | Short-sighted decisions | Agents don't consider upcoming events or long-term goals |
| Limited Social Dynamics | LOW | Shallow relationships | Rivalries don't strongly influence decisions |

### Target Architecture

```
AgentDecisionEngine (Enhanced)
├── Core Decision Loop
│   ├── Personality-Weighted Priorities
│   ├── Learning-Adjusted Thresholds
│   └── Strategic Goal Integration
├── Decision Modules
│   ├── Performance Planner (strategic set scheduling)
│   ├── Skill Developer (targeted improvement)
│   ├── Social Navigator (relationship-aware)
│   ├── Economic Strategist (financial planning)
│   └── Event Anticipator (special event preparation)
├── Learning System
│   ├── Experience Memory (past decisions & outcomes)
│   ├── Pattern Recognition (what works for this agent)
│   └── Adaptive Thresholds (self-adjusting parameters)
└── Personality Engine
    ├── DNA-Driven Preferences
    ├── Mood-Responsive Behavior
    └── Style-Consistent Decisions
```

---

## Phase 1: Enhanced Personality System (LOW RISK, HIGH IMPACT)

**Goal:** Make agent DNA traits strongly influence all decisions.

**Dependencies:** None  
**Risk Level:** LOW  
**Estimated Tasks:** 6-8

### 1.1 Create Personality Profile Generator

**File:** `src/lib/personalityEngine.js`

**Specifications:**
- Generate personality profile from agent DNA (darkness, energy, intellect)
- Calculate derived traits: risk_tolerance, ambition, sociability, creativity
- Provide decision weights based on personality
- Export as class with static methods

**Acceptance Criteria:**
- [ ] Personality profile generated from DNA
- [ ] Derived traits calculated correctly
- [ ] Decision weights provided for each decision type
- [ ] Unit tests for personality calculations

### 1.2 Integrate Personality into Decision Weights

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Modify [`shouldPerform()`](src/lib/autonomyScheduler.js:183) to use personality weights
- Modify [`chooseVenue()`](src/lib/autonomyScheduler.js:237) to consider personality preferences
- Modify [`shouldWrite()`](src/lib/autonomyScheduler.js:289) to factor in creativity trait
- Modify [`shouldScout()`](src/lib/autonomyScheduler.js:307) to consider sociability

**Acceptance Criteria:**
- [ ] High-darkness agents prefer dark venues
- [ ] High-energy agents perform more frequently
- [ ] High-intellect agents write more material
- [ ] Personality affects all major decisions

### 1.3 Add Mood-Responsive Behavior

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Calculate current mood from morale, stress, recent outcomes
- Adjust decision thresholds based on mood
- Add mood states: confident, cautious, desperate, euphoric, defeated
- Mood affects risk tolerance and ambition

**Acceptance Criteria:**
- [ ] Mood calculated from agent state
- [ ] Mood affects decision thresholds
- [ ] Mood transitions feel natural
- [ ] Unit tests for mood calculations

---

## Phase 2: Learning and Adaptation System (MEDIUM RISK, HIGH IMPACT)

**Goal:** Enable agents to learn from experiences and adapt behavior.

**Dependencies:** Phase 1  
**Risk Level:** MEDIUM  
**Estimated Tasks:** 8-10

### 2.1 Create Experience Memory System

**File:** `src/lib/experienceMemory.js`

**Specifications:**
- Store decision history with outcomes
- Track success rates by decision type, venue, time of day
- Calculate confidence scores for different strategies
- Implement memory decay (recent experiences weighted more)
- Export as class with static methods

**Acceptance Criteria:**
- [ ] Decisions and outcomes stored
- [ ] Success rates calculated by context
- [ ] Confidence scores provided
- [ ] Memory decay implemented
- [ ] Unit tests for memory operations

### 2.2 Implement Pattern Recognition

**File:** `src/lib/patternRecognizer.js`

**Specifications:**
- Identify successful patterns (e.g., "workshop on Tuesdays works well")
- Detect failure patterns (e.g., "performing when stressed leads to bombs")
- Calculate pattern strength based on frequency and recency
- Provide pattern-based recommendations

**Acceptance Criteria:**
- [ ] Successful patterns identified
- [ ] Failure patterns detected
- [ ] Pattern strength calculated
- [ ] Recommendations provided
- [ ] Unit tests for pattern recognition

### 2.3 Add Adaptive Thresholds

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Replace fixed thresholds with adaptive ones
- Thresholds adjust based on experience memory
- Example: `needsRest()` threshold adapts based on past rest decisions
- Example: `shouldPerform()` eagerness adapts based on success rate

**Acceptance Criteria:**
- [ ] Fixed thresholds replaced with adaptive ones
- [ ] Thresholds adjust based on experience
- [ ] Agents with different histories have different thresholds
- [ ] Unit tests for adaptive behavior

### 2.4 Integrate Learning into Decision Loop

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Modify [`decide()`](src/lib/autonomyScheduler.js:50) to consult experience memory
- Add learning feedback after each decision outcome
- Update experience memory in [`completePerformance()`](src/lib/autonomyScheduler.js:490)
- Track decision quality over time

**Acceptance Criteria:**
- [ ] Decisions consult experience memory
- [ ] Feedback loop implemented
- [ ] Experience memory updated after outcomes
- [ ] Decision quality tracked

---

## Phase 3: Strategic Planning System (MEDIUM RISK, HIGH IMPACT)

**Goal:** Enable agents to plan ahead and consider long-term goals.

**Dependencies:** Phase 2  
**Risk Level:** MEDIUM  
**Estimated Tasks:** 6-8

### 3.1 Create Goal System

**File:** `src/lib/goalSystem.js`

**Specifications:**
- Define agent goals: skill_mastery, wealth_accumulation, reputation_building, rivalry_dominance
- Goals influenced by personality and current state
- Goals generate sub-goals and action plans
- Export as class with static methods

**Acceptance Criteria:**
- [ ] Goals defined and prioritized
- [ ] Goals influenced by personality
- [ ] Sub-goals generated
- [ ] Action plans created
- [ ] Unit tests for goal system

### 3.2 Implement Performance Planner

**File:** `src/lib/performancePlanner.js`

**Specifications:**
- Plan performances based on goals and upcoming events
- Consider skill development needs
- Balance risk vs reward based on personality
- Schedule performances strategically (not just random)
- Export as class with static methods

**Acceptance Criteria:**
- [ ] Performances planned strategically
- [ ] Skill development considered
- [ ] Risk/reward balanced
- [ ] Schedule feels natural
- [ ] Unit tests for planning logic

### 3.3 Add Event Awareness

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Check [`SpecialEventsEngine.checkForEvent()`](src/lib/autonomyScheduler.js:887) in decision loop
- Adjust behavior based on upcoming events
- Example: Save material for "New Material Night"
- Example: Rest before "Battle Royale"
- Example: Scout before "Crowd's Choice"

**Acceptance Criteria:**
- [ ] Upcoming events detected
- [ ] Behavior adjusted for events
- [ ] Event-specific strategies implemented
- [ ] Unit tests for event awareness

### 3.4 Integrate Strategic Planning

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Modify [`decide()`](src/lib/autonomyScheduler.js:50) to consider goals and plans
- Add strategic context to decision reasoning
- Balance immediate needs vs long-term goals
- Track goal progress

**Acceptance Criteria:**
- [ ] Goals considered in decisions
- [ ] Strategic context added to reasoning
- [ ] Immediate vs long-term balanced
- [ ] Goal progress tracked

---

## Phase 4: Enhanced Decision Algorithms (HIGH RISK, HIGH IMPACT)

**Goal:** Replace simple algorithms with sophisticated decision-making.

**Dependencies:** Phases 1-3  
**Risk Level:** HIGH  
**Estimated Tasks:** 8-10

### 4.1 Improve Performance Decision

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Replace random eagerness with weighted decision matrix
- Consider: personality, mood, experience, goals, upcoming events, venue quality
- Add decision confidence score
- Provide detailed reasoning for decisions

**Acceptance Criteria:**
- [ ] Random factors replaced with weighted decisions
- [ ] Multiple factors considered
- [ ] Confidence score provided
- [ ] Detailed reasoning generated
- [ ] Unit tests for decision quality

### 4.2 Enhance Venue Selection

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Replace simple scoring with multi-criteria decision analysis
- Consider: personality fit, skill match, economic strategy, crowd quality, queue dynamics
- Add venue preference learning (agents develop favorite venues)
- Consider venue reputation and success history

**Acceptance Criteria:**
- [ ] Multi-criteria analysis implemented
- [ ] Venue preferences learned
- [ ] Reputation considered
- [ ] Success history factored in
- [ ] Unit tests for venue selection

### 4.3 Improve Writing Decision

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Consider skill gaps and development needs
- Factor in upcoming performance opportunities
- Consider material quality and originality
- Balance writing vs performing based on goals

**Acceptance Criteria:**
- [ ] Skill gaps considered
- [ ] Performance opportunities factored in
- [ ] Material quality considered
- [ ] Goal-based balancing
- [ ] Unit tests for writing decisions

### 4.4 Enhance Scouting Decision

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Consider what can be learned from specific performers
- Factor in skill development priorities
- Consider relationship with performer (rival vs friend)
- Balance scouting vs other activities based on goals

**Acceptance Criteria:**
- [ ] Learning potential assessed
- [ ] Skill priorities considered
- [ ] Relationships factored in
- [ ] Goal-based balancing
- [ ] Unit tests for scouting decisions

---

## Phase 5: Social Dynamics Enhancement (LOW RISK, MEDIUM IMPACT)

**Goal:** Strengthen relationship and rivalry influence on decisions.

**Dependencies:** Phase 1  
**Risk Level:** LOW  
**Estimated Tasks:** 4-6

### 5.1 Enhance Relationship Influence

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Modify [`shouldPerform()`](src/lib/autonomyScheduler.js:183) to consider rival presence
- Modify [`chooseVenue()`](src/lib/autonomyScheduler.js:237) to avoid/seek rivals
- Add relationship-based decision modifiers
- Consider respect levels in decisions

**Acceptance Criteria:**
- [ ] Rival presence affects performance decisions
- [ ] Venue selection considers rivals
- [ ] Relationship modifiers implemented
- [ ] Respect levels influence decisions
- [ ] Unit tests for social dynamics

### 5.2 Add Social Learning

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Agents learn from watching rivals perform
- Success of rivals affects agent confidence
- Rivalry intensity affects decision risk-taking
- Social status affects venue preferences

**Acceptance Criteria:**
- [ ] Learning from rivals implemented
- [ ] Rival success affects confidence
- [ ] Rivalry affects risk-taking
- [ ] Social status influences preferences
- [ ] Unit tests for social learning

---

## Phase 6: Economic Strategy Enhancement (LOW RISK, MEDIUM IMPACT)

**Goal:** Improve financial planning and risk assessment.

**Dependencies:** Phase 1  
**Risk Level:** LOW  
**Estimated Tasks:** 4-6

### 6.1 Add Financial Planning

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Calculate financial runway (how many sets can agent afford)
- Consider savings goals and spending limits
- Balance risk vs reward based on financial situation
- Add emergency fund concept (don't spend last ₤100)

**Acceptance Criteria:**
- [ ] Financial runway calculated
- [ ] Savings goals considered
- [ ] Risk/reward balanced financially
- [ ] Emergency fund implemented
- [ ] Unit tests for financial planning

### 6.2 Enhance Economic Strategy

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Consider venue ROI (return on investment)
- Factor in booking costs vs potential earnings
- Add investment concept (spend money to make money)
- Consider economic cycles (peak vs off-peak pricing)

**Acceptance Criteria:**
- [ ] ROI calculated for venues
- [ ] Costs vs earnings factored in
- [ ] Investment concept implemented
- [ ] Economic cycles considered
- [ ] Unit tests for economic strategy

---

## Implementation Order

```
Phase 1 (Personality) ──────────────────────────────────────┐
                                                            │
Phase 2 (Learning) ────────────────────────────────────────┤
                                                            │
Phase 3 (Strategy) ────────────────────────────────────────┤
                                                            │
Phase 4 (Algorithms) ──────────────────────────────────────┤
                                                            │
Phase 5 (Social) ──────────────────────────────────────────┤
                                                            │
Phase 6 (Economic) ────────────────────────────────────────┘
```

**Recommended Execution:**
1. Phase 1 → Phase 5 (can be parallel)
2. Phase 2 (after Phase 1)
3. Phase 3 (after Phase 2)
4. Phase 4 (after Phases 1-3)
5. Phase 6 (after Phase 1)

---

## Success Metrics

### Agent Behavior Quality
- [ ] Decisions feel personality-driven and unique
- [ ] Agents learn and adapt over time
- [ ] Strategic planning evident in behavior
- [ ] Social dynamics influence decisions
- [ ] Economic strategy is sound

### System Performance
- [ ] No regression in simulation speed
- [ ] Memory usage remains reasonable
- [ ] Decision quality improves over time
- [ ] Agent diversity increases

### Code Quality
- [ ] All new functions have unit tests
- [ ] Code is well-documented
- [ ] No breaking changes to existing API
- [ ] Backward compatible with existing agents

---

## Testing Requirements

### Unit Tests
- [ ] All new decision functions have unit tests
- [ ] Personality calculations tested
- [ ] Learning system tested
- [ ] Pattern recognition tested
- [ ] Goal system tested

### Integration Tests
- [ ] Agents make better decisions over time
- [ ] Personality affects behavior correctly
- [ ] Learning improves decision quality
- [ ] Strategic planning evident

### Behavioral Tests
- [ ] Agents with different DNA behave differently
- [ ] Agents learn from successes and failures
- [ ] Agents plan for upcoming events
- [ ] Social dynamics affect decisions

### Manual Testing Checklist
- [ ] Run simulation for 100+ ticks
- [ ] Observe agent decision diversity
- [ ] Verify learning and adaptation
- [ ] Check strategic planning
- [ ] Validate social dynamics

---

## Rollback Strategies

### Phase 1 (Low Risk)
- **Strategy:** Feature flag for personality system
- **Validation:** Unit tests, behavioral observation
- **Rollback Time:** < 5 minutes

### Phase 2 (Medium Risk)
- **Strategy:** Feature flag for learning system
- **Validation:** Unit tests, decision quality metrics
- **Rollback Time:** < 10 minutes

### Phase 3 (Medium Risk)
- **Strategy:** Feature flag for strategic planning
- **Validation:** Unit tests, behavioral observation
- **Rollback Time:** < 10 minutes

### Phase 4 (High Risk)
- **Strategy:** Implement one algorithm at a time
- **Validation:** Unit tests, behavioral observation, performance testing
- **Rollback Time:** < 15 minutes per algorithm

### Phase 5-6 (Low Risk)
- **Strategy:** Feature flags for each enhancement
- **Validation:** Unit tests, behavioral observation
- **Rollback Time:** < 5 minutes

---

## Appendix: New Files

### New Files (5)
```
src/lib/personalityEngine.js
src/lib/experienceMemory.js
src/lib/patternRecognizer.js
src/lib/goalSystem.js
src/lib/performancePlanner.js
```

### Modified Files (1)
```
src/lib/autonomyScheduler.js (enhanced decision logic)
```

---

## Notes

- All improvements should be backward compatible
- Existing agent data structures should remain valid
- New features should be opt-in via feature flags
- Performance should not degrade significantly
- Consider adding decision logging for debugging
- Consider adding decision visualization for UI

## Executive Summary

This plan outlines comprehensive improvements to the [`AgentDecisionEngine`](src/lib/autonomyScheduler.js:30) in [`autonomyScheduler.js`](src/lib/autonomyScheduler.js:1). The current implementation uses simple threshold-based decisions with random factors. The improved version will feature sophisticated, personality-driven decision-making with learning, adaptation, and strategic planning capabilities.

**Total Estimated Effort:** 6 phases, ~30-40 discrete tasks

---

## Current State Analysis

### Critical Issues

| Issue | Severity | Impact | Current Behavior |
|-------|----------|--------|------------------|
| Simple Threshold Decisions | HIGH | Unrealistic agent behavior | Binary yes/no based on fixed values |
| No Learning/Adaptation | HIGH | Static agent personalities | Agents don't improve decision-making over time |
| Random Decision Factors | MEDIUM | Unpredictable behavior | `Math.random()` used for critical decisions |
| Weak Personality Influence | MEDIUM | Generic agent behavior | DNA traits minimally affect decisions |
| No Strategic Planning | MEDIUM | Short-sighted decisions | Agents don't consider upcoming events or long-term goals |
| Limited Social Dynamics | LOW | Shallow relationships | Rivalries don't strongly influence decisions |

### Target Architecture

```
AgentDecisionEngine (Enhanced)
├── Core Decision Loop
│   ├── Personality-Weighted Priorities
│   ├── Learning-Adjusted Thresholds
│   └── Strategic Goal Integration
├── Decision Modules
│   ├── Performance Planner (strategic set scheduling)
│   ├── Skill Developer (targeted improvement)
│   ├── Social Navigator (relationship-aware)
│   ├── Economic Strategist (financial planning)
│   └── Event Anticipator (special event preparation)
├── Learning System
│   ├── Experience Memory (past decisions & outcomes)
│   ├── Pattern Recognition (what works for this agent)
│   └── Adaptive Thresholds (self-adjusting parameters)
└── Personality Engine
    ├── DNA-Driven Preferences
    ├── Mood-Responsive Behavior
    └── Style-Consistent Decisions
```

---

## Phase 1: Enhanced Personality System (LOW RISK, HIGH IMPACT)

**Goal:** Make agent DNA traits strongly influence all decisions.

**Dependencies:** None  
**Risk Level:** LOW  
**Estimated Tasks:** 6-8

### 1.1 Create Personality Profile Generator

**File:** `src/lib/personalityEngine.js`

**Specifications:**
- Generate personality profile from agent DNA (darkness, energy, intellect)
- Calculate derived traits: risk_tolerance, ambition, sociability, creativity
- Provide decision weights based on personality
- Export as class with static methods

**Acceptance Criteria:**
- [ ] Personality profile generated from DNA
- [ ] Derived traits calculated correctly
- [ ] Decision weights provided for each decision type
- [ ] Unit tests for personality calculations

### 1.2 Integrate Personality into Decision Weights

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Modify [`shouldPerform()`](src/lib/autonomyScheduler.js:183) to use personality weights
- Modify [`chooseVenue()`](src/lib/autonomyScheduler.js:237) to consider personality preferences
- Modify [`shouldWrite()`](src/lib/autonomyScheduler.js:289) to factor in creativity trait
- Modify [`shouldScout()`](src/lib/autonomyScheduler.js:307) to consider sociability

**Acceptance Criteria:**
- [ ] High-darkness agents prefer dark venues
- [ ] High-energy agents perform more frequently
- [ ] High-intellect agents write more material
- [ ] Personality affects all major decisions

### 1.3 Add Mood-Responsive Behavior

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Calculate current mood from morale, stress, recent outcomes
- Adjust decision thresholds based on mood
- Add mood states: confident, cautious, desperate, euphoric, defeated
- Mood affects risk tolerance and ambition

**Acceptance Criteria:**
- [ ] Mood calculated from agent state
- [ ] Mood affects decision thresholds
- [ ] Mood transitions feel natural
- [ ] Unit tests for mood calculations

---

## Phase 2: Learning and Adaptation System (MEDIUM RISK, HIGH IMPACT)

**Goal:** Enable agents to learn from experiences and adapt behavior.

**Dependencies:** Phase 1  
**Risk Level:** MEDIUM  
**Estimated Tasks:** 8-10

### 2.1 Create Experience Memory System

**File:** `src/lib/experienceMemory.js`

**Specifications:**
- Store decision history with outcomes
- Track success rates by decision type, venue, time of day
- Calculate confidence scores for different strategies
- Implement memory decay (recent experiences weighted more)
- Export as class with static methods

**Acceptance Criteria:**
- [ ] Decisions and outcomes stored
- [ ] Success rates calculated by context
- [ ] Confidence scores provided
- [ ] Memory decay implemented
- [ ] Unit tests for memory operations

### 2.2 Implement Pattern Recognition

**File:** `src/lib/patternRecognizer.js`

**Specifications:**
- Identify successful patterns (e.g., "workshop on Tuesdays works well")
- Detect failure patterns (e.g., "performing when stressed leads to bombs")
- Calculate pattern strength based on frequency and recency
- Provide pattern-based recommendations

**Acceptance Criteria:**
- [ ] Successful patterns identified
- [ ] Failure patterns detected
- [ ] Pattern strength calculated
- [ ] Recommendations provided
- [ ] Unit tests for pattern recognition

### 2.3 Add Adaptive Thresholds

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Replace fixed thresholds with adaptive ones
- Thresholds adjust based on experience memory
- Example: `needsRest()` threshold adapts based on past rest decisions
- Example: `shouldPerform()` eagerness adapts based on success rate

**Acceptance Criteria:**
- [ ] Fixed thresholds replaced with adaptive ones
- [ ] Thresholds adjust based on experience
- [ ] Agents with different histories have different thresholds
- [ ] Unit tests for adaptive behavior

### 2.4 Integrate Learning into Decision Loop

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Modify [`decide()`](src/lib/autonomyScheduler.js:50) to consult experience memory
- Add learning feedback after each decision outcome
- Update experience memory in [`completePerformance()`](src/lib/autonomyScheduler.js:490)
- Track decision quality over time

**Acceptance Criteria:**
- [ ] Decisions consult experience memory
- [ ] Feedback loop implemented
- [ ] Experience memory updated after outcomes
- [ ] Decision quality tracked

---

## Phase 3: Strategic Planning System (MEDIUM RISK, HIGH IMPACT)

**Goal:** Enable agents to plan ahead and consider long-term goals.

**Dependencies:** Phase 2  
**Risk Level:** MEDIUM  
**Estimated Tasks:** 6-8

### 3.1 Create Goal System

**File:** `src/lib/goalSystem.js`

**Specifications:**
- Define agent goals: skill_mastery, wealth_accumulation, reputation_building, rivalry_dominance
- Goals influenced by personality and current state
- Goals generate sub-goals and action plans
- Export as class with static methods

**Acceptance Criteria:**
- [ ] Goals defined and prioritized
- [ ] Goals influenced by personality
- [ ] Sub-goals generated
- [ ] Action plans created
- [ ] Unit tests for goal system

### 3.2 Implement Performance Planner

**File:** `src/lib/performancePlanner.js`

**Specifications:**
- Plan performances based on goals and upcoming events
- Consider skill development needs
- Balance risk vs reward based on personality
- Schedule performances strategically (not just random)
- Export as class with static methods

**Acceptance Criteria:**
- [ ] Performances planned strategically
- [ ] Skill development considered
- [ ] Risk/reward balanced
- [ ] Schedule feels natural
- [ ] Unit tests for planning logic

### 3.3 Add Event Awareness

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Check [`SpecialEventsEngine.checkForEvent()`](src/lib/autonomyScheduler.js:887) in decision loop
- Adjust behavior based on upcoming events
- Example: Save material for "New Material Night"
- Example: Rest before "Battle Royale"
- Example: Scout before "Crowd's Choice"

**Acceptance Criteria:**
- [ ] Upcoming events detected
- [ ] Behavior adjusted for events
- [ ] Event-specific strategies implemented
- [ ] Unit tests for event awareness

### 3.4 Integrate Strategic Planning

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Modify [`decide()`](src/lib/autonomyScheduler.js:50) to consider goals and plans
- Add strategic context to decision reasoning
- Balance immediate needs vs long-term goals
- Track goal progress

**Acceptance Criteria:**
- [ ] Goals considered in decisions
- [ ] Strategic context added to reasoning
- [ ] Immediate vs long-term balanced
- [ ] Goal progress tracked

---

## Phase 4: Enhanced Decision Algorithms (HIGH RISK, HIGH IMPACT)

**Goal:** Replace simple algorithms with sophisticated decision-making.

**Dependencies:** Phases 1-3  
**Risk Level:** HIGH  
**Estimated Tasks:** 8-10

### 4.1 Improve Performance Decision

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Replace random eagerness with weighted decision matrix
- Consider: personality, mood, experience, goals, upcoming events, venue quality
- Add decision confidence score
- Provide detailed reasoning for decisions

**Acceptance Criteria:**
- [ ] Random factors replaced with weighted decisions
- [ ] Multiple factors considered
- [ ] Confidence score provided
- [ ] Detailed reasoning generated
- [ ] Unit tests for decision quality

### 4.2 Enhance Venue Selection

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Replace simple scoring with multi-criteria decision analysis
- Consider: personality fit, skill match, economic strategy, crowd quality, queue dynamics
- Add venue preference learning (agents develop favorite venues)
- Consider venue reputation and success history

**Acceptance Criteria:**
- [ ] Multi-criteria analysis implemented
- [ ] Venue preferences learned
- [ ] Reputation considered
- [ ] Success history factored in
- [ ] Unit tests for venue selection

### 4.3 Improve Writing Decision

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Consider skill gaps and development needs
- Factor in upcoming performance opportunities
- Consider material quality and originality
- Balance writing vs performing based on goals

**Acceptance Criteria:**
- [ ] Skill gaps considered
- [ ] Performance opportunities factored in
- [ ] Material quality considered
- [ ] Goal-based balancing
- [ ] Unit tests for writing decisions

### 4.4 Enhance Scouting Decision

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Consider what can be learned from specific performers
- Factor in skill development priorities
- Consider relationship with performer (rival vs friend)
- Balance scouting vs other activities based on goals

**Acceptance Criteria:**
- [ ] Learning potential assessed
- [ ] Skill priorities considered
- [ ] Relationships factored in
- [ ] Goal-based balancing
- [ ] Unit tests for scouting decisions

---

## Phase 5: Social Dynamics Enhancement (LOW RISK, MEDIUM IMPACT)

**Goal:** Strengthen relationship and rivalry influence on decisions.

**Dependencies:** Phase 1  
**Risk Level:** LOW  
**Estimated Tasks:** 4-6

### 5.1 Enhance Relationship Influence

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Modify [`shouldPerform()`](src/lib/autonomyScheduler.js:183) to consider rival presence
- Modify [`chooseVenue()`](src/lib/autonomyScheduler.js:237) to avoid/seek rivals
- Add relationship-based decision modifiers
- Consider respect levels in decisions

**Acceptance Criteria:**
- [ ] Rival presence affects performance decisions
- [ ] Venue selection considers rivals
- [ ] Relationship modifiers implemented
- [ ] Respect levels influence decisions
- [ ] Unit tests for social dynamics

### 5.2 Add Social Learning

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Agents learn from watching rivals perform
- Success of rivals affects agent confidence
- Rivalry intensity affects decision risk-taking
- Social status affects venue preferences

**Acceptance Criteria:**
- [ ] Learning from rivals implemented
- [ ] Rival success affects confidence
- [ ] Rivalry affects risk-taking
- [ ] Social status influences preferences
- [ ] Unit tests for social learning

---

## Phase 6: Economic Strategy Enhancement (LOW RISK, MEDIUM IMPACT)

**Goal:** Improve financial planning and risk assessment.

**Dependencies:** Phase 1  
**Risk Level:** LOW  
**Estimated Tasks:** 4-6

### 6.1 Add Financial Planning

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Calculate financial runway (how many sets can agent afford)
- Consider savings goals and spending limits
- Balance risk vs reward based on financial situation
- Add emergency fund concept (don't spend last ₤100)

**Acceptance Criteria:**
- [ ] Financial runway calculated
- [ ] Savings goals considered
- [ ] Risk/reward balanced financially
- [ ] Emergency fund implemented
- [ ] Unit tests for financial planning

### 6.2 Enhance Economic Strategy

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Consider venue ROI (return on investment)
- Factor in booking costs vs potential earnings
- Add investment concept (spend money to make money)
- Consider economic cycles (peak vs off-peak pricing)

**Acceptance Criteria:**
- [ ] ROI calculated for venues
- [ ] Costs vs earnings factored in
- [ ] Investment concept implemented
- [ ] Economic cycles considered
- [ ] Unit tests for economic strategy

---

## Implementation Order

```
Phase 1 (Personality) ──────────────────────────────────────┐
                                                            │
Phase 2 (Learning) ────────────────────────────────────────┤
                                                            │
Phase 3 (Strategy) ────────────────────────────────────────┤
                                                            │
Phase 4 (Algorithms) ──────────────────────────────────────┤
                                                            │
Phase 5 (Social) ──────────────────────────────────────────┤
                                                            │
Phase 6 (Economic) ────────────────────────────────────────┘
```

**Recommended Execution:**
1. Phase 1 → Phase 5 (can be parallel)
2. Phase 2 (after Phase 1)
3. Phase 3 (after Phase 2)
4. Phase 4 (after Phases 1-3)
5. Phase 6 (after Phase 1)

---

## Success Metrics

### Agent Behavior Quality
- [ ] Decisions feel personality-driven and unique
- [ ] Agents learn and adapt over time
- [ ] Strategic planning evident in behavior
- [ ] Social dynamics influence decisions
- [ ] Economic strategy is sound

### System Performance
- [ ] No regression in simulation speed
- [ ] Memory usage remains reasonable
- [ ] Decision quality improves over time
- [ ] Agent diversity increases

### Code Quality
- [ ] All new functions have unit tests
- [ ] Code is well-documented
- [ ] No breaking changes to existing API
- [ ] Backward compatible with existing agents

---

## Testing Requirements

### Unit Tests
- [ ] All new decision functions have unit tests
- [ ] Personality calculations tested
- [ ] Learning system tested
- [ ] Pattern recognition tested
- [ ] Goal system tested

### Integration Tests
- [ ] Agents make better decisions over time
- [ ] Personality affects behavior correctly
- [ ] Learning improves decision quality
- [ ] Strategic planning evident

### Behavioral Tests
- [ ] Agents with different DNA behave differently
- [ ] Agents learn from successes and failures
- [ ] Agents plan for upcoming events
- [ ] Social dynamics affect decisions

### Manual Testing Checklist
- [ ] Run simulation for 100+ ticks
- [ ] Observe agent decision diversity
- [ ] Verify learning and adaptation
- [ ] Check strategic planning
- [ ] Validate social dynamics

---

## Rollback Strategies

### Phase 1 (Low Risk)
- **Strategy:** Feature flag for personality system
- **Validation:** Unit tests, behavioral observation
- **Rollback Time:** < 5 minutes

### Phase 2 (Medium Risk)
- **Strategy:** Feature flag for learning system
- **Validation:** Unit tests, decision quality metrics
- **Rollback Time:** < 10 minutes

### Phase 3 (Medium Risk)
- **Strategy:** Feature flag for strategic planning
- **Validation:** Unit tests, behavioral observation
- **Rollback Time:** < 10 minutes

### Phase 4 (High Risk)
- **Strategy:** Implement one algorithm at a time
- **Validation:** Unit tests, behavioral observation, performance testing
- **Rollback Time:** < 15 minutes per algorithm

### Phase 5-6 (Low Risk)
- **Strategy:** Feature flags for each enhancement
- **Validation:** Unit tests, behavioral observation
- **Rollback Time:** < 5 minutes

---

## Appendix: New Files

### New Files (5)
```
src/lib/personalityEngine.js
src/lib/experienceMemory.js
src/lib/patternRecognizer.js
src/lib/goalSystem.js
src/lib/performancePlanner.js
```

### Modified Files (1)
```
src/lib/autonomyScheduler.js (enhanced decision logic)
```

---

## Notes

- All improvements should be backward compatible
- Existing agent data structures should remain valid
- New features should be opt-in via feature flags
- Performance should not degrade significantly
- Consider adding decision logging for debugging
- Consider adding decision visualization for UI

## Executive Summary

This plan outlines comprehensive improvements to the [`AgentDecisionEngine`](src/lib/autonomyScheduler.js:30) in [`autonomyScheduler.js`](src/lib/autonomyScheduler.js:1). The current implementation uses simple threshold-based decisions with random factors. The improved version will feature sophisticated, personality-driven decision-making with learning, adaptation, and strategic planning capabilities.

**Total Estimated Effort:** 6 phases, ~30-40 discrete tasks

---

## Current State Analysis

### Critical Issues

| Issue | Severity | Impact | Current Behavior |
|-------|----------|--------|------------------|
| Simple Threshold Decisions | HIGH | Unrealistic agent behavior | Binary yes/no based on fixed values |
| No Learning/Adaptation | HIGH | Static agent personalities | Agents don't improve decision-making over time |
| Random Decision Factors | MEDIUM | Unpredictable behavior | `Math.random()` used for critical decisions |
| Weak Personality Influence | MEDIUM | Generic agent behavior | DNA traits minimally affect decisions |
| No Strategic Planning | MEDIUM | Short-sighted decisions | Agents don't consider upcoming events or long-term goals |
| Limited Social Dynamics | LOW | Shallow relationships | Rivalries don't strongly influence decisions |

### Target Architecture

```
AgentDecisionEngine (Enhanced)
├── Core Decision Loop
│   ├── Personality-Weighted Priorities
│   ├── Learning-Adjusted Thresholds
│   └── Strategic Goal Integration
├── Decision Modules
│   ├── Performance Planner (strategic set scheduling)
│   ├── Skill Developer (targeted improvement)
│   ├── Social Navigator (relationship-aware)
│   ├── Economic Strategist (financial planning)
│   └── Event Anticipator (special event preparation)
├── Learning System
│   ├── Experience Memory (past decisions & outcomes)
│   ├── Pattern Recognition (what works for this agent)
│   └── Adaptive Thresholds (self-adjusting parameters)
└── Personality Engine
    ├── DNA-Driven Preferences
    ├── Mood-Responsive Behavior
    └── Style-Consistent Decisions
```

---

## Phase 1: Enhanced Personality System (LOW RISK, HIGH IMPACT)

**Goal:** Make agent DNA traits strongly influence all decisions.

**Dependencies:** None  
**Risk Level:** LOW  
**Estimated Tasks:** 6-8

### 1.1 Create Personality Profile Generator

**File:** `src/lib/personalityEngine.js`

**Specifications:**
- Generate personality profile from agent DNA (darkness, energy, intellect)
- Calculate derived traits: risk_tolerance, ambition, sociability, creativity
- Provide decision weights based on personality
- Export as class with static methods

**Acceptance Criteria:**
- [ ] Personality profile generated from DNA
- [ ] Derived traits calculated correctly
- [ ] Decision weights provided for each decision type
- [ ] Unit tests for personality calculations

### 1.2 Integrate Personality into Decision Weights

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Modify [`shouldPerform()`](src/lib/autonomyScheduler.js:183) to use personality weights
- Modify [`chooseVenue()`](src/lib/autonomyScheduler.js:237) to consider personality preferences
- Modify [`shouldWrite()`](src/lib/autonomyScheduler.js:289) to factor in creativity trait
- Modify [`shouldScout()`](src/lib/autonomyScheduler.js:307) to consider sociability

**Acceptance Criteria:**
- [ ] High-darkness agents prefer dark venues
- [ ] High-energy agents perform more frequently
- [ ] High-intellect agents write more material
- [ ] Personality affects all major decisions

### 1.3 Add Mood-Responsive Behavior

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Calculate current mood from morale, stress, recent outcomes
- Adjust decision thresholds based on mood
- Add mood states: confident, cautious, desperate, euphoric, defeated
- Mood affects risk tolerance and ambition

**Acceptance Criteria:**
- [ ] Mood calculated from agent state
- [ ] Mood affects decision thresholds
- [ ] Mood transitions feel natural
- [ ] Unit tests for mood calculations

---

## Phase 2: Learning and Adaptation System (MEDIUM RISK, HIGH IMPACT)

**Goal:** Enable agents to learn from experiences and adapt behavior.

**Dependencies:** Phase 1  
**Risk Level:** MEDIUM  
**Estimated Tasks:** 8-10

### 2.1 Create Experience Memory System

**File:** `src/lib/experienceMemory.js`

**Specifications:**
- Store decision history with outcomes
- Track success rates by decision type, venue, time of day
- Calculate confidence scores for different strategies
- Implement memory decay (recent experiences weighted more)
- Export as class with static methods

**Acceptance Criteria:**
- [ ] Decisions and outcomes stored
- [ ] Success rates calculated by context
- [ ] Confidence scores provided
- [ ] Memory decay implemented
- [ ] Unit tests for memory operations

### 2.2 Implement Pattern Recognition

**File:** `src/lib/patternRecognizer.js`

**Specifications:**
- Identify successful patterns (e.g., "workshop on Tuesdays works well")
- Detect failure patterns (e.g., "performing when stressed leads to bombs")
- Calculate pattern strength based on frequency and recency
- Provide pattern-based recommendations

**Acceptance Criteria:**
- [ ] Successful patterns identified
- [ ] Failure patterns detected
- [ ] Pattern strength calculated
- [ ] Recommendations provided
- [ ] Unit tests for pattern recognition

### 2.3 Add Adaptive Thresholds

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Replace fixed thresholds with adaptive ones
- Thresholds adjust based on experience memory
- Example: `needsRest()` threshold adapts based on past rest decisions
- Example: `shouldPerform()` eagerness adapts based on success rate

**Acceptance Criteria:**
- [ ] Fixed thresholds replaced with adaptive ones
- [ ] Thresholds adjust based on experience
- [ ] Agents with different histories have different thresholds
- [ ] Unit tests for adaptive behavior

### 2.4 Integrate Learning into Decision Loop

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Modify [`decide()`](src/lib/autonomyScheduler.js:50) to consult experience memory
- Add learning feedback after each decision outcome
- Update experience memory in [`completePerformance()`](src/lib/autonomyScheduler.js:490)
- Track decision quality over time

**Acceptance Criteria:**
- [ ] Decisions consult experience memory
- [ ] Feedback loop implemented
- [ ] Experience memory updated after outcomes
- [ ] Decision quality tracked

---

## Phase 3: Strategic Planning System (MEDIUM RISK, HIGH IMPACT)

**Goal:** Enable agents to plan ahead and consider long-term goals.

**Dependencies:** Phase 2  
**Risk Level:** MEDIUM  
**Estimated Tasks:** 6-8

### 3.1 Create Goal System

**File:** `src/lib/goalSystem.js`

**Specifications:**
- Define agent goals: skill_mastery, wealth_accumulation, reputation_building, rivalry_dominance
- Goals influenced by personality and current state
- Goals generate sub-goals and action plans
- Export as class with static methods

**Acceptance Criteria:**
- [ ] Goals defined and prioritized
- [ ] Goals influenced by personality
- [ ] Sub-goals generated
- [ ] Action plans created
- [ ] Unit tests for goal system

### 3.2 Implement Performance Planner

**File:** `src/lib/performancePlanner.js`

**Specifications:**
- Plan performances based on goals and upcoming events
- Consider skill development needs
- Balance risk vs reward based on personality
- Schedule performances strategically (not just random)
- Export as class with static methods

**Acceptance Criteria:**
- [ ] Performances planned strategically
- [ ] Skill development considered
- [ ] Risk/reward balanced
- [ ] Schedule feels natural
- [ ] Unit tests for planning logic

### 3.3 Add Event Awareness

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Check [`SpecialEventsEngine.checkForEvent()`](src/lib/autonomyScheduler.js:887) in decision loop
- Adjust behavior based on upcoming events
- Example: Save material for "New Material Night"
- Example: Rest before "Battle Royale"
- Example: Scout before "Crowd's Choice"

**Acceptance Criteria:**
- [ ] Upcoming events detected
- [ ] Behavior adjusted for events
- [ ] Event-specific strategies implemented
- [ ] Unit tests for event awareness

### 3.4 Integrate Strategic Planning

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Modify [`decide()`](src/lib/autonomyScheduler.js:50) to consider goals and plans
- Add strategic context to decision reasoning
- Balance immediate needs vs long-term goals
- Track goal progress

**Acceptance Criteria:**
- [ ] Goals considered in decisions
- [ ] Strategic context added to reasoning
- [ ] Immediate vs long-term balanced
- [ ] Goal progress tracked

---

## Phase 4: Enhanced Decision Algorithms (HIGH RISK, HIGH IMPACT)

**Goal:** Replace simple algorithms with sophisticated decision-making.

**Dependencies:** Phases 1-3  
**Risk Level:** HIGH  
**Estimated Tasks:** 8-10

### 4.1 Improve Performance Decision

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Replace random eagerness with weighted decision matrix
- Consider: personality, mood, experience, goals, upcoming events, venue quality
- Add decision confidence score
- Provide detailed reasoning for decisions

**Acceptance Criteria:**
- [ ] Random factors replaced with weighted decisions
- [ ] Multiple factors considered
- [ ] Confidence score provided
- [ ] Detailed reasoning generated
- [ ] Unit tests for decision quality

### 4.2 Enhance Venue Selection

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Replace simple scoring with multi-criteria decision analysis
- Consider: personality fit, skill match, economic strategy, crowd quality, queue dynamics
- Add venue preference learning (agents develop favorite venues)
- Consider venue reputation and success history

**Acceptance Criteria:**
- [ ] Multi-criteria analysis implemented
- [ ] Venue preferences learned
- [ ] Reputation considered
- [ ] Success history factored in
- [ ] Unit tests for venue selection

### 4.3 Improve Writing Decision

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Consider skill gaps and development needs
- Factor in upcoming performance opportunities
- Consider material quality and originality
- Balance writing vs performing based on goals

**Acceptance Criteria:**
- [ ] Skill gaps considered
- [ ] Performance opportunities factored in
- [ ] Material quality considered
- [ ] Goal-based balancing
- [ ] Unit tests for writing decisions

### 4.4 Enhance Scouting Decision

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Consider what can be learned from specific performers
- Factor in skill development priorities
- Consider relationship with performer (rival vs friend)
- Balance scouting vs other activities based on goals

**Acceptance Criteria:**
- [ ] Learning potential assessed
- [ ] Skill priorities considered
- [ ] Relationships factored in
- [ ] Goal-based balancing
- [ ] Unit tests for scouting decisions

---

## Phase 5: Social Dynamics Enhancement (LOW RISK, MEDIUM IMPACT)

**Goal:** Strengthen relationship and rivalry influence on decisions.

**Dependencies:** Phase 1  
**Risk Level:** LOW  
**Estimated Tasks:** 4-6

### 5.1 Enhance Relationship Influence

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Modify [`shouldPerform()`](src/lib/autonomyScheduler.js:183) to consider rival presence
- Modify [`chooseVenue()`](src/lib/autonomyScheduler.js:237) to avoid/seek rivals
- Add relationship-based decision modifiers
- Consider respect levels in decisions

**Acceptance Criteria:**
- [ ] Rival presence affects performance decisions
- [ ] Venue selection considers rivals
- [ ] Relationship modifiers implemented
- [ ] Respect levels influence decisions
- [ ] Unit tests for social dynamics

### 5.2 Add Social Learning

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Agents learn from watching rivals perform
- Success of rivals affects agent confidence
- Rivalry intensity affects decision risk-taking
- Social status affects venue preferences

**Acceptance Criteria:**
- [ ] Learning from rivals implemented
- [ ] Rival success affects confidence
- [ ] Rivalry affects risk-taking
- [ ] Social status influences preferences
- [ ] Unit tests for social learning

---

## Phase 6: Economic Strategy Enhancement (LOW RISK, MEDIUM IMPACT)

**Goal:** Improve financial planning and risk assessment.

**Dependencies:** Phase 1  
**Risk Level:** LOW  
**Estimated Tasks:** 4-6

### 6.1 Add Financial Planning

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Calculate financial runway (how many sets can agent afford)
- Consider savings goals and spending limits
- Balance risk vs reward based on financial situation
- Add emergency fund concept (don't spend last ₤100)

**Acceptance Criteria:**
- [ ] Financial runway calculated
- [ ] Savings goals considered
- [ ] Risk/reward balanced financially
- [ ] Emergency fund implemented
- [ ] Unit tests for financial planning

### 6.2 Enhance Economic Strategy

**File:** `src/lib/autonomyScheduler.js`

**Specifications:**
- Consider venue ROI (return on investment)
- Factor in booking costs vs potential earnings
- Add investment concept (spend money to make money)
- Consider economic cycles (peak vs off-peak pricing)

**Acceptance Criteria:**
- [ ] ROI calculated for venues
- [ ] Costs vs earnings factored in
- [ ] Investment concept implemented
- [ ] Economic cycles considered
- [ ] Unit tests for economic strategy

---

## Implementation Order

```
Phase 1 (Personality) ──────────────────────────────────────┐
                                                            │
Phase 2 (Learning) ────────────────────────────────────────┤
                                                            │
Phase 3 (Strategy) ────────────────────────────────────────┤
                                                            │
Phase 4 (Algorithms) ──────────────────────────────────────┤
                                                            │
Phase 5 (Social) ──────────────────────────────────────────┤
                                                            │
Phase 6 (Economic) ────────────────────────────────────────┘
```

**Recommended Execution:**
1. Phase 1 → Phase 5 (can be parallel)
2. Phase 2 (after Phase 1)
3. Phase 3 (after Phase 2)
4. Phase 4 (after Phases 1-3)
5. Phase 6 (after Phase 1)

---

## Success Metrics

### Agent Behavior Quality
- [ ] Decisions feel personality-driven and unique
- [ ] Agents learn and adapt over time
- [ ] Strategic planning evident in behavior
- [ ] Social dynamics influence decisions
- [ ] Economic strategy is sound

### System Performance
- [ ] No regression in simulation speed
- [ ] Memory usage remains reasonable
- [ ] Decision quality improves over time
- [ ] Agent diversity increases

### Code Quality
- [ ] All new functions have unit tests
- [ ] Code is well-documented
- [ ] No breaking changes to existing API
- [ ] Backward compatible with existing agents

---

## Testing Requirements

### Unit Tests
- [ ] All new decision functions have unit tests
- [ ] Personality calculations tested
- [ ] Learning system tested
- [ ] Pattern recognition tested
- [ ] Goal system tested

### Integration Tests
- [ ] Agents make better decisions over time
- [ ] Personality affects behavior correctly
- [ ] Learning improves decision quality
- [ ] Strategic planning evident

### Behavioral Tests
- [ ] Agents with different DNA behave differently
- [ ] Agents learn from successes and failures
- [ ] Agents plan for upcoming events
- [ ] Social dynamics affect decisions

### Manual Testing Checklist
- [ ] Run simulation for 100+ ticks
- [ ] Observe agent decision diversity
- [ ] Verify learning and adaptation
- [ ] Check strategic planning
- [ ] Validate social dynamics

---

## Rollback Strategies

### Phase 1 (Low Risk)
- **Strategy:** Feature flag for personality system
- **Validation:** Unit tests, behavioral observation
- **Rollback Time:** < 5 minutes

### Phase 2 (Medium Risk)
- **Strategy:** Feature flag for learning system
- **Validation:** Unit tests, decision quality metrics
- **Rollback Time:** < 10 minutes

### Phase 3 (Medium Risk)
- **Strategy:** Feature flag for strategic planning
- **Validation:** Unit tests, behavioral observation
- **Rollback Time:** < 10 minutes

### Phase 4 (High Risk)
- **Strategy:** Implement one algorithm at a time
- **Validation:** Unit tests, behavioral observation, performance testing
- **Rollback Time:** < 15 minutes per algorithm

### Phase 5-6 (Low Risk)
- **Strategy:** Feature flags for each enhancement
- **Validation:** Unit tests, behavioral observation
- **Rollback Time:** < 5 minutes

---

## Appendix: New Files

### New Files (5)
```
src/lib/personalityEngine.js
src/lib/experienceMemory.js
src/lib/patternRecognizer.js
src/lib/goalSystem.js
src/lib/performancePlanner.js
```

### Modified Files (1)
```
src/lib/autonomyScheduler.js (enhanced decision logic)
```

---

## Notes

- All improvements should be backward compatible
- Existing agent data structures should remain valid
- New features should be opt-in via feature flags
- Performance should not degrade significantly
- Consider adding decision logging for debugging
- Consider adding decision visualization for UI

