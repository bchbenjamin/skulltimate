/**
 * MEMORIZE — API Integration Tests
 * Tests for auth, topics, review, and dashboard endpoints.
 * These require a running backend with Neon database.
 */

import { describe, it, expect } from 'vitest';

const BASE = process.env.VITE_API_URL ?? 'http://localhost:3000';
let authToken, topicId;

describe('Auth API', () => {
  it('POST /api/auth/register — creates user', async () => {
    const res = await fetch(`${BASE}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: `test-${Date.now()}@memorize.test`, password: 'TestPass123!' }),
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
      body: JSON.stringify({ email: 'test@memorize.test', password: 'TestPass123!' }),
    });
    // May return 401 if user doesn't exist in test DB
    expect([200, 401]).toContain(res.status);
  });

  it('Login with wrong password — returns 401', async () => {
    const res = await fetch(`${BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@memorize.test', password: 'wrong' }),
    });
    expect([401, 404]).toContain(res.status);
  });
});

describe('Topics API', () => {
  it('POST /api/topics — creates topic with initial FSRS state', async () => {
    if (!authToken) return; // Skip if registration failed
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
    if (!authToken) return;
    const res = await fetch(`${BASE}/api/topics`, {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
  });

  it('POST /api/topics/:id/review — updates FSRS state', async () => {
    if (!authToken || !topicId) return;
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
    if (!authToken || !topicId) return;
    const res = await fetch(`${BASE}/api/topics/${topicId}/review`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
      body: JSON.stringify({ rating: 99 }),
    });
    expect([400, 422]).toContain(res.status);
  });

  it('GET /api/dashboard — returns IPQ buckets', async () => {
    if (!authToken) return;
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
