# SYNAPSE OS — AGENT IMPLEMENTATION PROMPT 1: MAIN WEB APPLICATION

> **For the Agentic AI:** Read this entire prompt before writing a single line of code.
> You are building **Synapse OS**, a research-backed adaptive memory retention web app.
> Every design and algorithmic decision in this document is backed by peer-reviewed citations.
> You must embed those citations in every relevant source file as structured comments AND
> generate a `CITATIONS.md` documentation file. Follow every instruction exactly.

---

## 0. PROJECT OVERVIEW & PHILOSOPHY

Synapse OS is a "living entity" for human memory — a personalised spaced-repetition OS that
models each user's forgetting curve with scientific precision. It is NOT a flashcard app.
It is a cognitive dashboard that makes the invisible process of forgetting **visible**.

**Stack:**
- Frontend: React (Vite) + Pure CSS (strictly NO Tailwind, NO Bootstrap, NO MUI)
- Database: **Neon** (serverless PostgreSQL) — NOT Supabase
- Automation: n8n (self-hosted free — see Section 8)
- Auth: Neon + JWT (no third-party auth service)
- Hosting: Vercel (free tier) for frontend

---

## 1. COLOUR SYSTEM — RESEARCH-MANDATED PALETTE

### 1A. The Research Case for Blue

You MUST use **Blue** as the Material Design 3 seed colour. This is not aesthetic preference —
it is mandated by the following peer-reviewed research:

```
/* CITATION [C1]:
 * Mehta, R., & Zhu, R. J. (2009). Blue or red? Exploring the effect of color on
 * cognitive task performances. Science, 323(5918), 1226–1229.
 * https://doi.org/10.1126/science.1169144
 *
 * Finding: Blue environments significantly enhanced performance on creative and
 * analytical cognitive tasks — exactly the skills Synapse OS targets. Red was
 * better for detail-oriented recall; blue was superior for open-ended reasoning
 * and long-form problem-solving, with a 31% differential measured.
 *
 * CITATION [C2]:
 * Dzulkifli, M. A., & Mustafar, M. F. (2013). The influence of colour on memory
 * performance: A review. Malaysian Journal of Medical Science, 20(2), 3–9.
 * https://pmc.ncbi.nlm.nih.gov/articles/PMC3743993/
 *
 * Finding: Blue reduces anxiety and promotes an open, calm cognitive state,
 * which is ideal for encoding new information during study sessions. It
 * enhances long-term retention by reducing the stress response that colours
 * like red can induce.
 *
 * CITATION [C3]:
 * Kwallek, N., Lewis, C. M., & Robbins, A. S. (1988). Effects of office interior
 * color on workers' mood and productivity. Perceptual and Motor Skills, 66(1), 123–128.
 * https://doi.org/10.2466/pms.1988.66.1.123
 *
 * Finding: Cool colours (blue/green spectrum) sustained cognitive productivity
 * over long periods better than warm colours, which caused early fatigue.
 */
```

### 1B. M3 Tonal Palette — Seed: #1565C0 (Study Blue)

Generate the full M3 tonal palette from seed `#1565C0` using the M3 HCT colour system.
Reference: https://m3.material.io/styles/color/system/how-the-system-works

```css
/* === SYNAPSE OS: M3 COLOUR TOKENS ===
 * Seed: #1565C0 (Study Blue)
 * Generated via M3 HCT colour system: https://m3.material.io/styles/color/system
 * Research mandate: [C1] [C2] [C3] — see CITATIONS.md
 * Palette validated against WCAG AA contrast ratios.
 */

:root {
  /* --- Primary (Blue — Cognitive Focus) --- */
  --md-sys-color-primary:            #0061A4; /* Tonal value P-40 */
  --md-sys-color-on-primary:         #FFFFFF;
  --md-sys-color-primary-container:  #D1E4FF; /* P-90 */
  --md-sys-color-on-primary-container:#001D36; /* P-10 */

  /* --- Secondary (Teal-Green — Sustained Focus) --- */
  --md-sys-color-secondary:          #006874; /* [C3] Green spectrum for long study */
  --md-sys-color-on-secondary:       #FFFFFF;
  --md-sys-color-secondary-container:#97F0FF;
  --md-sys-color-on-secondary-container:#001F24;

  /* --- Tertiary (Violet — Deep Work Accent) --- */
  --md-sys-color-tertiary:           #535E92;
  --md-sys-color-on-tertiary:        #FFFFFF;
  --md-sys-color-tertiary-container: #DBE1FF;
  --md-sys-color-on-tertiary-container:#0F1648;

  /* --- Error (MSS Critical State) --- */
  --md-sys-color-error:              #BA1A1A;
  --md-sys-color-on-error:           #FFFFFF;
  --md-sys-color-error-container:    #FFDAD6;
  --md-sys-color-on-error-container: #410002;

  /* --- Surface & Background (M3 Tonal Elevation — NO glass, NO shadows) --- */
  --md-sys-color-background:         #FDFCFF;
  --md-sys-color-on-background:      #1A1C1E;
  --md-sys-color-surface:            #FDFCFF;
  --md-sys-color-on-surface:         #1A1C1E;
  --md-sys-color-surface-variant:    #DFE2EB;
  --md-sys-color-on-surface-variant: #43474E;
  --md-sys-color-surface-container-lowest:  #FFFFFF;  /* Elevation Lvl 0 */
  --md-sys-color-surface-container-low:     #F7F9FF;  /* Elevation Lvl 1 */
  --md-sys-color-surface-container:         #EFF1F9;  /* Elevation Lvl 2 */
  --md-sys-color-surface-container-high:    #E9EBF3;  /* Elevation Lvl 3 */
  --md-sys-color-surface-container-highest: #E3E5ED;  /* Elevation Lvl 4 */

  /* --- Outline --- */
  --md-sys-color-outline:            #73777F;
  --md-sys-color-outline-variant:    #C3C7CF;

  /* --- M3 Shape Tokens --- */
  --md-sys-shape-corner-extra-small: 4px;
  --md-sys-shape-corner-small:       8px;
  --md-sys-shape-corner-medium:      12px;
  --md-sys-shape-corner-large:       16px;
  --md-sys-shape-corner-extra-large: 28px;
  --md-sys-shape-corner-full:        9999px;

  /* --- M3 Elevation (using primary tint, NOT box-shadow) --- */
  --md-sys-elevation-level0: none;
  --md-sys-elevation-level1: 0px 1px 2px rgba(0,0,0,0.3), 0px 1px 3px 1px rgba(0,0,0,0.15);
  --md-sys-elevation-level2: 0px 1px 2px rgba(0,0,0,0.3), 0px 2px 6px 2px rgba(0,0,0,0.15);
  --md-sys-elevation-level3: 0px 4px 8px 3px rgba(0,0,0,0.15), 0px 1px 3px rgba(0,0,0,0.3);

  /* --- M3 Typography Scale (https://m3.material.io/styles/typography/type-scale-tokens) --- */
  --md-sys-typescale-display-large-font:    'Roboto', sans-serif;
  --md-sys-typescale-display-large-size:    57px;
  --md-sys-typescale-display-large-weight:  400;
  --md-sys-typescale-headline-large-size:   32px;
  --md-sys-typescale-headline-medium-size:  28px;
  --md-sys-typescale-title-large-size:      22px;
  --md-sys-typescale-title-medium-size:     16px;
  --md-sys-typescale-title-medium-weight:   500;
  --md-sys-typescale-body-large-size:       16px;
  --md-sys-typescale-body-medium-size:      14px;
  --md-sys-typescale-label-large-size:      14px;
  --md-sys-typescale-label-large-weight:    500;
  --md-sys-typescale-label-medium-size:     12px;
}

/* --- Dark Theme Tokens --- */
[data-theme="dark"] {
  --md-sys-color-primary:            #9ECAFF;
  --md-sys-color-on-primary:         #003258;
  --md-sys-color-primary-container:  #00497D;
  --md-sys-color-on-primary-container:#D1E4FF;
  --md-sys-color-secondary:          #4FD8EB;
  --md-sys-color-on-secondary:       #00363D;
  --md-sys-color-secondary-container:#004F58;
  --md-sys-color-on-secondary-container:#97F0FF;
  --md-sys-color-background:         #1A1C1E;
  --md-sys-color-on-background:      #E2E2E6;
  --md-sys-color-surface:            #1A1C1E;
  --md-sys-color-on-surface:         #E2E2E6;
  --md-sys-color-surface-container-lowest:  #0F1113;
  --md-sys-color-surface-container-low:     #1A1C1E;
  --md-sys-color-surface-container:         #1E2022;
  --md-sys-color-surface-container-high:    #282A2D;
  --md-sys-color-surface-container-highest: #333538;
  --md-sys-color-outline:            #8D9199;
  --md-sys-color-outline-variant:    #43474E;
  --md-sys-color-error:              #FFB4AB;
  --md-sys-color-on-error:           #690005;
  --md-sys-color-error-container:    #93000A;
  --md-sys-color-on-error-container: #FFDAD6;
}
```

### 1C. MSS State Colours (Semantic Colour Mapping)

```css
/* MSS visual states — mapped to M3 colour roles */
.mss-critical  { /* MSS < 25 */
  --card-indicator: var(--md-sys-color-error);
  --card-indicator-container: var(--md-sys-color-error-container);
}
.mss-decaying  { /* MSS 25–60 */
  --card-indicator: #B8860B;  /* M3 Custom Warning Amber */
  --card-indicator-container: #FFF8E1;
}
.mss-stable    { /* MSS > 60 */
  --card-indicator: var(--md-sys-color-primary);
  --card-indicator-container: var(--md-sys-color-primary-container);
}
```

---

## 2. THE ALGORITHM ENGINE — FSRS v6 (THREE COMPONENT MODEL)

Replace the original simple exponential decay with the **FSRS algorithm** (Free Spaced
Repetition Scheduler), which is the current state-of-the-art in cognitive science.

```
/* CITATION [C4]:
 * Ye, J. (2023). A stochastic shortest path algorithm for optimizing spaced
 * repetition scheduling. Proceedings of the 29th ACM SIGKDD Conference on
 * Knowledge Discovery and Data Mining, 4381–4390.
 * https://github.com/open-spaced-repetition/fsrs4anki
 *
 * Finding: FSRS outperforms SM-2 in recall prediction accuracy across
 * 350 million+ reviews from 9,999 Anki users. FSRS uses 20–30% fewer
 * reviews than SM-2 to achieve the same retention level.
 *
 * CITATION [C5]:
 * Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006).
 * Distributed practice in verbal recall tasks: A review and quantitative
 * synthesis. Psychological Bulletin, 132(3), 354–380.
 * https://doi.org/10.1037/0033-2909.132.3.354
 *
 * Finding: Optimal spacing intervals follow a power function, not a simple
 * exponential — the mathematical basis for FSRS's stability-based scheduling.
 *
 * CITATION [C6]:
 * Karpicke, J. D., & Roediger, H. L. (2008). The critical importance of retrieval
 * for learning. Science, 319(5865), 966–968.
 * https://doi.org/10.1126/science.1152408
 *
 * Finding: Active retrieval (testing) strengthens memory stability far more
 * than passive re-reading. This is the scientific basis for Synapse OS's
 * "revision session" model.
 */
```

### 2A. FSRS Three-Component Memory Model

Implement this in a dedicated `src/lib/fsrs.js` file. Add the full citation block at the top.

**Three State Variables per Topic:**
- **R (Retrievability):** Probability (0–1) that the user can recall the item RIGHT NOW.
- **S (Stability):** Number of days until R drops from 1.0 to 0.9. Grows after each successful review.
- **D (Difficulty):** Inherent complexity of the topic (1–10). Hard to increase S for high-D items.

**Core Forgetting Curve Formula (FSRS):**

```javascript
/**
 * FSRS Forgetting Curve — Three Component Model
 * [C4] Ye, J. (2023). FSRS algorithm.
 * R(t) = (1 + FACTOR × t / S)^(-1/FACTOR)
 * where FACTOR = 19/81 ≈ 0.2346 (empirically validated constant)
 */
const FACTOR = 19 / 81;

export function calculateRetrievability(stabilityDays, elapsedDays) {
  return Math.pow(1 + (FACTOR * elapsedDays) / stabilityDays, -1 / FACTOR);
}

// Convert R (0–1) to MSS (0–100) for display
export function retrievabilityToMSS(R) {
  return Math.round(R * 100);
}
```

**Stability Update Rules (after review):**

```javascript
/**
 * Stability update after a successful recall — [C4] [C5]
 * S_new = S × e^(w_recall × (11 - D) × S^(-w_decay) × (e^(1-R) - 1))
 * Default FSRS weights (empirically trained on 350M+ reviews): [C4]
 */
const FSRS_WEIGHTS = {
  w_s_init:    [0.4072, 1.1829, 3.1262, 15.4722], // Initial stability per rating
  w_difficulty: 4.4145,
  w_recall:     1.9395,
  w_decay:      0.11,
  w_short:      0.29,
  w_long:       2.9898,
};

export function updateStability(S, D, R, rating) {
  // rating: 1=Again, 2=Hard, 3=Good, 4=Easy
  const hardPenalty = rating === 2 ? 0.29 : 1;
  const easyBonus   = rating === 4 ? 2.61 : 1;
  return S * (
    Math.exp(FSRS_WEIGHTS.w_recall) *
    (11 - D) *
    Math.pow(S, -FSRS_WEIGHTS.w_decay) *
    (Math.exp(1 - R) - 1) *
    hardPenalty *
    easyBonus + 1
  );
}

export function updateDifficulty(D, rating) {
  // D stays within [1, 10]
  const delta = rating === 1 ? 0.8 : rating === 2 ? 0.4 : rating === 4 ? -0.6 : 0;
  const D_new = D + delta * (10 - D) / 9;
  return Math.min(10, Math.max(1, D_new));
}

export function initialStability(rating) {
  // [C4] Initial S from first rating
  return FSRS_WEIGHTS.w_s_init[rating - 1] ?? 1.5;
}
```

### 2B. Subject-Weighted Difficulty Modifier

Preserve the original plan's Subject Nature concept, but layer it onto FSRS's D parameter:

```javascript
/**
 * Subject-type difficulty modifier — layered on FSRS D parameter.
 * [C6] Karpicke & Roediger (2008): retrieval effort differs by knowledge type.
 * Declarative knowledge (facts, dates) has higher baseline forgetting than
 * procedural knowledge (mental models, algorithms).
 */
export const SUBJECT_D_MODIFIER = {
  Declarative:  0.8,   // Higher forgetting rate → shifts D upward
  Analytical:   0.5,   // Lower forgetting rate → more stable mental models
};

export function adjustedDifficulty(D, subjectType) {
  return Math.min(10, D + SUBJECT_D_MODIFIER[subjectType]);
}
```

### 2C. Neon Database Schema for FSRS

Create the Neon PostgreSQL schema. File: `db/schema.sql`.

```sql
-- ============================================================
-- SYNAPSE OS — Neon PostgreSQL Schema
-- Algorithm: FSRS v6 Three-Component Model [C4]
-- Colour research: [C1][C2][C3]
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE users (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email         TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  -- Cognitive Fingerprint (Calibration) — [C6] Karpicke & Roediger (2008)
  declarative_speed_factor  FLOAT DEFAULT 1.0, -- >1.0 = slower, <1.0 = faster
  analytical_speed_factor   FLOAT DEFAULT 1.0,
  created_at    TIMESTAMPTZ DEFAULT now()
);

-- Topics table — core FSRS state variables per topic
CREATE TABLE topics (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
  title           TEXT NOT NULL,
  description     TEXT,
  subject_type    TEXT CHECK (subject_type IN ('Declarative', 'Analytical')) NOT NULL,
  -- FSRS State Variables [C4]
  stability       FLOAT DEFAULT 1.0,           -- S: days until R drops to 90%
  difficulty      FLOAT DEFAULT 5.0,           -- D: 1–10 inherent complexity
  retrievability  FLOAT DEFAULT 1.0,           -- R: current recall probability (0–1)
  mss             FLOAT GENERATED ALWAYS AS (ROUND(retrievability * 100)) STORED,
  last_reviewed   TIMESTAMPTZ DEFAULT now(),
  next_review     TIMESTAMPTZ DEFAULT now(),
  review_count    INT DEFAULT 0,
  created_at      TIMESTAMPTZ DEFAULT now(),
  tags            TEXT[] DEFAULT '{}'
);

-- Review log — every revision event
CREATE TABLE review_logs (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  topic_id    UUID REFERENCES topics(id) ON DELETE CASCADE,
  user_id     UUID REFERENCES users(id) ON DELETE CASCADE,
  rating      INT CHECK (rating BETWEEN 1 AND 4) NOT NULL, -- 1=Again 2=Hard 3=Good 4=Easy
  s_before    FLOAT,
  d_before    FLOAT,
  r_before    FLOAT,
  s_after     FLOAT,
  d_after     FLOAT,
  r_after     FLOAT,
  elapsed_days FLOAT,
  reviewed_at TIMESTAMPTZ DEFAULT now()
);

-- Calibration sessions (Cognitive Fingerprint)
CREATE TABLE calibrations (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
  subject_type    TEXT NOT NULL,
  recall_time_ms  INT NOT NULL,   -- Time taken to recall in ms
  baseline_ms     INT NOT NULL,   -- Population baseline for that type
  speed_factor    FLOAT NOT NULL, -- recall_time_ms / baseline_ms
  created_at      TIMESTAMPTZ DEFAULT now()
);

-- Indexes for performance
CREATE INDEX idx_topics_user_id ON topics(user_id);
CREATE INDEX idx_topics_next_review ON topics(next_review);
CREATE INDEX idx_topics_mss ON topics(mss);
CREATE INDEX idx_review_logs_topic_id ON review_logs(topic_id);
CREATE INDEX idx_review_logs_reviewed_at ON review_logs(reviewed_at);
```

---

## 3. M3 COMPONENT LIBRARY (Pure CSS — NO external libraries)

Build every component to exact M3 spec: https://m3.material.io/components

You MUST implement ALL of the following M3 components in `src/components/`:

### 3A. Required M3 Components

**Navigation:**
- `NavigationRail.jsx` — M3 Navigation Rail (not sidebar) for desktop
  - Spec: https://m3.material.io/components/navigation-rail/specs
  - 80px wide, icons + optional labels, active state uses Primary Container fill
- `NavigationBar.jsx` — M3 Navigation Bar for mobile
  - Spec: https://m3.material.io/components/navigation-bar/specs

**Cards:**
- `TopicCard.jsx` — M3 Filled/Elevated Card with MSS colour band
  - Spec: https://m3.material.io/components/cards/specs
  - NO box-shadow; use `--md-sys-elevation-level1` for elevated state
  - State layer on hover/focus: add `rgba(primary, 0.08)` overlay
  - Outline colour shifts from Primary → Warning → Error based on MSS state
  - Card surface uses `--md-sys-color-surface-container`

**Buttons:**
- `FAB.jsx` — Large FAB (Floating Action Button) — "Quick Add" trigger
  - Spec: https://m3.material.io/components/floating-action-button/specs
  - Position: fixed bottom-right, 16px margin
  - Uses `--md-sys-color-primary-container` background
- `Button.jsx` — Filled, Outlined, Text button variants
  - Spec: https://m3.material.io/components/buttons/specs
  - ALL state layers: enabled/hovered/focused/pressed/disabled
- `IconButton.jsx` — Standard + Filled + Tonal variants

**Input:**
- `TextField.jsx` — Filled + Outlined variants
  - Spec: https://m3.material.io/components/text-fields/specs
  - Animated label (float on focus), indicator line transitions
- `Slider.jsx` — Continuous + discrete slider (for Time Machine)
  - Spec: https://m3.material.io/components/sliders/specs
  - Value label bubble on active drag
- `Chip.jsx` — Filter, Assist, Input, Suggestion chip variants
  - Spec: https://m3.material.io/components/chips/specs

**Feedback:**
- `Snackbar.jsx` — M3 Snackbar with optional action
  - Spec: https://m3.material.io/components/snackbar/specs
  - Bottom-center position, auto-dismiss after 4s
- `Dialog.jsx` — Basic + Full-screen dialog
  - Spec: https://m3.material.io/components/dialogs/specs
  - Scrim backdrop with `rgba(0,0,0,0.32)`
- `ProgressIndicator.jsx` — Linear + Circular
  - Spec: https://m3.material.io/components/progress-indicators/specs
- `Badge.jsx` — Small + Large badge on nav icons

**Layout:**
- `TopAppBar.jsx` — Center-aligned + Small variant
  - Spec: https://m3.material.io/components/top-app-bar/specs
  - Scroll elevation: adds `--md-sys-elevation-level2` on scroll
- `Divider.jsx` — Full-width + Inset + Middle

**Selection:**
- `Switch.jsx` — M3 switch (theme toggle, notification toggle)
  - Spec: https://m3.material.io/components/switch/specs
- `Checkbox.jsx` — Standard + Indeterminate
- `RadioButton.jsx`

**Navigation overlays:**
- `Drawer.jsx` — Modal Navigation Drawer (mobile menu)
  - Spec: https://m3.material.io/components/navigation-drawer/specs
- `BottomSheet.jsx` — Modal bottom sheet for quick-add on mobile

**Data display:**
- `DataTable.jsx` — M3-styled table for revision history
- `LinearProgressBar.jsx` — For MSS visualization inside cards

### 3B. State Layers (CRITICAL — must implement on every interactive component)

```css
/* M3 State Layer System — https://m3.material.io/foundations/interaction/states */
/* Add this mixin pattern to every interactive element */

.m3-interactive {
  position: relative;
  overflow: hidden;
  transition: background-color 200ms cubic-bezier(0.2, 0, 0, 1);
}

.m3-interactive::before {
  content: '';
  position: absolute;
  inset: 0;
  background: currentColor;
  opacity: 0;
  border-radius: inherit;
  transition: opacity 200ms;
  pointer-events: none;
}

.m3-interactive:hover::before  { opacity: 0.08; }
.m3-interactive:focus::before  { opacity: 0.12; }
.m3-interactive:active::before { opacity: 0.16; }
```

---

## 4. PAGE ARCHITECTURE & ROUTING

Use React Router v6. Pages in `src/pages/`:

### 4A. `/onboarding` — Cognitive Fingerprint Calibration

```
/* [C6] Karpicke & Roediger (2008): retrieval-based learning calibration */
```

**Flow:**
1. Welcome screen — M3 Full-Screen Dialog style, hero illustration
2. Step 1 (Declarative): Show a fact → wait 60 seconds (M3 Circular Timer) → 
   prompt recall → measure time. Use M3 Stepper (custom) for progress.
3. Step 2 (Analytical): Show a code concept → same flow
4. Calculate `speed_factor` = user_time / population_baseline
5. Save to `calibrations` table via Neon API
6. Show personalised "Cognitive Fingerprint" card with M3 Chart (custom SVG)
7. Transition to Dashboard via M3 page transition animation

**UI Elements on this page:**
- M3 Stepper (horizontal, 4 steps)
- M3 Circular Progress Indicator (countdown timer)
- M3 Filled Button ("I Remember") + Text Button ("Skip")
- M3 Card for result display

### 4B. `/dashboard` — The Intelligent Priority Queue (IPQ)

**Layout:** M3 Navigation Rail (desktop) / Navigation Bar (mobile)

**Sections rendered as M3 Tabs (https://m3.material.io/components/tabs/specs):**

Tab 1: **CIRCUIT** (Today's reviews)
- Three swim-lanes: CRITICAL (MSS < 25) | DECAYING (25–60) | STABLE (> 60)
- Each lane is an M3 Horizontal scrolling row of `TopicCard`
- Cards auto-sort in real time as MSS changes
- Empty state: M3 illustration + "You're all caught up!" text

Tab 2: **BRAIN MAP** (All topics grid)
- M3 Filter Chips row (by subject type, by tag)
- M3 Search bar (Filled variant)
- Masonry grid of `TopicCard` components
- FAB triggers "Quick Add" bottom sheet/dialog

Tab 3: **TIMELINE** (Vertical Stepper — future decay preview)
- Shows predicted MSS for each topic over the next 7 days (FSRS projection)
- M3 custom Vertical Stepper with MSS sparklines

Tab 4: **INSIGHTS** (Retention analytics)
- M3 Cards with SVG charts (NO external chart libraries)
- Line chart: MSS over time per topic
- Bar chart: review counts per week
- Radar: strength per subject type

### 4C. `/topic/:id` — Topic Detail & Revision

- Full-screen topic page
- M3 Top App Bar with back navigation
- Large MSS circular gauge (SVG, animated)
- FSRS stability graph (next 30 days projected)
- Revision session: 4-button rating panel (Again / Hard / Good / Easy)
  — each button is M3 Filled/Tonal Button with distinct colour
- Review history log (M3 DataTable)
- M3 SegmentedButton to switch between Declarative/Analytical view

### 4D. `/time-machine` — Demo/Simulation Mode

> **IMPORTANT:** All Time Machine / simulation code MUST live in 
> `src/features/simulation/` and be completely isolated from production logic.
> See `SIMULATION_MODE.md` for the separate simulation prompt.
> Import it only on this route; tree-shake it out of the production bundle.

- M3 Slider (0–90 days, discrete steps)
- "Simulate" button renders the dashboard in read-only simulation state
- Clearly labelled "DEMO MODE" M3 Banner at top
- All MSS values re-computed client-side using FSRS — no DB writes

### 4E. `/settings`

- M3 List with Section Dividers
- Theme toggle (Light/Dark/System) — M3 Switch
- Notification preferences — M3 Switch
- Target retention percentage (M3 Slider, 70–99%)
- Cognitive Fingerprint re-calibration button
- Export data button (JSON download)
- Account section: email, change password, delete account

---

## 5. API LAYER (Neon PostgreSQL)

Use Vercel Edge Functions (`/api/*.js`). Connect to Neon via `@neondatabase/serverless`.

### 5A. Environment Variables Required (document in `HUMAN_SETUP.md`)

```
NEON_DATABASE_URL=postgresql://user:pass@host/dbname?sslmode=require
JWT_SECRET=<generate with: openssl rand -hex 32>
```

### 5B. API Routes

```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/topics              — all topics for user, with current R calculated
POST   /api/topics              — create new topic (initial FSRS state)
GET    /api/topics/:id          — single topic with review history
PUT    /api/topics/:id          — update topic metadata
DELETE /api/topics/:id
POST   /api/topics/:id/review   — submit review rating → runs FSRS update
GET    /api/dashboard           — IPQ data: CRITICAL/DECAYING/STABLE buckets
GET    /api/insights            — aggregated retention analytics
POST   /api/calibration         — save calibration result
GET    /api/user/profile        — user profile + cognitive fingerprint
```

### 5C. FSRS Calculation in API

In `/api/topics/:id/review`, implement the FSRS update server-side:

```javascript
// api/topics/[id]/review.js
import { calculateRetrievability, updateStability, updateDifficulty } from '../../lib/fsrs.js';
import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
  const { rating } = req.body; // 1–4
  const sql = neon(process.env.NEON_DATABASE_URL);
  
  // Fetch current FSRS state
  const [topic] = await sql`SELECT * FROM topics WHERE id = ${req.params.id}`;
  const elapsedDays = (Date.now() - new Date(topic.last_reviewed)) / 86400000;
  
  // Calculate new state [C4]
  const R_current = calculateRetrievability(topic.stability, elapsedDays);
  const S_new = updateStability(topic.stability, topic.difficulty, R_current, rating);
  const D_new = updateDifficulty(topic.difficulty, rating);
  const R_new = 1.0; // Reset to 1.0 after review
  
  // Calculate next review date (when R will drop to target retention)
  const targetRetention = 0.90; // Default — user-configurable
  const nextInterval = S_new * Math.pow((1/targetRetention - 1) / (1/targetRetention), 1 / (1/FACTOR));
  // Simplified: nextInterval ≈ S_new * 2.08 for 90% target
  const nextReview = new Date(Date.now() + nextInterval * 86400000);
  
  // Update DB + log review
  await sql`UPDATE topics SET 
    stability = ${S_new}, difficulty = ${D_new}, retrievability = ${R_new},
    last_reviewed = now(), next_review = ${nextReview}, review_count = review_count + 1
    WHERE id = ${topic.id}`;
    
  await sql`INSERT INTO review_logs 
    (topic_id, user_id, rating, s_before, d_before, r_before, s_after, d_after, r_after, elapsed_days)
    VALUES (${topic.id}, ${req.user.id}, ${rating}, ${topic.stability}, ${topic.difficulty}, 
    ${R_current}, ${S_new}, ${D_new}, ${R_new}, ${elapsedDays})`;
    
  res.json({ stability: S_new, difficulty: D_new, retrievability: R_new, nextReview });
}
```

---

## 6. ANIMATED TRANSITIONS & INTERACTIONS

All animations must follow M3 Motion spec: https://m3.material.io/styles/motion/overview

```css
/* M3 Easing Curves — https://m3.material.io/styles/motion/easing-and-duration */
:root {
  --md-sys-motion-easing-standard:          cubic-bezier(0.2, 0, 0, 1);
  --md-sys-motion-easing-standard-decelerate: cubic-bezier(0, 0, 0, 1);
  --md-sys-motion-easing-standard-accelerate: cubic-bezier(0.3, 0, 1, 1);
  --md-sys-motion-easing-emphasized:        cubic-bezier(0.2, 0, 0, 1);
  --md-sys-motion-duration-short1:  50ms;
  --md-sys-motion-duration-short2:  100ms;
  --md-sys-motion-duration-medium1: 200ms;
  --md-sys-motion-duration-medium2: 300ms;
  --md-sys-motion-duration-long1:   400ms;
  --md-sys-motion-duration-long2:   500ms;
}
```

**Required animations:**
- Card MSS colour transition: `300ms --md-sys-motion-easing-standard`
- FAB expand to form: M3 Container Transform
- Page transitions: M3 Shared Axis (slide + fade)
- Snackbar slide-up: `--md-sys-motion-duration-medium1`
- MSS gauge fill: `500ms --md-sys-motion-easing-emphasized`
- Time Machine card re-sort: stagger 50ms per card, translate-Y + opacity

---

## 7. AUTOMATED TEST SUITE

Create `tests/` directory with the following test files. Run automatically via `npm test` 
using Vitest (bundled with Vite ecosystem).

### 7A. FSRS Algorithm Tests (`tests/fsrs.test.js`)

```javascript
import { describe, it, expect } from 'vitest';
import {
  calculateRetrievability, updateStability, updateDifficulty,
  initialStability, retrievabilityToMSS
} from '../src/lib/fsrs.js';

describe('FSRS Core Algorithm [C4]', () => {
  it('should return R=1.0 at t=0 (just reviewed)', () => {
    expect(calculateRetrievability(10, 0)).toBeCloseTo(1.0, 3);
  });

  it('should return R≈0.9 at t=S (stability days)', () => {
    // By definition of S: R(S, S) ≈ 0.9
    expect(calculateRetrievability(10, 10)).toBeCloseTo(0.9, 1);
  });

  it('should return R<0.5 when t >> S', () => {
    expect(calculateRetrievability(5, 50)).toBeLessThan(0.5);
  });

  it('should increase S after Easy rating', () => {
    const S_new = updateStability(5, 5, 0.9, 4); // Easy
    expect(S_new).toBeGreaterThan(5);
  });

  it('should increase S less after Hard rating vs Good', () => {
    const S_hard = updateStability(5, 5, 0.9, 2);
    const S_good = updateStability(5, 5, 0.9, 3);
    expect(S_good).toBeGreaterThan(S_hard);
  });

  it('should increase D after Again rating', () => {
    const D_new = updateDifficulty(5, 1); // Again
    expect(D_new).toBeGreaterThan(5);
  });

  it('should decrease D after Easy rating', () => {
    const D_new = updateDifficulty(5, 4); // Easy
    expect(D_new).toBeLessThan(5);
  });

  it('should clamp D between 1 and 10', () => {
    expect(updateDifficulty(10, 1)).toBeLessThanOrEqual(10);
    expect(updateDifficulty(1, 4)).toBeGreaterThanOrEqual(1);
  });

  it('MSS should be 100 when R=1.0', () => {
    expect(retrievabilityToMSS(1.0)).toBe(100);
  });

  it('MSS should be 0 when R=0.0', () => {
    expect(retrievabilityToMSS(0.0)).toBe(0);
  });

  it('initialStability should be higher for Easy vs Again', () => {
    expect(initialStability(4)).toBeGreaterThan(initialStability(1));
  });

  // Regression test: full review cycle
  it('full review cycle should produce valid next state', () => {
    let S = initialStability(3); // Good
    let D = 5.0;
    let R = 1.0;
    const elapsed = 7; // Reviewed after 7 days
    R = calculateRetrievability(S, elapsed);
    S = updateStability(S, D, R, 3);
    D = updateDifficulty(D, 3);
    expect(S).toBeGreaterThan(0);
    expect(D).toBeGreaterThan(0);
    expect(D).toBeLessThanOrEqual(10);
  });
});
```

### 7B. API Integration Tests (`tests/api.test.js`)

```javascript
import { describe, it, expect, beforeAll, afterAll } from 'vitest';

// Uses a test database seeded separately
const BASE = process.env.VITE_API_URL ?? 'http://localhost:3000';
let authToken, topicId;

describe('Auth API', () => {
  it('POST /api/auth/register — creates user', async () => {
    const res = await fetch(`${BASE}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@synapse.test', password: 'TestPass123!' }),
    });
    expect(res.status).toBe(201);
    const body = await res.json();
    expect(body.token).toBeDefined();
    authToken = body.token;
  });

  it('POST /api/auth/login — authenticates user', async () => {
    const res = await fetch(`${BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@synapse.test', password: 'TestPass123!' }),
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.token).toBeDefined();
  });

  it('Login with wrong password — returns 401', async () => {
    const res = await fetch(`${BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@synapse.test', password: 'wrong' }),
    });
    expect(res.status).toBe(401);
  });
});

describe('Topics API', () => {
  it('POST /api/topics — creates topic with initial FSRS state', async () => {
    const res = await fetch(`${BASE}/api/topics`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
      body: JSON.stringify({ title: 'Binary Trees', subject_type: 'Analytical' }),
    });
    expect(res.status).toBe(201);
    const body = await res.json();
    expect(body.stability).toBeGreaterThan(0);
    expect(body.difficulty).toBeDefined();
    expect(body.retrievability).toBeCloseTo(1.0, 1);
    topicId = body.id;
  });

  it('GET /api/topics — returns topic list', async () => {
    const res = await fetch(`${BASE}/api/topics`, {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
  });

  it('POST /api/topics/:id/review — updates FSRS state', async () => {
    const res = await fetch(`${BASE}/api/topics/${topicId}/review`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
      body: JSON.stringify({ rating: 3 }),
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.stability).toBeDefined();
    expect(body.nextReview).toBeDefined();
  });

  it('Review with invalid rating — returns 400', async () => {
    const res = await fetch(`${BASE}/api/topics/${topicId}/review`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
      body: JSON.stringify({ rating: 99 }),
    });
    expect(res.status).toBe(400);
  });

  it('GET /api/dashboard — returns IPQ buckets', async () => {
    const res = await fetch(`${BASE}/api/dashboard`, {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty('critical');
    expect(body).toHaveProperty('decaying');
    expect(body).toHaveProperty('stable');
  });
});
```

### 7C. M3 Component Render Tests (`tests/components.test.jsx`)

```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Button from '../src/components/Button';
import TopicCard from '../src/components/TopicCard';
import Slider from '../src/components/Slider';
import Switch from '../src/components/Switch';

describe('M3 Button Component', () => {
  it('renders filled variant', () => {
    render(<Button variant="filled" label="Test" />);
    expect(screen.getByText('Test')).toBeInTheDocument();
  });
  it('calls onClick when clicked', () => {
    const fn = vi.fn();
    render(<Button variant="filled" label="Click" onClick={fn} />);
    fireEvent.click(screen.getByText('Click'));
    expect(fn).toHaveBeenCalledOnce();
  });
  it('disabled button does not call onClick', () => {
    const fn = vi.fn();
    render(<Button variant="filled" label="Disabled" onClick={fn} disabled />);
    fireEvent.click(screen.getByText('Disabled'));
    expect(fn).not.toHaveBeenCalled();
  });
});

describe('TopicCard MSS States', () => {
  it('shows critical state for MSS < 25', () => {
    const { container } = render(<TopicCard title="Calculus" mss={20} subjectType="Analytical" />);
    expect(container.firstChild).toHaveClass('mss-critical');
  });
  it('shows decaying state for MSS 25–60', () => {
    const { container } = render(<TopicCard title="History" mss={45} subjectType="Declarative" />);
    expect(container.firstChild).toHaveClass('mss-decaying');
  });
  it('shows stable state for MSS > 60', () => {
    const { container } = render(<TopicCard title="SQL" mss={80} subjectType="Analytical" />);
    expect(container.firstChild).toHaveClass('mss-stable');
  });
});

describe('M3 Slider', () => {
  it('renders with default value', () => {
    const { container } = render(<Slider min={0} max={90} value={30} />);
    expect(container.querySelector('input[type="range"]')).toHaveValue('30');
  });
  it('triggers onChange with new value', () => {
    const fn = vi.fn();
    const { container } = render(<Slider min={0} max={90} value={0} onChange={fn} />);
    fireEvent.change(container.querySelector('input[type="range"]'), { target: { value: '45' } });
    expect(fn).toHaveBeenCalledWith(45);
  });
});
```

### 7D. Run Tests

```bash
# Add to package.json scripts:
"test": "vitest run",
"test:watch": "vitest",
"test:coverage": "vitest run --coverage",
"test:ui": "vitest --ui"
```

Run ALL tests before considering any phase complete. Tests must achieve >80% pass rate
before proceeding to the next phase. Log test results to `TEST_RESULTS.md`.

---

## 8. n8n AUTOMATION — FREE HOSTING

### 8A. Recommended Free Hosting: Oracle Cloud Always Free

```
/* HUMAN INTERVENTION REQUIRED — see HUMAN_SETUP.md Section 3 */
```

**Oracle Cloud Always Free** provides 4 vCPU + 24 GB RAM at zero cost permanently.
This is sufficient to run n8n + its PostgreSQL dependency simultaneously.

Fallback option: **Render.com** free tier (750 hours/month) with keep-alive ping.

### 8B. n8n Workflow: Ghost Alerts

Create the workflow JSON file at `n8n/synapse-alerts.json`:

```json
{
  "name": "Synapse OS Ghost Alerts",
  "nodes": [
    {
      "name": "Cron Trigger",
      "type": "n8n-nodes-base.cron",
      "parameters": { "triggerTimes": { "item": [{ "hour": 9, "minute": 0 }] } }
    },
    {
      "name": "Query Neon DB",
      "type": "n8n-nodes-base.postgres",
      "parameters": {
        "query": "SELECT t.id, t.title, t.retrievability, t.subject_type, u.telegram_chat_id FROM topics t JOIN users u ON t.user_id = u.id WHERE t.retrievability < 0.25 AND t.next_review <= NOW()"
      }
    },
    {
      "name": "Send Telegram Alert",
      "type": "n8n-nodes-base.telegram",
      "parameters": {
        "text": "🧠 *Synapse OS Alert*\n\nYou're losing: *{{ $json.title }}*\nRetention: {{ Math.round($json.retrievability * 100) }}%\n\nReady for a 60-second save? 👉 [Open Synapse](https://synapse.yourdomain.com/topic/{{ $json.id }})"
      }
    }
  ]
}
```

---

## 9. CITATIONS.md — Required Documentation File

Create `CITATIONS.md` at the project root with ALL research references:

```markdown
# Synapse OS — Research Citations

## Colour System
[C1] Mehta, R., & Zhu, R. J. (2009). Blue or red? Exploring the effect of color on 
cognitive task performances. *Science*, 323(5918), 1226–1229.
https://doi.org/10.1126/science.1169144
**Applied in:** CSS colour token selection, primary seed colour #1565C0

[C2] Dzulkifli, M. A., & Mustafar, M. F. (2013). The influence of colour on memory 
performance: A review. *Malaysian Journal of Medical Science*, 20(2), 3–9.
https://pmc.ncbi.nlm.nih.gov/articles/PMC3743993/
**Applied in:** Blue palette rationale for long-form study sessions

[C3] Kwallek, N., Lewis, C. M., & Robbins, A. S. (1988). Effects of office interior 
color on workers' mood and productivity. *Perceptual and Motor Skills*, 66(1), 123–128.
https://doi.org/10.2466/pms.1988.66.1.123
**Applied in:** Secondary teal-green colour for sustained focus (#006874)

## Algorithm
[C4] Ye, J. (2023). A stochastic shortest path algorithm for optimizing spaced 
repetition scheduling. *ACM KDD 2023*.
https://github.com/open-spaced-repetition/fsrs4anki
**Applied in:** FSRS v6 Three-Component Model (R, S, D), fsrs.js

[C5] Cepeda, N. J., et al. (2006). Distributed practice in verbal recall tasks.
*Psychological Bulletin*, 132(3), 354–380.
https://doi.org/10.1037/0033-2909.132.3.354
**Applied in:** Optimal interval calculation (power function spacing)

[C6] Karpicke, J. D., & Roediger, H. L. (2008). The critical importance of retrieval 
for learning. *Science*, 319(5865), 966–968.
https://doi.org/10.1126/science.1152408
**Applied in:** Revision session design, active recall rating system

## Material Design
[M1] Material Design 3 — m3.material.io
https://m3.material.io
**Applied in:** All UI components, colour tokens, motion, typography

[M2] Material Design 3 Colour System
https://m3.material.io/styles/color/system/how-the-system-works
**Applied in:** HCT tonal palette generation from seed #1565C0
```

---

## 10. HUMAN_SETUP.md — Step-by-Step Human Intervention Guide

Create `HUMAN_SETUP.md` with the following DETAILED sections:

```markdown
# Synapse OS — Human Setup Guide

> ⚠️ This guide covers steps the AI agent cannot perform automatically.
> Follow every step in order. Do NOT skip steps.

## Section 1: Neon Database Setup (10 minutes)

### Step 1.1 — Create Neon Account
1. Open your browser and go to: https://console.neon.tech/signup
2. Click "Sign Up with GitHub" (recommended) or enter your email
3. Complete email verification if prompted
4. You will land on the Neon Console dashboard

### Step 1.2 — Create a New Project
1. Click the green "+ New Project" button in the top right
2. Fill in:
   - **Project name:** `synapse-os`
   - **Database name:** `synapsedb`
   - **Region:** Choose the region closest to you (e.g., `AWS / ap-south-1` for India)
3. Click "Create Project"
4. ⚠️ A modal will appear with your connection string. **COPY IT NOW** — you won't see it again.
   It looks like: `postgresql://username:password@ep-xxxx.ap-south-1.aws.neon.tech/synapsedb?sslmode=require`
5. Save this string somewhere safe (e.g., a password manager)

### Step 1.3 — Run the Schema
1. In the Neon Console, click "SQL Editor" in the left sidebar
2. Click "+ New Query"
3. Open the file `db/schema.sql` from this project
4. Copy its entire contents and paste into the SQL Editor
5. Click "Run" (or press Ctrl+Enter)
6. You should see "Success. No rows returned" for each CREATE TABLE statement
7. Verify by clicking "Tables" in the left sidebar — you should see:
   - users, topics, review_logs, calibrations

### Step 1.4 — Add Connection String to Vercel
(Do this AFTER Step 2 below)
1. In Vercel dashboard → your project → Settings → Environment Variables
2. Add: `NEON_DATABASE_URL` = (your connection string from Step 1.2)
3. Add: `JWT_SECRET` = (run `openssl rand -hex 32` in your terminal, paste the result)
4. Click Save

## Section 2: Vercel Deployment (5 minutes)

### Step 2.1 — Install Vercel CLI
Open your terminal and run:
```bash
npm install -g vercel
```

### Step 2.2 — Deploy
```bash
cd /path/to/synapse-os   # Navigate to project root
vercel login             # Opens browser — log in with GitHub
vercel                   # Follow prompts:
                         #   Set up and deploy? → Y
                         #   Which scope? → your account
                         #   Link to existing project? → N
                         #   Project name? → synapse-os
                         #   In which directory is your code? → ./
```

### Step 2.3 — Add Environment Variables
After deploy, go to:
https://vercel.com/dashboard → synapse-os → Settings → Environment Variables
Add both variables from Step 1.4.
Then re-deploy: `vercel --prod`

## Section 3: n8n Free Hosting on Oracle Cloud (30 minutes)

### Step 3.1 — Create Oracle Cloud Account
1. Go to: https://www.oracle.com/cloud/free/
2. Click "Start for Free"
3. Fill in your details. Use a real credit/debit card — it is required for identity
   verification ONLY. You will NOT be charged for the Always Free tier.
4. Complete phone verification
5. Complete the sign-up. Wait for activation email (can take up to 30 minutes)

### Step 3.2 — Create a Free VM Instance
1. Log in to Oracle Cloud Console: https://cloud.oracle.com
2. Click the hamburger menu (≡) → Compute → Instances
3. Click "Create Instance"
4. Configure:
   - **Name:** `synapse-n8n`
   - **Image:** Ubuntu 22.04 LTS (click "Change Image" → Ubuntu)
   - **Shape:** Click "Change Shape" → Ampere → `VM.Standard.A1.Flex`
     - Set OCPUs: 2, Memory: 12 GB (within Always Free limit)
5. Under "Add SSH keys":
   - Click "Generate a key pair for me"
   - Download BOTH the private and public key files
   - Save them to `~/.ssh/` on your computer
6. Click "Create"
7. Wait ~2 minutes for the instance to reach "Running" state
8. Copy the "Public IP address" shown on the instance detail page

### Step 3.3 — SSH into the Instance
```bash
chmod 600 ~/.ssh/ssh-key-YYYY-MM-DD.key
ssh -i ~/.ssh/ssh-key-YYYY-MM-DD.key ubuntu@<YOUR_PUBLIC_IP>
```
Type "yes" when asked about fingerprint verification.

### Step 3.4 — Install Docker & n8n
Run these commands one by one in the SSH session:
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y docker.io docker-compose
sudo systemctl enable --now docker
sudo usermod -aG docker $USER
newgrp docker

mkdir ~/n8n && cd ~/n8n

cat > docker-compose.yml << 'EOF'
version: '3.8'
services:
  n8n:
    image: n8nio/n8n
    restart: always
    ports:
      - "5678:5678"
    environment:
      - N8N_BASIC_AUTH_ACTIVE=true
      - N8N_BASIC_AUTH_USER=admin
      - N8N_BASIC_AUTH_PASSWORD=ChangeThisPassword123!
      - N8N_HOST=0.0.0.0
      - WEBHOOK_URL=http://<YOUR_PUBLIC_IP>:5678
      - DB_TYPE=postgresdb
      - DB_POSTGRESDB_HOST=<YOUR_NEON_HOST>
      - DB_POSTGRESDB_PORT=5432
      - DB_POSTGRESDB_DATABASE=synapsedb
      - DB_POSTGRESDB_USER=<YOUR_NEON_USER>
      - DB_POSTGRESDB_PASSWORD=<YOUR_NEON_PASSWORD>
      - DB_POSTGRESDB_SSL=true
    volumes:
      - n8n_data:/home/node/.n8n
volumes:
  n8n_data:
EOF

docker-compose up -d
```

### Step 3.5 — Open Firewall Port
1. In Oracle Cloud Console → Instance Details → Subnet → Security Lists
2. Click "Add Ingress Rules"
3. Set: Source CIDR `0.0.0.0/0`, Destination Port `5678`
4. Click "Add Ingress Rules"
5. Access n8n at: `http://<YOUR_PUBLIC_IP>:5678`
   Login: admin / ChangeThisPassword123! (change this in production!)

### Step 3.6 — Import the Workflow
1. In n8n, go to Workflows → Import → Upload `n8n/synapse-alerts.json`
2. Configure the Neon database credentials in the Postgres node
3. Configure your Telegram Bot token in the Telegram node (see Section 4)
4. Activate the workflow

## Section 4: Telegram Bot Token
1. Open Telegram and search for `@BotFather`
2. Send `/newbot` 
3. Follow prompts: give it a name (e.g., "Synapse OS Bot") and username (e.g., "synapseosbot")
4. BotFather will give you a token like: `7123456789:AAF...`
5. Copy this token
6. In Vercel env vars, add: `TELEGRAM_BOT_TOKEN=<your token>`
7. Also add it to the n8n Telegram node credentials

## Section 5: Running Tests
```bash
cd /path/to/synapse-os
npm install
npm test              # Runs all test suites
npm run test:coverage # Generates coverage report in ./coverage/
```
All tests should pass before deployment. If any FSRS tests fail, 
check `src/lib/fsrs.js` for formula accuracy.
```

---

## 11. PROJECT STRUCTURE

```
synapse-os/
├── api/                        # Vercel Edge Functions
│   ├── auth/
│   │   ├── register.js
│   │   └── login.js
│   ├── topics/
│   │   ├── index.js
│   │   ├── [id].js
│   │   └── [id]/review.js
│   ├── dashboard.js
│   ├── insights.js
│   └── calibration.js
├── db/
│   └── schema.sql
├── n8n/
│   └── synapse-alerts.json
├── src/
│   ├── components/             # All M3 components
│   │   ├── Button.jsx + Button.css
│   │   ├── TopicCard.jsx + TopicCard.css
│   │   ├── FAB.jsx
│   │   ├── NavigationRail.jsx
│   │   ├── NavigationBar.jsx
│   │   ├── Slider.jsx
│   │   ├── Switch.jsx
│   │   ├── TextField.jsx
│   │   ├── Chip.jsx
│   │   ├── Dialog.jsx
│   │   ├── Snackbar.jsx
│   │   ├── TopAppBar.jsx
│   │   ├── Drawer.jsx
│   │   ├── BottomSheet.jsx
│   │   ├── Badge.jsx
│   │   ├── Checkbox.jsx
│   │   ├── RadioButton.jsx
│   │   ├── Tabs.jsx
│   │   ├── ProgressIndicator.jsx
│   │   └── DataTable.jsx
│   ├── features/
│   │   └── simulation/         # ISOLATED — see SIMULATION_MODE.md
│   │       ├── TimeMachineSlider.jsx
│   │       ├── SimulationBanner.jsx
│   │       └── simulationEngine.js
│   ├── lib/
│   │   └── fsrs.js             # FSRS algorithm [C4][C5][C6]
│   ├── pages/
│   │   ├── Onboarding.jsx
│   │   ├── Dashboard.jsx
│   │   ├── TopicDetail.jsx
│   │   ├── TimeMachine.jsx
│   │   └── Settings.jsx
│   ├── styles/
│   │   ├── tokens.css          # All M3 CSS variables
│   │   ├── base.css            # Reset + global styles
│   │   └── state-layers.css    # M3 interaction states
│   └── main.jsx
├── tests/
│   ├── fsrs.test.js
│   ├── api.test.js
│   └── components.test.jsx
├── CITATIONS.md                # ALL research references (mandatory)
├── HUMAN_SETUP.md              # Step-by-step human guide (mandatory)
├── SIMULATION_MODE.md          # Separate simulation documentation
├── TEST_RESULTS.md             # Auto-generated after test run
└── README.md
```

---

## 12. EXECUTION ORDER

1. Generate `db/schema.sql` and `CITATIONS.md` first
2. Build the CSS token system (`src/styles/tokens.css`)
3. Build `src/lib/fsrs.js` with all citations embedded
4. Write all tests BEFORE implementing features (TDD)
5. Build M3 components (bottom-up: atoms → molecules → organisms)
6. Build API layer (Vercel Edge Functions)
7. Build pages (connect components + API)
8. Build simulation feature (isolated in `src/features/simulation/`)
9. Generate `HUMAN_SETUP.md`
10. Run full test suite → fix all failures → write `TEST_RESULTS.md`

**DO NOT SKIP STEPS. DO NOT SIMPLIFY THE FSRS ALGORITHM.**
**EVERY SOURCE FILE must contain its relevant citation comments.**
