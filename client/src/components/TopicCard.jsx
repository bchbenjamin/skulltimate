/**
 * MEMORIZE — M3 Topic Card Component
 * Spec: https://m3.material.io/components/cards/specs
 * MSS colour band driven by FSRS retrievability state.
 * [C4] FSRS algorithm — MSS state determines card indicator.
 */

import React from 'react';
import { getMSSState } from '../lib/fsrs.js';
import './TopicCard.css';

export default function TopicCard({
  title,
  mss = 100,
  subjectType = 'Analytical',
  description,
  tags = [],
  lastReviewed,
  onClick,
  className = '',
}) {
  const state = getMSSState(mss);

  const getTimeAgo = (date) => {
    if (!date) return 'Never';
    const diff = Date.now() - new Date(date).getTime();
    const days = Math.floor(diff / 86400000);
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days}d ago`;
    if (days < 30) return `${Math.floor(days / 7)}w ago`;
    return `${Math.floor(days / 30)}mo ago`;
  };

  return (
    <article
      className={`m3-topic-card mss-${state} m3-interactive ${className}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick?.()}
    >
      {/* MSS Indicator Bar */}
      <div className="m3-topic-card__indicator" />

      <div className="m3-topic-card__content">
        <div className="m3-topic-card__header">
          <h3 className="m3-topic-card__title">{title}</h3>
          <span className={`m3-topic-card__badge mss-badge--${state}`}>
            {mss}%
          </span>
        </div>

        {description && (
          <p className="m3-topic-card__description">{description}</p>
        )}

        <div className="m3-topic-card__meta">
          <span className="m3-topic-card__subject">{subjectType}</span>
          {lastReviewed && (
            <span className="m3-topic-card__reviewed">{getTimeAgo(lastReviewed)}</span>
          )}
        </div>

        {/* MSS Progress Bar */}
        <div className="m3-topic-card__progress">
          <div
            className="m3-topic-card__progress-fill"
            style={{ width: `${mss}%` }}
          />
        </div>

        {tags.length > 0 && (
          <div className="m3-topic-card__tags">
            {tags.slice(0, 3).map((tag) => (
              <span key={tag} className="m3-topic-card__tag">{tag}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
