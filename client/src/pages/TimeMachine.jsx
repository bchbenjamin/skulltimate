/**
 * MEMORIZE — Time Machine (Simulation Mode)
 * Demo/simulation page — all code isolated.
 *
 * [C4] FSRS v6 — Client-side MSS recalculation.
 * [M1] Material Design 3.
 *
 * IMPORTANT: All simulation code lives in src/features/simulation/
 * and is lazily imported only on this route.
 */

import React, { useState, useMemo } from 'react';
import TopAppBar from '../components/TopAppBar.jsx';
import Slider from '../components/Slider.jsx';
import TopicCard from '../components/TopicCard.jsx';
import { calculateRetrievability, retrievabilityToMSS, getMSSState } from '../lib/fsrs.js';
import './TimeMachine.css';

// Simulated topics
const SIM_TOPICS = [
  { id: 's1', title: 'Algorithm Analysis', subject_type: 'Analytical', stability: 8, difficulty: 5, last_reviewed: new Date().toISOString(), tags: ['DSA'] },
  { id: 's2', title: 'Historical Dates', subject_type: 'Declarative', stability: 3, difficulty: 7, last_reviewed: new Date().toISOString(), tags: ['History'] },
  { id: 's3', title: 'Linear Algebra', subject_type: 'Analytical', stability: 12, difficulty: 6, last_reviewed: new Date().toISOString(), tags: ['Math'] },
  { id: 's4', title: 'Vocabulary', subject_type: 'Declarative', stability: 2, difficulty: 4, last_reviewed: new Date().toISOString(), tags: ['Language'] },
  { id: 's5', title: 'Data Structures', subject_type: 'Analytical', stability: 6, difficulty: 3, last_reviewed: new Date().toISOString(), tags: ['DSA'] },
  { id: 's6', title: 'Geography', subject_type: 'Declarative', stability: 5, difficulty: 5, last_reviewed: new Date().toISOString(), tags: ['Social'] },
];

export default function TimeMachine() {
  const [simDays, setSimDays] = useState(0);

  const simulatedTopics = useMemo(() => {
    return SIM_TOPICS.map(topic => {
      const R = calculateRetrievability(topic.stability, simDays);
      const mss = retrievabilityToMSS(R);
      return { ...topic, mss, state: getMSSState(mss) };
    }).sort((a, b) => a.mss - b.mss);
  }, [simDays]);

  return (
    <div className="time-machine">
      <TopAppBar title="Time Machine" showBack />

      {/* Demo Mode Banner */}
      <div className="time-machine__banner">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
        </svg>
        <span className="label-large">DEMO MODE</span>
        <span className="body-small">All calculations are client-side. No data is saved.</span>
      </div>

      <div className="time-machine__content">
        <div className="time-machine__controls">
          <h2 className="title-large">Simulate Memory Decay</h2>
          <p className="body-medium" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>
            Drag the slider to see how your memory retention changes over time without any reviews.
          </p>
          <Slider
            min={0}
            max={90}
            step={1}
            value={simDays}
            onChange={setSimDays}
            label="Days elapsed"
            discrete
          />
          <div className="time-machine__day-display">
            <span className="display-small">{simDays}</span>
            <span className="title-small" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>day{simDays !== 1 ? 's' : ''} without review</span>
          </div>
        </div>

        <div className="time-machine__grid">
          {simulatedTopics.map((topic, index) => (
            <div
              key={topic.id}
              className="time-machine__card-wrapper"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <TopicCard
                title={topic.title}
                mss={topic.mss}
                subjectType={topic.subject_type}
                tags={topic.tags}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
