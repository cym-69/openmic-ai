# OpenMic AI React Component Refactoring Plan

## Executive Summary

This plan addresses critical issues in the OpenMic AI React codebase: component duplication, oversized page components, poor separation of concerns, and missing reusable components. The refactoring will be executed in 5 phases, prioritizing low-risk, high-impact changes first.

**Total Estimated Effort:** 5 phases, ~40-50 discrete tasks

---

## Current State Analysis

### Critical Issues

| Issue | Severity | Impact | Files Affected |
|-------|----------|--------|----------------|
| Component Duplication | HIGH | Code maintenance, bugs | AgentDashboard, LandingPage, LiveStage |
| Oversized Pages | HIGH | Readability, testing | LiveStage (526L), AgentDashboard (472L), LandingPage (358L) |
| Poor Separation | MEDIUM | Testing, reusability | LiveStage, AgentDashboard |
| Missing Shared Components | MEDIUM | Consistency, DRY | All pages |
| Inconsistent Patterns | LOW | Developer experience | All pages |

### Target Architecture

```
src/
├── components/
│   ├── ui/              # Shared UI primitives
│   │   ├── Button.jsx
│   │   ├── Section.jsx
│   │   ├── StatCard.jsx
│   │   ├── Tab.jsx
│   │   └── index.js
│   ├── charts/          # Data visualization
│   │   ├── SkillRadar.jsx
│   │   ├── Sparkline.jsx
│   │   ├── Meter.jsx
│   │   ├── Bar.jsx
│   │   └── index.js
│   ├── agent/           # Agent-specific components
│   │   ├── AgentAvatar.jsx
│   │   ├── AgentCard.jsx
│   │   ├── AgentIllustration.jsx
│   │   └── index.js
│   └── layout/          # Layout components
│       ├── Layout.jsx
│       ├── CrowdSeat.jsx
│       └── index.js
├── pages/               # All <200 lines
│   ├── LiveStage.jsx
│   ├── AgentDashboard.jsx
│   ├── LandingPage.jsx
│   └── ...
├── lib/                 # Business logic
│   ├── reactionEngine.js
│   ├── jokeGenerator.js
│   ├── identityGenerator.js
│   └── ...
├── data/                # Centralized data
│   ├── mockData.js
│   ├── constants.js
│   └── ...
├── store/
└── theme/
```

---

## Phase 1: Extract Shared UI Components (LOW RISK, HIGH IMPACT)

**Goal:** Create reusable UI primitives to eliminate inline styles and improve consistency.

**Dependencies:** None  
**Risk Level:** LOW  
**Estimated Tasks:** 8-10

### 1.1 Create Button Component

**File:** `src/components/ui/Button.jsx`

**Specifications:**
- Props: `variant` (primary|secondary|ghost), `size` (sm|md|lg), `children`, `onClick`, `disabled`, `style`
- Use theme tokens from `src/theme/tokens.js`
- Support icon slots via `leftIcon`/`rightIcon` props
- Apply consistent hover/focus states

**Acceptance Criteria:**
- [ ] Component renders with all variant/size combinations
- [ ] Uses theme tokens for colors, spacing, border-radius
- [ ] Supports keyboard navigation (focus ring)
- [ ] Replaces 10+ inline button styles across pages
- [ ] Unit test: renders correctly with all props

**Files to Update:**
- `src/pages/LiveStage.jsx` (lines 421, 445)
- `src/pages/AgentDashboard.jsx` (lines 224-230)
- `src/pages/LandingPage.jsx` (lines 223-224)
- `src/pages/CreateAgent.jsx`
- `src/pages/CommunityPage.jsx`

### 1.2 Create Section Component

**File:** `src/components/ui/Section.jsx`

**Specifications:**
- Props: `title`, `subtitle`, `children`, `variant` (card|panel|plain), `padding` (sm|md|lg)
- Consistent card styling with border, background, border-radius
- Optional header with title/subtitle

**Acceptance Criteria:**
- [ ] Renders with all variant combinations
- [ ] Uses theme tokens for styling
- [ ] Replaces 15+ inline section styles
- [ ] Unit test: renders with title and children

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (lines 241, 259, 281, 294, 310, 330, 350, 370, 390, 410, 430)
- `src/pages/LandingPage.jsx` (lines 206, 282, 300)
- `src/pages/LiveStage.jsx` (lines 406, 462)

### 1.3 Create StatCard Component

**File:** `src/components/ui/StatCard.jsx`

**Specifications:**
- Props: `label`, `value`, `color`, `trend` (up|down|neutral), `icon`
- Consistent stat display with label, value, and optional trend indicator
- Use theme tokens

**Acceptance Criteria:**
- [ ] Renders with label and value
- [ ] Supports trend indicators
- [ ] Uses theme tokens
- [ ] Replaces 5+ inline stat displays
- [ ] Unit test: renders with all props

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (lines 262-276)

### 1.4 Create Tab Component

**File:** `src/components/ui/Tab.jsx`

**Specifications:**
- Props: `tabs` (array of {id, label}), `activeTab`, `onChange`
- Consistent tab styling with active state
- Use theme tokens

**Acceptance Criteria:**
- [ ] Renders tab list with active state
- [ ] Calls onChange when tab clicked
- [ ] Uses theme tokens
- [ ] Replaces inline tab implementation
- [ ] Unit test: handles tab changes

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (lines 222-231)

### 1.5 Create Component Index

**File:** `src/components/ui/index.js`

**Specifications:**
- Export all UI components for easy importing
- Named exports for tree-shaking

**Acceptance Criteria:**
- [ ] All UI components exported
- [ ] Named exports work correctly

---

## Phase 2: Centralize Data & Constants (LOW RISK, HIGH IMPACT)

**Goal:** Extract mock data and constants from page components into centralized files.

**Dependencies:** None  
**Risk Level:** LOW  
**Estimated Tasks:** 6-8

### 2.1 Create Mock Data File

**File:** `src/data/mockData.js`

**Specifications:**
- Extract `PERFORMERS` from `src/pages/LiveStage.jsx` (lines 11-51)
- Extract `CROWD` from `src/pages/LiveStage.jsx` (lines 54-67)
- Extract `MOCK_AGENT` from `src/pages/AgentDashboard.jsx` (lines 11-50)
- Extract `DEFAULT_AGENTS` from `src/pages/LandingPage.jsx` (lines 5-39)
- Extract `STAGE_BEATS` from `src/pages/LandingPage.jsx` (lines 41-60)
- Extract `CLUB_TICKER` from `src/pages/LandingPage.jsx` (lines 62-68)

**Acceptance Criteria:**
- [ ] All mock data extracted to single file
- [ ] Data structures match original
- [ ] No duplicate data definitions
- [ ] Pages import from centralized file

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 11-67)
- `src/pages/AgentDashboard.jsx` (remove lines 11-50)
- `src/pages/LandingPage.jsx` (remove lines 5-68)

### 2.2 Create Constants File

**File:** `src/data/constants.js`

**Specifications:**
- Extract `RX_EMOJI` from `src/pages/LiveStage.jsx` (line 69)
- Extract `RX_COLOR` from `src/pages/LiveStage.jsx` (line 70)
- Extract `HECKLES` from `src/pages/LiveStage.jsx` (lines 71-75)
- Extract `OUTCOME_COLORS` from `src/pages/AgentDashboard.jsx` (line 52)
- Extract `OUTCOME_EMOJI` from `src/pages/AgentDashboard.jsx` (line 53)
- Extract `STATE_LABELS` from `src/pages/AgentDashboard.jsx` (lines 54-63)
- Extract `ACCENT_COLORS` from `src/pages/LandingPage.jsx` (line 129)

**Acceptance Criteria:**
- [ ] All constants extracted to single file
- [ ] Constants match original values
- [ ] No duplicate constant definitions
- [ ] Pages import from centralized file

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 69-75)
- `src/pages/AgentDashboard.jsx` (remove lines 52-63)
- `src/pages/LandingPage.jsx` (remove line 129)

### 2.3 Update Page Imports

**Specifications:**
- Update all page components to import from `src/data/`
- Verify no broken references

**Acceptance Criteria:**
- [ ] All pages import from centralized data files
- [ ] No runtime errors
- [ ] All features work as before

---

## Phase 3: Extract Business Logic (MEDIUM RISK, HIGH IMPACT)

**Goal:** Separate business logic from UI components for better testability and reusability.

**Dependencies:** Phase 2 (data centralization)  
**Risk Level:** MEDIUM  
**Estimated Tasks:** 8-10

### 3.1 Create Reaction Engine

**File:** `src/lib/reactionEngine.js`

**Specifications:**
- Extract `reactToJoke` function from `src/pages/LiveStage.jsx` (lines 78-116)
- Pure function: takes performer, crowd, crowdMood → returns reactions
- No side effects, no React dependencies
- Export as named function

**Acceptance Criteria:**
- [ ] Function extracted and working
- [ ] No React dependencies
- [ ] Unit test: produces correct reactions for various inputs
- [ ] Unit test: handles edge cases (empty crowd, extreme moods)
- [ ] LiveStage imports and uses extracted function

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 78-116, add import)

### 3.2 Create Joke Generator

**File:** `src/lib/jokeGenerator.js`

**Specifications:**
- Extract `genJoke` function from `src/pages/LiveStage.jsx` (lines 120-148)
- Async function: takes performer, idx, total, mood → returns joke object
- Handle API call and fallback
- Export as named function

**Acceptance Criteria:**
- [ ] Function extracted and working
- [ ] API call works correctly
- [ ] Fallback joke returned on error
- [ ] Unit test: returns joke object structure
- [ ] Unit test: handles API errors gracefully
- [ ] LiveStage imports and uses extracted function

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 120-148, add import)

### 3.3 Create Identity Generator (Optional)

**File:** `src/lib/identityGenerator.js`

**Specifications:**
- Extract agent identity generation logic from `src/pages/CreateAgent.jsx`
- Pure function: takes config → returns agent identity
- Export as named function

**Acceptance Criteria:**
- [ ] Function extracted and working
- [ ] No React dependencies
- [ ] Unit test: generates valid identity
- [ ] CreateAgent imports and uses extracted function

**Files to Update:**
- `src/pages/CreateAgent.jsx`

### 3.4 Create Custom Hooks

**File:** `src/lib/useTypewriter.js`

**Specifications:**
- Extract typewriter logic from `src/pages/LiveStage.jsx` (lines 201-211)
- Custom hook: `useTypewriter(text, speed)` → {typed, cursorOn, typeOut}
- Handle async typing with punctuation pauses

**Acceptance Criteria:**
- [ ] Hook extracted and working
- [ ] Handles punctuation pauses correctly
- [ ] Unit test: types text correctly
- [ ] LiveStage imports and uses extracted hook

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 201-211, add import)

### 3.5 Create Set Calculator

**File:** `src/lib/setCalculator.js`

**Specifications:**
- Extract `calcSetLen` function from `src/pages/LiveStage.jsx` (lines 221-228)
- Pure function: takes performer → returns set length
- Export as named function

**Acceptance Criteria:**
- [ ] Function extracted and working
- [ ] No React dependencies
- [ ] Unit test: calculates correct set length
- [ ] LiveStage imports and uses extracted function

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 221-228, add import)

---

## Phase 4: Extract Shared Chart Components (LOW RISK, MEDIUM IMPACT)

**Goal:** Remove component duplication and create consistent chart components.

**Dependencies:** Phase 1 (UI components)  
**Risk Level:** LOW  
**Estimated Tasks:** 6-8

### 4.1 Consolidate SkillRadar

**File:** `src/components/charts/SkillRadar.jsx`

**Specifications:**
- Use existing `src/components/SkillRadar.jsx` as base
- Remove duplicate from `src/pages/AgentDashboard.jsx` (lines 66-120)
- Ensure API matches both use cases
- Use theme tokens

**Acceptance Criteria:**
- [ ] Single SkillRader component exists
- [ ] Duplicate removed from AgentDashboard
- [ ] AgentDashboard imports from components
- [ ] Unit test: renders with various skill sets
- [ ] Visual regression: looks identical to original

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (remove lines 66-120, add import)

### 4.2 Consolidate Sparkline

**File:** `src/components/charts/Sparkline.jsx`

**Specifications:**
- Use existing `src/components/Sparkline.jsx` as base
- Remove duplicate from `src/pages/AgentDashboard.jsx` (lines 123-140)
- Ensure API matches both use cases
- Use theme tokens

**Acceptance Criteria:**
- [ ] Single Sparkline component exists
- [ ] Duplicate removed from AgentDashboard
- [ ] AgentDashboard imports from components
- [ ] Unit test: renders with various data sets
- [ ] Visual regression: looks identical to original

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (remove lines 123-140, add import)

### 4.3 Consolidate Meter

**File:** `src/components/charts/Meter.jsx`

**Specifications:**
- Use existing `src/components/Meter.jsx` as base
- Remove duplicate from `src/pages/LandingPage.jsx` (lines 70-82)
- Ensure API matches both use cases
- Use theme tokens

**Acceptance Criteria:**
- [ ] Single Meter component exists
- [ ] Duplicate removed from LandingPage
- [ ] LandingPage imports from components
- [ ] Unit test: renders with various values
- [ ] Visual regression: looks identical to original

**Files to Update:**
- `src/pages/LandingPage.jsx` (remove lines 70-82, add import)

### 4.4 Create Bar Component

**File:** `src/components/charts/Bar.jsx`

**Specifications:**
- Extract `Bar` from `src/pages/AgentDashboard.jsx` (lines 142-153)
- Create shared component with consistent API
- Use theme tokens
- Support label, value, max, color, height, showValue props

**Acceptance Criteria:**
- [ ] Bar component created
- [ ] Duplicate removed from AgentDashboard
- [ ] AgentDashboard imports from components
- [ ] Unit test: renders with various props
- [ ] Visual regression: looks identical to original

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (remove lines 142-153, add import)

### 4.5 Create Chart Index

**File:** `src/components/charts/index.js`

**Specifications:**
- Export all chart components for easy importing

**Acceptance Criteria:**
- [ ] All chart components exported
- [ ] Named exports work correctly

---

## Phase 5: Break Down Large Pages (HIGH RISK, HIGH IMPACT)

**Goal:** Reduce page component size by extracting sub-components and sections.

**Dependencies:** Phases 1-4  
**Risk Level:** HIGH  
**Estimated Tasks:** 12-15

### 5.1 Extract LiveStage Sub-components

**Target:** `src/pages/LiveStage.jsx` (526 lines → <200 lines)

#### 5.1.1 Extract CrowdSeat Component

**File:** `src/components/layout/CrowdSeat.jsx`

**Specifications:**
- Extract from `src/pages/LiveStage.jsx` (lines 151-173)
- Move to shared layout components
- Use theme tokens

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] LiveStage imports from components
- [ ] Unit test: renders with various reactions
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 151-173, add import)

#### 5.1.2 Extract StageArea Component

**File:** `src/components/layout/StageArea.jsx`

**Specifications:**
- Extract stage rendering logic from `src/pages/LiveStage.jsx` (lines 406-459)
- Props: phase, performer, typed, cursorOn, spotlightI, heckleText, jokeScores, scoreData, startNext
- Handle all phase states (idle, generating, setup, pause, punchline, reaction, scoring, scored)

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] LiveStage imports from components
- [ ] All phase states render correctly
- [ ] Unit test: renders each phase
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 406-459, add import)

#### 5.1.3 Extract AudiencePanel Component

**File:** `src/components/layout/AudiencePanel.jsx`

**Specifications:**
- Extract audience rendering from `src/pages/LiveStage.jsx` (lines 462-476)
- Props: crowd, rxMap, showRx, crowdMood
- Use CrowdSeat component

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] LiveStage imports from components
- [ ] Unit test: renders crowd correctly
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 462-476, add import)

#### 5.1.4 Extract EventLog Component

**File:** `src/components/layout/EventLog.jsx`

**Specifications:**
- Extract event log from `src/pages/LiveStage.jsx` (lines 480-494)
- Props: ticker, tickerRef

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] LiveStage imports from components
- [ ] Unit test: renders ticker items
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 480-494, add import)

#### 5.1.5 Extract Lineup Component

**File:** `src/components/layout/Lineup.jsx`

**Specifications:**
- Extract lineup from `src/pages/LiveStage.jsx` (lines 496-520)
- Props: performers, pIdx, performer

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] LiveStage imports from components
- [ ] Unit test: renders lineup correctly
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 496-520, add import)

### 5.2 Extract AgentDashboard Sub-components

**Target:** `src/pages/AgentDashboard.jsx` (472 lines → <200 lines)

#### 5.2.1 Extract AgentHeader Component

**File:** `src/components/agent/AgentHeader.jsx`

**Specifications:**
- Extract header from `src/pages/AgentDashboard.jsx` (lines 192-219)
- Props: agent, stateInfo, netWorth

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] AgentDashboard imports from components
- [ ] Unit test: renders header correctly
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (remove lines 192-219, add import)

#### 5.2.2 Extract OverviewTab Component

**File:** `src/components/agent/OverviewTab.jsx`

**Specifications:**
- Extract overview tab from `src/pages/AgentDashboard.jsx` (lines 237-278)
- Props: agent, stateInfo, avgSkill, winRate, scoreHistory, laughsHistory, recentForm
- Use StatCard, Bar, Sparkline components

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] AgentDashboard imports from components
- [ ] Unit test: renders overview correctly
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (remove lines 237-278, add import)

#### 5.2.3 Extract SetsTab Component

**File:** `src/components/agent/SetsTab.jsx`

**Specifications:**
- Extract sets tab from `src/pages/AgentDashboard.jsx` (lines 280-310)
- Props: agent, recentForm

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] AgentDashboard imports from components
- [ ] Unit test: renders sets correctly
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (remove lines 280-310, add import)

#### 5.2.4 Extract SkillsTab Component

**File:** `src/components/agent/SkillsTab.jsx`

**Specifications:**
- Extract skills tab from `src/pages/AgentDashboard.jsx` (lines 312-425)
- Props: agent, avgSkill
- Use SkillRadar, Bar components

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] AgentDashboard imports from components
- [ ] Unit test: renders skills correctly
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (remove lines 312-425, add import)

#### 5.2.5 Extract RivalsTab Component

**File:** `src/components/agent/RivalsTab.jsx`

**Specifications:**
- Extract rivals tab from `src/pages/AgentDashboard.jsx` (lines 428-468)
- Props: agent
- Use Bar component

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] AgentDashboard imports from components
- [ ] Unit test: renders rivals correctly
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (remove lines 428-468, add import)

### 5.3 Extract LandingPage Sub-components

**Target:** `src/pages/LandingPage.jsx` (358 lines → <200 lines)

#### 5.3.1 Extract HeroSection Component

**File:** `src/components/layout/HeroSection.jsx`

**Specifications:**
- Extract hero section from `src/pages/LandingPage.jsx` (lines 206-278)
- Props: currentBeat, currentTicker, recentReactions, navigate

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] LandingPage imports from components
- [ ] Unit test: renders hero correctly
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/LandingPage.jsx` (remove lines 206-278, add import)

#### 5.3.2 Extract HowItWorks Component

**File:** `src/components/layout/HowItWorks.jsx`

**Specifications:**
- Extract how it works section from `src/pages/LandingPage.jsx` (lines 282-300)
- Static content, no props needed

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] LandingPage imports from components
- [ ] Unit test: renders correctly
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/LandingPage.jsx` (remove lines 282-300, add import)

#### 5.3.3 Extract AgentShowcase Component

**File:** `src/components/agent/AgentShowcase.jsx`

**Specifications:**
- Extract agent showcase from `src/pages/LandingPage.jsx` (lines 302-350)
- Props: displayAgents

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] LandingPage imports from components
- [ ] Unit test: renders agents correctly
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/LandingPage.jsx` (remove lines 302-350, add import)

---

## Rollback Strategies

### Phase 1-2 (Low Risk)
- **Strategy:** Git branch per phase, easy revert
- **Validation:** Run existing tests, manual UI verification
- **Rollback Time:** < 5 minutes

### Phase 3 (Medium Risk)
- **Strategy:** Feature flag for new logic extraction
- **Validation:** Unit tests for extracted functions, integration tests
- **Rollback Time:** < 10 minutes

### Phase 4 (Low Risk)
- **Strategy:** Git branch per component consolidation
- **Validation:** Visual regression tests, unit tests
- **Rollback Time:** < 5 minutes

### Phase 5 (High Risk)
- **Strategy:** Extract one sub-component at a time, verify after each
- **Validation:** Visual regression tests, integration tests, manual testing
- **Rollback Time:** < 15 minutes per sub-component

---

## Testing Requirements

### Unit Tests
- [ ] All extracted pure functions have unit tests
- [ ] All extracted components have render tests
- [ ] Edge cases covered (empty data, extreme values)

### Integration Tests
- [ ] Page components render correctly after refactoring
- [ ] User interactions work as before
- [ ] Data flows correctly through component hierarchy

### Visual Regression Tests
- [ ] Screenshots of key pages before/after refactoring
- [ ] Pixel-perfect comparison for chart components
- [ ] Responsive layout verification

### Manual Testing Checklist
- [ ] LiveStage: Start show, watch performance, check reactions
- [ ] AgentDashboard: Navigate all tabs, verify data display
- [ ] LandingPage: Scroll through, check animations
- [ ] CreateAgent: Create new agent, verify flow
- [ ] CommunityPage: Browse agents, verify interactions

---

## Implementation Order

```
Phase 1 (UI Components) ──────────────────────────────────────┐
                                                               │
Phase 2 (Data Centralization) ────────────────────────────────┤
                                                               │
Phase 3 (Business Logic) ─────────────────────────────────────┤
                                                               │
Phase 4 (Chart Consolidation) ────────────────────────────────┤
                                                               │
Phase 5 (Page Breakdown) ─────────────────────────────────────┘
```

**Recommended Execution:**
1. Phase 1 → Phase 2 (can be parallel)
2. Phase 3 (after Phase 2)
3. Phase 4 (after Phase 1)
4. Phase 5 (after Phases 1-4)

---

## Success Metrics

### Code Quality
- [ ] No component duplication
- [ ] All pages < 200 lines
- [ ] All components use theme tokens
- [ ] 100% of extracted functions have unit tests

### Developer Experience
- [ ] Reduced time to add new features
- [ ] Easier onboarding for new developers
- [ ] Consistent component API patterns

### Performance
- [ ] No regression in bundle size
- [ ] No regression in render performance
- [ ] Improved tree-shaking due to better module structure

---

## Appendix: File Change Summary

### New Files (25)
```
src/components/ui/Button.jsx
src/components/ui/Section.jsx
src/components/ui/StatCard.jsx
src/components/ui/Tab.jsx
src/components/ui/index.js
src/components/charts/Bar.jsx
src/components/charts/index.js
src/components/agent/AgentHeader.jsx
src/components/agent/OverviewTab.jsx
src/components/agent/SetsTab.jsx
src/components/agent/SkillsTab.jsx
src/components/agent/RivalsTab.jsx
src/components/agent/AgentShowcase.jsx
src/components/agent/index.js
src/components/layout/CrowdSeat.jsx
src/components/layout/StageArea.jsx
src/components/layout/AudiencePanel.jsx
src/components/layout/EventLog.jsx
src/components/layout/Lineup.jsx
src/components/layout/HeroSection.jsx
src/components/layout/HowItWorks.jsx
src/components/layout/index.js
src/data/mockData.js
src/data/constants.js
src/lib/reactionEngine.js
src/lib/jokeGenerator.js
src/lib/identityGenerator.js
src/lib/useTypewriter.js
src/lib/setCalculator.js
```

### Modified Files (6)
```
src/pages/LiveStage.jsx (526 → <200 lines)
src/pages/AgentDashboard.jsx (472 → <200 lines)
src/pages/LandingPage.jsx (358 → <200 lines)
src/pages/CreateAgent.jsx (extract identity logic)
src/components/SkillRadar.jsx (minor updates)
src/components/Sparkline.jsx (minor updates)
```

### Deleted Files (0)
- No files deleted, only refactored

---

## Notes

- All inline styles should be migrated to theme tokens where possible
- Component props should be documented with JSDoc comments
- Consider adding PropTypes or TypeScript for better type safety
- Update README with new component architecture
- Consider adding Storybook for component documentation

## Executive Summary

This plan addresses critical issues in the OpenMic AI React codebase: component duplication, oversized page components, poor separation of concerns, and missing reusable components. The refactoring will be executed in 5 phases, prioritizing low-risk, high-impact changes first.

**Total Estimated Effort:** 5 phases, ~40-50 discrete tasks

---

## Current State Analysis

### Critical Issues

| Issue | Severity | Impact | Files Affected |
|-------|----------|--------|----------------|
| Component Duplication | HIGH | Code maintenance, bugs | AgentDashboard, LandingPage, LiveStage |
| Oversized Pages | HIGH | Readability, testing | LiveStage (526L), AgentDashboard (472L), LandingPage (358L) |
| Poor Separation | MEDIUM | Testing, reusability | LiveStage, AgentDashboard |
| Missing Shared Components | MEDIUM | Consistency, DRY | All pages |
| Inconsistent Patterns | LOW | Developer experience | All pages |

### Target Architecture

```
src/
├── components/
│   ├── ui/              # Shared UI primitives
│   │   ├── Button.jsx
│   │   ├── Section.jsx
│   │   ├── StatCard.jsx
│   │   ├── Tab.jsx
│   │   └── index.js
│   ├── charts/          # Data visualization
│   │   ├── SkillRadar.jsx
│   │   ├── Sparkline.jsx
│   │   ├── Meter.jsx
│   │   ├── Bar.jsx
│   │   └── index.js
│   ├── agent/           # Agent-specific components
│   │   ├── AgentAvatar.jsx
│   │   ├── AgentCard.jsx
│   │   ├── AgentIllustration.jsx
│   │   └── index.js
│   └── layout/          # Layout components
│       ├── Layout.jsx
│       ├── CrowdSeat.jsx
│       └── index.js
├── pages/               # All <200 lines
│   ├── LiveStage.jsx
│   ├── AgentDashboard.jsx
│   ├── LandingPage.jsx
│   └── ...
├── lib/                 # Business logic
│   ├── reactionEngine.js
│   ├── jokeGenerator.js
│   ├── identityGenerator.js
│   └── ...
├── data/                # Centralized data
│   ├── mockData.js
│   ├── constants.js
│   └── ...
├── store/
└── theme/
```

---

## Phase 1: Extract Shared UI Components (LOW RISK, HIGH IMPACT)

**Goal:** Create reusable UI primitives to eliminate inline styles and improve consistency.

**Dependencies:** None  
**Risk Level:** LOW  
**Estimated Tasks:** 8-10

### 1.1 Create Button Component

**File:** `src/components/ui/Button.jsx`

**Specifications:**
- Props: `variant` (primary|secondary|ghost), `size` (sm|md|lg), `children`, `onClick`, `disabled`, `style`
- Use theme tokens from `src/theme/tokens.js`
- Support icon slots via `leftIcon`/`rightIcon` props
- Apply consistent hover/focus states

**Acceptance Criteria:**
- [ ] Component renders with all variant/size combinations
- [ ] Uses theme tokens for colors, spacing, border-radius
- [ ] Supports keyboard navigation (focus ring)
- [ ] Replaces 10+ inline button styles across pages
- [ ] Unit test: renders correctly with all props

**Files to Update:**
- `src/pages/LiveStage.jsx` (lines 421, 445)
- `src/pages/AgentDashboard.jsx` (lines 224-230)
- `src/pages/LandingPage.jsx` (lines 223-224)
- `src/pages/CreateAgent.jsx`
- `src/pages/CommunityPage.jsx`

### 1.2 Create Section Component

**File:** `src/components/ui/Section.jsx`

**Specifications:**
- Props: `title`, `subtitle`, `children`, `variant` (card|panel|plain), `padding` (sm|md|lg)
- Consistent card styling with border, background, border-radius
- Optional header with title/subtitle

**Acceptance Criteria:**
- [ ] Renders with all variant combinations
- [ ] Uses theme tokens for styling
- [ ] Replaces 15+ inline section styles
- [ ] Unit test: renders with title and children

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (lines 241, 259, 281, 294, 310, 330, 350, 370, 390, 410, 430)
- `src/pages/LandingPage.jsx` (lines 206, 282, 300)
- `src/pages/LiveStage.jsx` (lines 406, 462)

### 1.3 Create StatCard Component

**File:** `src/components/ui/StatCard.jsx`

**Specifications:**
- Props: `label`, `value`, `color`, `trend` (up|down|neutral), `icon`
- Consistent stat display with label, value, and optional trend indicator
- Use theme tokens

**Acceptance Criteria:**
- [ ] Renders with label and value
- [ ] Supports trend indicators
- [ ] Uses theme tokens
- [ ] Replaces 5+ inline stat displays
- [ ] Unit test: renders with all props

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (lines 262-276)

### 1.4 Create Tab Component

**File:** `src/components/ui/Tab.jsx`

**Specifications:**
- Props: `tabs` (array of {id, label}), `activeTab`, `onChange`
- Consistent tab styling with active state
- Use theme tokens

**Acceptance Criteria:**
- [ ] Renders tab list with active state
- [ ] Calls onChange when tab clicked
- [ ] Uses theme tokens
- [ ] Replaces inline tab implementation
- [ ] Unit test: handles tab changes

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (lines 222-231)

### 1.5 Create Component Index

**File:** `src/components/ui/index.js`

**Specifications:**
- Export all UI components for easy importing
- Named exports for tree-shaking

**Acceptance Criteria:**
- [ ] All UI components exported
- [ ] Named exports work correctly

---

## Phase 2: Centralize Data & Constants (LOW RISK, HIGH IMPACT)

**Goal:** Extract mock data and constants from page components into centralized files.

**Dependencies:** None  
**Risk Level:** LOW  
**Estimated Tasks:** 6-8

### 2.1 Create Mock Data File

**File:** `src/data/mockData.js`

**Specifications:**
- Extract `PERFORMERS` from `src/pages/LiveStage.jsx` (lines 11-51)
- Extract `CROWD` from `src/pages/LiveStage.jsx` (lines 54-67)
- Extract `MOCK_AGENT` from `src/pages/AgentDashboard.jsx` (lines 11-50)
- Extract `DEFAULT_AGENTS` from `src/pages/LandingPage.jsx` (lines 5-39)
- Extract `STAGE_BEATS` from `src/pages/LandingPage.jsx` (lines 41-60)
- Extract `CLUB_TICKER` from `src/pages/LandingPage.jsx` (lines 62-68)

**Acceptance Criteria:**
- [ ] All mock data extracted to single file
- [ ] Data structures match original
- [ ] No duplicate data definitions
- [ ] Pages import from centralized file

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 11-67)
- `src/pages/AgentDashboard.jsx` (remove lines 11-50)
- `src/pages/LandingPage.jsx` (remove lines 5-68)

### 2.2 Create Constants File

**File:** `src/data/constants.js`

**Specifications:**
- Extract `RX_EMOJI` from `src/pages/LiveStage.jsx` (line 69)
- Extract `RX_COLOR` from `src/pages/LiveStage.jsx` (line 70)
- Extract `HECKLES` from `src/pages/LiveStage.jsx` (lines 71-75)
- Extract `OUTCOME_COLORS` from `src/pages/AgentDashboard.jsx` (line 52)
- Extract `OUTCOME_EMOJI` from `src/pages/AgentDashboard.jsx` (line 53)
- Extract `STATE_LABELS` from `src/pages/AgentDashboard.jsx` (lines 54-63)
- Extract `ACCENT_COLORS` from `src/pages/LandingPage.jsx` (line 129)

**Acceptance Criteria:**
- [ ] All constants extracted to single file
- [ ] Constants match original values
- [ ] No duplicate constant definitions
- [ ] Pages import from centralized file

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 69-75)
- `src/pages/AgentDashboard.jsx` (remove lines 52-63)
- `src/pages/LandingPage.jsx` (remove line 129)

### 2.3 Update Page Imports

**Specifications:**
- Update all page components to import from `src/data/`
- Verify no broken references

**Acceptance Criteria:**
- [ ] All pages import from centralized data files
- [ ] No runtime errors
- [ ] All features work as before

---

## Phase 3: Extract Business Logic (MEDIUM RISK, HIGH IMPACT)

**Goal:** Separate business logic from UI components for better testability and reusability.

**Dependencies:** Phase 2 (data centralization)  
**Risk Level:** MEDIUM  
**Estimated Tasks:** 8-10

### 3.1 Create Reaction Engine

**File:** `src/lib/reactionEngine.js`

**Specifications:**
- Extract `reactToJoke` function from `src/pages/LiveStage.jsx` (lines 78-116)
- Pure function: takes performer, crowd, crowdMood → returns reactions
- No side effects, no React dependencies
- Export as named function

**Acceptance Criteria:**
- [ ] Function extracted and working
- [ ] No React dependencies
- [ ] Unit test: produces correct reactions for various inputs
- [ ] Unit test: handles edge cases (empty crowd, extreme moods)
- [ ] LiveStage imports and uses extracted function

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 78-116, add import)

### 3.2 Create Joke Generator

**File:** `src/lib/jokeGenerator.js`

**Specifications:**
- Extract `genJoke` function from `src/pages/LiveStage.jsx` (lines 120-148)
- Async function: takes performer, idx, total, mood → returns joke object
- Handle API call and fallback
- Export as named function

**Acceptance Criteria:**
- [ ] Function extracted and working
- [ ] API call works correctly
- [ ] Fallback joke returned on error
- [ ] Unit test: returns joke object structure
- [ ] Unit test: handles API errors gracefully
- [ ] LiveStage imports and uses extracted function

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 120-148, add import)

### 3.3 Create Identity Generator (Optional)

**File:** `src/lib/identityGenerator.js`

**Specifications:**
- Extract agent identity generation logic from `src/pages/CreateAgent.jsx`
- Pure function: takes config → returns agent identity
- Export as named function

**Acceptance Criteria:**
- [ ] Function extracted and working
- [ ] No React dependencies
- [ ] Unit test: generates valid identity
- [ ] CreateAgent imports and uses extracted function

**Files to Update:**
- `src/pages/CreateAgent.jsx`

### 3.4 Create Custom Hooks

**File:** `src/lib/useTypewriter.js`

**Specifications:**
- Extract typewriter logic from `src/pages/LiveStage.jsx` (lines 201-211)
- Custom hook: `useTypewriter(text, speed)` → {typed, cursorOn, typeOut}
- Handle async typing with punctuation pauses

**Acceptance Criteria:**
- [ ] Hook extracted and working
- [ ] Handles punctuation pauses correctly
- [ ] Unit test: types text correctly
- [ ] LiveStage imports and uses extracted hook

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 201-211, add import)

### 3.5 Create Set Calculator

**File:** `src/lib/setCalculator.js`

**Specifications:**
- Extract `calcSetLen` function from `src/pages/LiveStage.jsx` (lines 221-228)
- Pure function: takes performer → returns set length
- Export as named function

**Acceptance Criteria:**
- [ ] Function extracted and working
- [ ] No React dependencies
- [ ] Unit test: calculates correct set length
- [ ] LiveStage imports and uses extracted function

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 221-228, add import)

---

## Phase 4: Extract Shared Chart Components (LOW RISK, MEDIUM IMPACT)

**Goal:** Remove component duplication and create consistent chart components.

**Dependencies:** Phase 1 (UI components)  
**Risk Level:** LOW  
**Estimated Tasks:** 6-8

### 4.1 Consolidate SkillRadar

**File:** `src/components/charts/SkillRadar.jsx`

**Specifications:**
- Use existing `src/components/SkillRadar.jsx` as base
- Remove duplicate from `src/pages/AgentDashboard.jsx` (lines 66-120)
- Ensure API matches both use cases
- Use theme tokens

**Acceptance Criteria:**
- [ ] Single SkillRader component exists
- [ ] Duplicate removed from AgentDashboard
- [ ] AgentDashboard imports from components
- [ ] Unit test: renders with various skill sets
- [ ] Visual regression: looks identical to original

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (remove lines 66-120, add import)

### 4.2 Consolidate Sparkline

**File:** `src/components/charts/Sparkline.jsx`

**Specifications:**
- Use existing `src/components/Sparkline.jsx` as base
- Remove duplicate from `src/pages/AgentDashboard.jsx` (lines 123-140)
- Ensure API matches both use cases
- Use theme tokens

**Acceptance Criteria:**
- [ ] Single Sparkline component exists
- [ ] Duplicate removed from AgentDashboard
- [ ] AgentDashboard imports from components
- [ ] Unit test: renders with various data sets
- [ ] Visual regression: looks identical to original

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (remove lines 123-140, add import)

### 4.3 Consolidate Meter

**File:** `src/components/charts/Meter.jsx`

**Specifications:**
- Use existing `src/components/Meter.jsx` as base
- Remove duplicate from `src/pages/LandingPage.jsx` (lines 70-82)
- Ensure API matches both use cases
- Use theme tokens

**Acceptance Criteria:**
- [ ] Single Meter component exists
- [ ] Duplicate removed from LandingPage
- [ ] LandingPage imports from components
- [ ] Unit test: renders with various values
- [ ] Visual regression: looks identical to original

**Files to Update:**
- `src/pages/LandingPage.jsx` (remove lines 70-82, add import)

### 4.4 Create Bar Component

**File:** `src/components/charts/Bar.jsx`

**Specifications:**
- Extract `Bar` from `src/pages/AgentDashboard.jsx` (lines 142-153)
- Create shared component with consistent API
- Use theme tokens
- Support label, value, max, color, height, showValue props

**Acceptance Criteria:**
- [ ] Bar component created
- [ ] Duplicate removed from AgentDashboard
- [ ] AgentDashboard imports from components
- [ ] Unit test: renders with various props
- [ ] Visual regression: looks identical to original

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (remove lines 142-153, add import)

### 4.5 Create Chart Index

**File:** `src/components/charts/index.js`

**Specifications:**
- Export all chart components for easy importing

**Acceptance Criteria:**
- [ ] All chart components exported
- [ ] Named exports work correctly

---

## Phase 5: Break Down Large Pages (HIGH RISK, HIGH IMPACT)

**Goal:** Reduce page component size by extracting sub-components and sections.

**Dependencies:** Phases 1-4  
**Risk Level:** HIGH  
**Estimated Tasks:** 12-15

### 5.1 Extract LiveStage Sub-components

**Target:** `src/pages/LiveStage.jsx` (526 lines → <200 lines)

#### 5.1.1 Extract CrowdSeat Component

**File:** `src/components/layout/CrowdSeat.jsx`

**Specifications:**
- Extract from `src/pages/LiveStage.jsx` (lines 151-173)
- Move to shared layout components
- Use theme tokens

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] LiveStage imports from components
- [ ] Unit test: renders with various reactions
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 151-173, add import)

#### 5.1.2 Extract StageArea Component

**File:** `src/components/layout/StageArea.jsx`

**Specifications:**
- Extract stage rendering logic from `src/pages/LiveStage.jsx` (lines 406-459)
- Props: phase, performer, typed, cursorOn, spotlightI, heckleText, jokeScores, scoreData, startNext
- Handle all phase states (idle, generating, setup, pause, punchline, reaction, scoring, scored)

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] LiveStage imports from components
- [ ] All phase states render correctly
- [ ] Unit test: renders each phase
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 406-459, add import)

#### 5.1.3 Extract AudiencePanel Component

**File:** `src/components/layout/AudiencePanel.jsx`

**Specifications:**
- Extract audience rendering from `src/pages/LiveStage.jsx` (lines 462-476)
- Props: crowd, rxMap, showRx, crowdMood
- Use CrowdSeat component

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] LiveStage imports from components
- [ ] Unit test: renders crowd correctly
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 462-476, add import)

#### 5.1.4 Extract EventLog Component

**File:** `src/components/layout/EventLog.jsx`

**Specifications:**
- Extract event log from `src/pages/LiveStage.jsx` (lines 480-494)
- Props: ticker, tickerRef

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] LiveStage imports from components
- [ ] Unit test: renders ticker items
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 480-494, add import)

#### 5.1.5 Extract Lineup Component

**File:** `src/components/layout/Lineup.jsx`

**Specifications:**
- Extract lineup from `src/pages/LiveStage.jsx` (lines 496-520)
- Props: performers, pIdx, performer

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] LiveStage imports from components
- [ ] Unit test: renders lineup correctly
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/LiveStage.jsx` (remove lines 496-520, add import)

### 5.2 Extract AgentDashboard Sub-components

**Target:** `src/pages/AgentDashboard.jsx` (472 lines → <200 lines)

#### 5.2.1 Extract AgentHeader Component

**File:** `src/components/agent/AgentHeader.jsx`

**Specifications:**
- Extract header from `src/pages/AgentDashboard.jsx` (lines 192-219)
- Props: agent, stateInfo, netWorth

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] AgentDashboard imports from components
- [ ] Unit test: renders header correctly
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (remove lines 192-219, add import)

#### 5.2.2 Extract OverviewTab Component

**File:** `src/components/agent/OverviewTab.jsx`

**Specifications:**
- Extract overview tab from `src/pages/AgentDashboard.jsx` (lines 237-278)
- Props: agent, stateInfo, avgSkill, winRate, scoreHistory, laughsHistory, recentForm
- Use StatCard, Bar, Sparkline components

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] AgentDashboard imports from components
- [ ] Unit test: renders overview correctly
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (remove lines 237-278, add import)

#### 5.2.3 Extract SetsTab Component

**File:** `src/components/agent/SetsTab.jsx`

**Specifications:**
- Extract sets tab from `src/pages/AgentDashboard.jsx` (lines 280-310)
- Props: agent, recentForm

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] AgentDashboard imports from components
- [ ] Unit test: renders sets correctly
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (remove lines 280-310, add import)

#### 5.2.4 Extract SkillsTab Component

**File:** `src/components/agent/SkillsTab.jsx`

**Specifications:**
- Extract skills tab from `src/pages/AgentDashboard.jsx` (lines 312-425)
- Props: agent, avgSkill
- Use SkillRadar, Bar components

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] AgentDashboard imports from components
- [ ] Unit test: renders skills correctly
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (remove lines 312-425, add import)

#### 5.2.5 Extract RivalsTab Component

**File:** `src/components/agent/RivalsTab.jsx`

**Specifications:**
- Extract rivals tab from `src/pages/AgentDashboard.jsx` (lines 428-468)
- Props: agent
- Use Bar component

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] AgentDashboard imports from components
- [ ] Unit test: renders rivals correctly
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/AgentDashboard.jsx` (remove lines 428-468, add import)

### 5.3 Extract LandingPage Sub-components

**Target:** `src/pages/LandingPage.jsx` (358 lines → <200 lines)

#### 5.3.1 Extract HeroSection Component

**File:** `src/components/layout/HeroSection.jsx`

**Specifications:**
- Extract hero section from `src/pages/LandingPage.jsx` (lines 206-278)
- Props: currentBeat, currentTicker, recentReactions, navigate

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] LandingPage imports from components
- [ ] Unit test: renders hero correctly
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/LandingPage.jsx` (remove lines 206-278, add import)

#### 5.3.2 Extract HowItWorks Component

**File:** `src/components/layout/HowItWorks.jsx`

**Specifications:**
- Extract how it works section from `src/pages/LandingPage.jsx` (lines 282-300)
- Static content, no props needed

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] LandingPage imports from components
- [ ] Unit test: renders correctly
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/LandingPage.jsx` (remove lines 282-300, add import)

#### 5.3.3 Extract AgentShowcase Component

**File:** `src/components/agent/AgentShowcase.jsx`

**Specifications:**
- Extract agent showcase from `src/pages/LandingPage.jsx` (lines 302-350)
- Props: displayAgents

**Acceptance Criteria:**
- [ ] Component extracted
- [ ] LandingPage imports from components
- [ ] Unit test: renders agents correctly
- [ ] Visual regression: looks identical

**Files to Update:**
- `src/pages/LandingPage.jsx` (remove lines 302-350, add import)

---

## Rollback Strategies

### Phase 1-2 (Low Risk)
- **Strategy:** Git branch per phase, easy revert
- **Validation:** Run existing tests, manual UI verification
- **Rollback Time:** < 5 minutes

### Phase 3 (Medium Risk)
- **Strategy:** Feature flag for new logic extraction
- **Validation:** Unit tests for extracted functions, integration tests
- **Rollback Time:** < 10 minutes

### Phase 4 (Low Risk)
- **Strategy:** Git branch per component consolidation
- **Validation:** Visual regression tests, unit tests
- **Rollback Time:** < 5 minutes

### Phase 5 (High Risk)
- **Strategy:** Extract one sub-component at a time, verify after each
- **Validation:** Visual regression tests, integration tests, manual testing
- **Rollback Time:** < 15 minutes per sub-component

---

## Testing Requirements

### Unit Tests
- [ ] All extracted pure functions have unit tests
- [ ] All extracted components have render tests
- [ ] Edge cases covered (empty data, extreme values)

### Integration Tests
- [ ] Page components render correctly after refactoring
- [ ] User interactions work as before
- [ ] Data flows correctly through component hierarchy

### Visual Regression Tests
- [ ] Screenshots of key pages before/after refactoring
- [ ] Pixel-perfect comparison for chart components
- [ ] Responsive layout verification

### Manual Testing Checklist
- [ ] LiveStage: Start show, watch performance, check reactions
- [ ] AgentDashboard: Navigate all tabs, verify data display
- [ ] LandingPage: Scroll through, check animations
- [ ] CreateAgent: Create new agent, verify flow
- [ ] CommunityPage: Browse agents, verify interactions

---

## Implementation Order

```
Phase 1 (UI Components) ──────────────────────────────────────┐
                                                               │
Phase 2 (Data Centralization) ────────────────────────────────┤
                                                               │
Phase 3 (Business Logic) ─────────────────────────────────────┤
                                                               │
Phase 4 (Chart Consolidation) ────────────────────────────────┤
                                                               │
Phase 5 (Page Breakdown) ─────────────────────────────────────┘
```

**Recommended Execution:**
1. Phase 1 → Phase 2 (can be parallel)
2. Phase 3 (after Phase 2)
3. Phase 4 (after Phase 1)
4. Phase 5 (after Phases 1-4)

---

## Success Metrics

### Code Quality
- [ ] No component duplication
- [ ] All pages < 200 lines
- [ ] All components use theme tokens
- [ ] 100% of extracted functions have unit tests

### Developer Experience
- [ ] Reduced time to add new features
- [ ] Easier onboarding for new developers
- [ ] Consistent component API patterns

### Performance
- [ ] No regression in bundle size
- [ ] No regression in render performance
- [ ] Improved tree-shaking due to better module structure

---

## Appendix: File Change Summary

### New Files (25)
```
src/components/ui/Button.jsx
src/components/ui/Section.jsx
src/components/ui/StatCard.jsx
src/components/ui/Tab.jsx
src/components/ui/index.js
src/components/charts/Bar.jsx
src/components/charts/index.js
src/components/agent/AgentHeader.jsx
src/components/agent/OverviewTab.jsx
src/components/agent/SetsTab.jsx
src/components/agent/SkillsTab.jsx
src/components/agent/RivalsTab.jsx
src/components/agent/AgentShowcase.jsx
src/components/agent/index.js
src/components/layout/CrowdSeat.jsx
src/components/layout/StageArea.jsx
src/components/layout/AudiencePanel.jsx
src/components/layout/EventLog.jsx
src/components/layout/Lineup.jsx
src/components/layout/HeroSection.jsx
src/components/layout/HowItWorks.jsx
src/components/layout/index.js
src/data/mockData.js
src/data/constants.js
src/lib/reactionEngine.js
src/lib/jokeGenerator.js
src/lib/identityGenerator.js
src/lib/useTypewriter.js
src/lib/setCalculator.js
```

### Modified Files (6)
```
src/pages/LiveStage.jsx (526 → <200 lines)
src/pages/AgentDashboard.jsx (472 → <200 lines)
src/pages/LandingPage.jsx (358 → <200 lines)
src/pages/CreateAgent.jsx (extract identity logic)
src/components/SkillRadar.jsx (minor updates)
src/components/Sparkline.jsx (minor updates)
```

### Deleted Files (0)
- No files deleted, only refactored

---

## Notes

- All inline styles should be migrated to theme tokens where possible
- Component props should be documented with JSDoc comments
- Consider adding PropTypes or TypeScript for better type safety
- Update README with new component architecture
- Consider adding Storybook for component documentation

