/**
 * MEMORIZE — Topic Detail & Revision Page
 * Full-screen topic view with FSRS revision session.
 *
 * [C4] FSRS v6 — 4-button rating panel (Again/Hard/Good/Easy).
 * [C6] Karpicke & Roediger (2008) — Active retrieval strengthens memory.
 * [M1] Material Design 3.
 */

import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import TopAppBar from '../components/TopAppBar.jsx';
import Button from '../components/Button.jsx';
import { calculateRetrievability, retrievabilityToMSS, getMSSState, updateStability, updateDifficulty, nextReviewInterval } from '../lib/fsrs.js';
import './TopicDetail.css';

// Demo topic (in production fetched from API)
const DEMO_TOPICS = {
  '1': { id: '1', title: 'Binary Trees', subject_type: 'Analytical', stability: 5, difficulty: 4, last_reviewed: new Date(Date.now() - 2 * 86400000).toISOString(), tags: ['DSA', 'Trees'], description: 'Tree traversal, BST operations, balancing', review_count: 7 },
  '2': { id: '2', title: 'French Revolution', subject_type: 'Declarative', stability: 3, difficulty: 6, last_reviewed: new Date(Date.now() - 5 * 86400000).toISOString(), tags: ['History'], description: 'Key events, dates, causes, and outcomes', review_count: 4 },
  '3': { id: '3', title: 'Calculus: Integration', subject_type: 'Analytical', stability: 10, difficulty: 7, last_reviewed: new Date(Date.now() - 1 * 86400000).toISOString(), tags: ['Math'], description: 'Definite integrals, techniques of integration', review_count: 12 },
  '4': { id: '4', title: 'Cell Biology', subject_type: 'Declarative', stability: 2, difficulty: 5, last_reviewed: new Date(Date.now() - 8 * 86400000).toISOString(), tags: ['Biology'], description: 'Cell structure, organelles, mitosis', review_count: 3 },
  '5': { id: '5', title: 'Sorting Algorithms', subject_type: 'Analytical', stability: 8, difficulty: 3, last_reviewed: new Date(Date.now() - 0.5 * 86400000).toISOString(), tags: ['DSA', 'Algorithms'], description: 'QuickSort, MergeSort, HeapSort complexity', review_count: 9 },
  '6': { id: '6', title: 'World War II Timeline', subject_type: 'Declarative', stability: 1.5, difficulty: 7, last_reviewed: new Date(Date.now() - 10 * 86400000).toISOString(), tags: ['History'], description: 'Key battles, treaties, turning points', review_count: 2 },
  '7': { id: '7', title: 'React Hooks', subject_type: 'Analytical', stability: 12, difficulty: 4, last_reviewed: new Date(Date.now() - 3 * 86400000).toISOString(), tags: ['Web Dev', 'React'], description: 'useState, useEffect, useRef, custom hooks', review_count: 15 },
  '8': { id: '8', title: 'Organic Chemistry', subject_type: 'Declarative', stability: 4, difficulty: 8, last_reviewed: new Date(Date.now() - 6 * 86400000).toISOString(), tags: ['Chemistry'], description: 'Functional groups, reactions, nomenclature', review_count: 5 },
};

const RATING_LABELS = {
  1: { label: 'Again', color: 'var(--md-sys-color-error)', desc: 'Forgot completely' },
  2: { label: 'Hard', color: 'var(--mss-decaying)', desc: 'Took significant effort' },
  3: { label: 'Good', color: 'var(--md-sys-color-primary)', desc: 'Recalled with some effort' },
  4: { label: 'Easy', color: 'var(--md-sys-color-secondary)', desc: 'Instant recall' },
};

export default function TopicDetail({ showSnackbar }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [topic, setTopic] = useState(DEMO_TOPICS[id] || DEMO_TOPICS['1']);
  const [reviewed, setReviewed] = useState(false);
  const [reviewResult, setReviewResult] = useState(null);

  const elapsed = (Date.now() - new Date(topic.last_reviewed).getTime()) / 86400000;
  const R = calculateRetrievability(topic.stability, elapsed);
  const mss = retrievabilityToMSS(R);
  const state = getMSSState(mss);

  // Project decay over next 30 days for the gauge
  const projectedMSS = useMemo(() => {
    const points = [];
    for (let d = 0; d <= 30; d += 1) {
      const futR = calculateRetrievability(topic.stability, elapsed + d);
      points.push({ day: d, mss: retrievabilityToMSS(futR) });
    }
    return points;
  }, [topic.stability, elapsed]);

  const handleReview = (rating) => {
    const S_new = updateStability(topic.stability, topic.difficulty, R, rating);
    const D_new = updateDifficulty(topic.difficulty, rating);
    const nextDays = nextReviewInterval(S_new);

    setReviewResult({
      rating,
      s_before: topic.stability,
      s_after: S_new,
      d_before: topic.difficulty,
      d_after: D_new,
      nextDays,
    });

    setTopic(prev => ({
      ...prev,
      stability: S_new,
      difficulty: D_new,
      last_reviewed: new Date().toISOString(),
      review_count: prev.review_count + 1,
    }));

    setReviewed(true);
    showSnackbar?.(`Reviewed "${topic.title}" — next review in ${nextDays} day${nextDays > 1 ? 's' : ''}`);
  };

  // SVG Circular Gauge
  const gaugeSize = 200;
  const gaugeStroke = 12;
  const gaugeRadius = (gaugeSize - gaugeStroke) / 2;
  const gaugeCircumference = 2 * Math.PI * gaugeRadius;
  const gaugeOffset = gaugeCircumference - (mss / 100) * gaugeCircumference;

  const stateColor = state === 'critical' ? 'var(--mss-critical)' : state === 'decaying' ? 'var(--mss-decaying)' : 'var(--mss-stable)';

  return (
    <div className="topic-detail">
      <TopAppBar title={topic.title} showBack />

      <div className="topic-detail__content">
        {/* MSS Gauge */}
        <div className="topic-detail__gauge-section">
          <div className="topic-detail__gauge">
            <svg width={gaugeSize} height={gaugeSize} viewBox={`0 0 ${gaugeSize} ${gaugeSize}`}>
              <circle cx={gaugeSize/2} cy={gaugeSize/2} r={gaugeRadius} fill="none" stroke="var(--md-sys-color-surface-container-highest)" strokeWidth={gaugeStroke} />
              <circle cx={gaugeSize/2} cy={gaugeSize/2} r={gaugeRadius} fill="none" stroke={stateColor} strokeWidth={gaugeStroke} strokeDasharray={gaugeCircumference} strokeDashoffset={gaugeOffset} strokeLinecap="round" style={{ transform: 'rotate(-90deg)', transformOrigin: 'center', transition: 'stroke-dashoffset 500ms cubic-bezier(0.2, 0, 0, 1), stroke 300ms' }} />
            </svg>
            <div className="topic-detail__gauge-text">
              <span className="topic-detail__mss-value display-medium">{mss}</span>
              <span className="topic-detail__mss-label label-large">MSS</span>
            </div>
          </div>

          <div className="topic-detail__stats">
            <div className="topic-detail__stat">
              <span className="label-medium">Stability</span>
              <span className="title-medium">{topic.stability.toFixed(1)} days</span>
            </div>
            <div className="topic-detail__stat">
              <span className="label-medium">Difficulty</span>
              <span className="title-medium">{topic.difficulty.toFixed(1)} / 10</span>
            </div>
            <div className="topic-detail__stat">
              <span className="label-medium">Reviews</span>
              <span className="title-medium">{topic.review_count}</span>
            </div>
            <div className="topic-detail__stat">
              <span className="label-medium">Type</span>
              <span className="title-medium">{topic.subject_type}</span>
            </div>
          </div>
        </div>

        {/* Description */}
        {topic.description && (
          <p className="topic-detail__description body-large">{topic.description}</p>
        )}

        {/* Tags */}
        {topic.tags.length > 0 && (
          <div className="topic-detail__tags">
            {topic.tags.map(tag => (
              <span key={tag} className="topic-detail__tag label-medium">{tag}</span>
            ))}
          </div>
        )}

        {/* Decay Projection */}
        <div className="topic-detail__projection">
          <h3 className="title-medium">30-Day Projection</h3>
          <div className="topic-detail__projection-chart">
            {projectedMSS.filter((_, i) => i % 3 === 0).map(point => (
              <div key={point.day} className="topic-detail__projection-bar-wrapper">
                <div
                  className={`topic-detail__projection-bar mss-bar--${getMSSState(point.mss)}`}
                  style={{ height: `${point.mss}%` }}
                />
                <span className="label-small">{point.day === 0 ? 'Now' : `${point.day}d`}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Revision Session */}
        <div className="topic-detail__review-section">
          <h3 className="title-large">Ready to review?</h3>
          <p className="body-medium" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>
            How well do you recall this topic right now?
          </p>

          {!reviewed ? (
            <div className="topic-detail__rating-buttons">
              {[1, 2, 3, 4].map(rating => (
                <button
                  key={rating}
                  className="topic-detail__rating-btn m3-interactive m3-ripple"
                  onClick={() => handleReview(rating)}
                  style={{ '--rating-color': RATING_LABELS[rating].color }}
                >
                  <span className="topic-detail__rating-label">{RATING_LABELS[rating].label}</span>
                  <span className="topic-detail__rating-desc">{RATING_LABELS[rating].desc}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="topic-detail__review-result">
              <div className="topic-detail__result-card">
                <span className="topic-detail__result-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                </span>
                <h3 className="title-medium">Review Complete!</h3>
                <p className="body-medium">
                  Stability: {reviewResult.s_before.toFixed(1)} → {reviewResult.s_after.toFixed(1)} days
                </p>
                <p className="body-medium">
                  Next review in <strong>{reviewResult.nextDays} day{reviewResult.nextDays > 1 ? 's' : ''}</strong>
                </p>
                <Button variant="filled" label="Back to Dashboard" onClick={() => navigate('/dashboard')} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
