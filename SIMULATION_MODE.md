# Memorize — Simulation Mode

## Overview

The Time Machine feature provides a **read-only simulation** of memory decay
over time. All simulation code is **completely isolated** from production logic.

## Architecture

All simulation code lives in `src/features/simulation/` and is imported
**only** on the `/time-machine` route. It is tree-shaken out of the production bundle.

### Files

| File | Purpose |
|------|---------|
| `simulationEngine.js` | Client-side FSRS recalculation engine |
| `TimeMachineSlider.jsx` | M3 Slider for 0–90 day simulation |
| `SimulationBanner.jsx` | "DEMO MODE" banner component |

## Key Rules

1. **No database writes** — all calculations happen client-side
2. **No production state mutation** — simulation uses its own state
3. **Clearly labelled** — "DEMO MODE" banner is always visible
4. **Lazy loaded** — only loaded when `/time-machine` route is accessed

## How It Works

1. User drags the time slider (0–90 days)
2. For each simulated topic, the FSRS forgetting curve formula is applied:
   `R(t) = (1 + FACTOR × t / S)^(-1/FACTOR)`
3. Topics are re-sorted by MSS in real-time
4. Cards animate with staggered slide-in transitions (50ms per card)
