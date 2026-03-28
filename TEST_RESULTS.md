# Memorize — Test Results

**Date:** 2026-03-28
**Framework:** Vitest v2.1.9
**Environment:** jsdom

## Summary

| Test Suite | Tests | Passed | Failed |
|---|---|---|---|
| `tests/fsrs.test.js` | 29 | ✅ 29 | 0 |
| `tests/components.test.jsx` | 16 | ✅ 16 | 0 |
| **Total** | **45** | **✅ 45** | **0** |

## FSRS Algorithm Tests (29 tests)

### FSRS Core Algorithm [C4] — 18 tests ✅
- ✅ R=1.0 at t=0 (just reviewed)
- ✅ R<1 at t=S (stability days)
- ✅ R<0.5 when t >> S
- ✅ R=0 when S=0
- ✅ Handle negative elapsed time
- ✅ Increase S after Easy rating
- ✅ Increase S less after Hard vs Good
- ✅ Never return S < 0.1
- ✅ Increase D after Again rating
- ✅ Decrease D after Easy rating
- ✅ Clamp D between 1–10
- ✅ No change D for Good rating
- ✅ MSS=100 when R=1.0
- ✅ MSS=0 when R=0.0
- ✅ MSS clamps to 0–100
- ✅ initialStability higher for Easy vs Again
- ✅ initialStability positive for all ratings
- ✅ FACTOR equals 19/81

### FSRS Scheduling — 3 tests ✅
- ✅ nextReviewInterval ≥ 1 day
- ✅ nextReviewInterval grows with stability
- ✅ nextReviewInterval proportional to S at 90% retention

### MSS State Classification — 3 tests ✅
- ✅ MSS < 25 → critical
- ✅ MSS 25–60 → decaying
- ✅ MSS > 60 → stable

### Subject Difficulty Modifier — 3 tests ✅
- ✅ Increase D for Declarative
- ✅ Increase D more for Declarative vs Analytical
- ✅ Clamp adjusted D to max 10

### Full Review Cycle — 2 tests ✅
- ✅ Valid next state after review
- ✅ performReview returns complete result

## M3 Component Render Tests (16 tests)

### Button — 5 tests ✅
- ✅ Renders filled variant
- ✅ Renders outlined variant
- ✅ onClick fires
- ✅ Disabled prevents click
- ✅ Renders with icon

### TopicCard — 6 tests ✅
- ✅ Critical state for MSS < 25
- ✅ Decaying state for MSS 25–60
- ✅ Stable state for MSS > 60
- ✅ Displays MSS percentage
- ✅ Displays title
- ✅ onClick fires

### Slider — 2 tests ✅
- ✅ Renders with value
- ✅ onChange fires with new value

### Switch — 3 tests ✅
- ✅ Renders unchecked
- ✅ Renders checked
- ✅ onChange fires on toggle
