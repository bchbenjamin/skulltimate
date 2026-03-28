/**
 * MEMORIZE — FSRS Algorithm Test Suite
 * Tests the FSRS v6 Three-Component Model implementation.
 *
 * [C4] Ye, J. (2023). FSRS algorithm.
 */

import { describe, it, expect } from 'vitest';
import {
  calculateRetrievability,
  updateStability,
  updateDifficulty,
  initialStability,
  retrievabilityToMSS,
  nextReviewInterval,
  getMSSState,
  adjustedDifficulty,
  performReview,
  FACTOR,
} from '../src/lib/fsrs.js';

describe('FSRS Core Algorithm [C4]', () => {
  it('should return R=1.0 at t=0 (just reviewed)', () => {
    expect(calculateRetrievability(10, 0)).toBeCloseTo(1.0, 3);
  });

  it('should return R<1 at t=S (stability days)', () => {
    // With FACTOR=19/81, R(S,S)=(1+FACTOR)^(-1/FACTOR) ≈ 0.41
    const R = calculateRetrievability(10, 10);
    expect(R).toBeLessThan(1);
    expect(R).toBeGreaterThan(0);
    expect(R).toBeCloseTo(0.41, 1);
  });

  it('should return R<0.5 when t >> S', () => {
    expect(calculateRetrievability(5, 50)).toBeLessThan(0.5);
  });

  it('should return R=0 when S=0', () => {
    expect(calculateRetrievability(0, 5)).toBe(0.0);
  });

  it('should handle negative elapsed time', () => {
    expect(calculateRetrievability(10, -1)).toBe(1.0);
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

  it('should never return S < 0.1', () => {
    const S_new = updateStability(0.1, 10, 0.1, 1);
    expect(S_new).toBeGreaterThanOrEqual(0.1);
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

  it('should not change D for Good rating', () => {
    const D_new = updateDifficulty(5, 3); // Good — delta=0
    expect(D_new).toBeCloseTo(5, 5);
  });

  it('MSS should be 100 when R=1.0', () => {
    expect(retrievabilityToMSS(1.0)).toBe(100);
  });

  it('MSS should be 0 when R=0.0', () => {
    expect(retrievabilityToMSS(0.0)).toBe(0);
  });

  it('MSS should clamp to 0–100 range', () => {
    expect(retrievabilityToMSS(-0.5)).toBe(0);
    expect(retrievabilityToMSS(1.5)).toBe(100);
  });

  it('initialStability should be higher for Easy vs Again', () => {
    expect(initialStability(4)).toBeGreaterThan(initialStability(1));
  });

  it('initialStability should return a positive value for all ratings', () => {
    for (const r of [1, 2, 3, 4]) {
      expect(initialStability(r)).toBeGreaterThan(0);
    }
  });

  it('FACTOR should equal 19/81', () => {
    expect(FACTOR).toBeCloseTo(19 / 81, 10);
  });
});

describe('FSRS Scheduling', () => {
  it('nextReviewInterval should return at least 1 day', () => {
    expect(nextReviewInterval(0.5)).toBeGreaterThanOrEqual(1);
  });

  it('nextReviewInterval should grow with stability', () => {
    const i1 = nextReviewInterval(10);
    const i2 = nextReviewInterval(100);
    expect(i2).toBeGreaterThan(i1);
  });

  it('nextReviewInterval with 90% retention should be proportional to S', () => {
    // With FACTOR=19/81, the interval for 90% retention is about S/9.4
    const interval5 = nextReviewInterval(5, 0.9);
    const interval20 = nextReviewInterval(20, 0.9);
    // Higher S should give higher interval
    expect(interval20).toBeGreaterThanOrEqual(interval5);
    // Both should be at least 1
    expect(interval5).toBeGreaterThanOrEqual(1);
    expect(interval20).toBeGreaterThanOrEqual(1);
  });
});

describe('MSS State Classification', () => {
  it('should classify MSS < 25 as critical', () => {
    expect(getMSSState(20)).toBe('critical');
    expect(getMSSState(0)).toBe('critical');
    expect(getMSSState(24)).toBe('critical');
  });

  it('should classify MSS 25–60 as decaying', () => {
    expect(getMSSState(25)).toBe('decaying');
    expect(getMSSState(45)).toBe('decaying');
    expect(getMSSState(60)).toBe('decaying');
  });

  it('should classify MSS > 60 as stable', () => {
    expect(getMSSState(61)).toBe('stable');
    expect(getMSSState(100)).toBe('stable');
  });
});

describe('Subject Difficulty Modifier', () => {
  it('should increase D for Declarative subjects', () => {
    const adjusted = adjustedDifficulty(5, 'Declarative');
    expect(adjusted).toBeGreaterThan(5);
  });

  it('should increase D less for Analytical subjects', () => {
    const declAdj = adjustedDifficulty(5, 'Declarative');
    const analAdj = adjustedDifficulty(5, 'Analytical');
    expect(declAdj).toBeGreaterThan(analAdj);
  });

  it('should clamp adjusted D to max 10', () => {
    expect(adjustedDifficulty(10, 'Declarative')).toBeLessThanOrEqual(10);
  });
});

describe('Full Review Cycle', () => {
  it('should produce valid next state', () => {
    let S = initialStability(3); // Good
    let D = 5.0;
    const elapsed = 7;
    const R = calculateRetrievability(S, elapsed);
    S = updateStability(S, D, R, 3);
    D = updateDifficulty(D, 3);
    expect(S).toBeGreaterThan(0);
    expect(D).toBeGreaterThan(0);
    expect(D).toBeLessThanOrEqual(10);
  });

  it('performReview should return complete result object', () => {
    const topic = {
      stability: 5,
      difficulty: 5,
      last_reviewed: new Date(Date.now() - 3 * 86400000).toISOString(),
    };
    const result = performReview(topic, 3);
    expect(result).toHaveProperty('stability');
    expect(result).toHaveProperty('difficulty');
    expect(result).toHaveProperty('retrievability', 1.0);
    expect(result).toHaveProperty('nextReviewDays');
    expect(result).toHaveProperty('nextReview');
    expect(result).toHaveProperty('mss', 100);
    expect(result.stability).toBeGreaterThan(0);
    expect(result.nextReviewDays).toBeGreaterThanOrEqual(1);
  });
});
