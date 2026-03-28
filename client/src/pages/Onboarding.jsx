/**
 * MEMORIZE — Onboarding / Cognitive Fingerprint Calibration Page
 *
 * [C6] Karpicke & Roediger (2008):
 * Retrieval-based learning calibration — measures user's recall speed
 * for Declarative vs Analytical knowledge to personalise FSRS weights.
 *
 * [M1] Material Design 3.
 */

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button.jsx';
import { CircularProgress } from '../components/ProgressIndicator.jsx';
import './Onboarding.css';

const CALIBRATION_STEPS = [
  {
    type: 'welcome',
    title: 'Welcome to Memorize',
    subtitle: 'Your adaptive memory retention system powered by cognitive science.',
    description: 'Before we begin, we need to understand how your brain learns. This quick calibration creates your unique Cognitive Fingerprint.',
  },
  {
    type: 'declarative',
    title: 'Declarative Memory Test',
    subtitle: 'Facts, dates, and definitions',
    prompt: 'The Treaty of Westphalia was signed in 1648, ending the Thirty Years\' War and establishing the principle of state sovereignty in Europe.',
    question: 'What year was the Treaty of Westphalia signed, and what principle did it establish?',
    baseline_ms: 8000,
  },
  {
    type: 'analytical',
    title: 'Analytical Memory Test',
    subtitle: 'Concepts, patterns, and mental models',
    prompt: 'In a binary search tree, the time complexity of search, insert, and delete operations is O(log n) for balanced trees, but can degrade to O(n) for skewed trees.',
    question: 'What is the search time complexity of a balanced BST vs a skewed BST?',
    baseline_ms: 6000,
  },
  {
    type: 'result',
    title: 'Your Cognitive Fingerprint',
    subtitle: 'Based on your recall performance',
  },
];

export default function Onboarding({ showSnackbar }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState('study'); // study | wait | recall
  const [waitTime, setWaitTime] = useState(15); // Reduced from 60s for demo
  const [recallStart, setRecallStart] = useState(null);
  const [results, setResults] = useState({});
  const timerRef = useRef(null);

  const currentStep = CALIBRATION_STEPS[step];

  // Countdown timer during wait phase
  useEffect(() => {
    if (phase === 'wait' && waitTime > 0) {
      timerRef.current = setTimeout(() => setWaitTime(w => w - 1), 1000);
      return () => clearTimeout(timerRef.current);
    }
    if (phase === 'wait' && waitTime === 0) {
      setPhase('recall');
      setRecallStart(Date.now());
    }
  }, [phase, waitTime]);

  const handleStartWait = () => {
    setPhase('wait');
    setWaitTime(15); // 15 second wait for demo
  };

  const handleRecallComplete = () => {
    const elapsed = Date.now() - recallStart;
    const speedFactor = elapsed / currentStep.baseline_ms;

    setResults(prev => ({ ...prev, [currentStep.type]: { elapsed, speedFactor, baseline: currentStep.baseline_ms } }));
    setPhase('study');
    setStep(s => s + 1);
  };

  const handleSkip = () => {
    setResults(prev => ({ ...prev, [currentStep.type]: { elapsed: currentStep.baseline_ms, speedFactor: 1.0, baseline: currentStep.baseline_ms } }));
    setPhase('study');
    setStep(s => s + 1);
  };

  const handleFinish = () => {
    showSnackbar?.('Cognitive Fingerprint saved! Welcome to Memorize.');
    navigate('/dashboard');
  };

  const renderStepIndicator = () => (
    <div className="onboarding__steps">
      {CALIBRATION_STEPS.map((_, i) => (
        <div key={i} className={`onboarding__step-dot ${i === step ? 'onboarding__step-dot--active' : i < step ? 'onboarding__step-dot--done' : ''}`} />
      ))}
    </div>
  );

  if (currentStep.type === 'welcome') {
    return (
      <div className="onboarding">
        <div className="onboarding__hero">
          {renderStepIndicator()}
          <div className="onboarding__hero-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="var(--md-sys-color-primary)">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
          </div>
          <h1 className="display-small">{currentStep.title}</h1>
          <p className="title-medium" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>{currentStep.subtitle}</p>
          <p className="body-large" style={{ color: 'var(--md-sys-color-on-surface-variant)', maxWidth: 480, textAlign: 'center' }}>{currentStep.description}</p>
          <Button variant="filled" label="Begin Calibration" onClick={() => setStep(1)} />
        </div>
      </div>
    );
  }

  if (currentStep.type === 'result') {
    const decl = results.declarative;
    const anal = results.analytical;
    return (
      <div className="onboarding">
        <div className="onboarding__result">
          {renderStepIndicator()}
          <h1 className="headline-large">{currentStep.title}</h1>
          <p className="body-large" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>{currentStep.subtitle}</p>
          <div className="onboarding__fingerprint">
            <div className="onboarding__fp-card">
              <span className="label-large">Declarative</span>
              <span className="display-small">{decl ? `${(decl.speedFactor).toFixed(2)}×` : '—'}</span>
              <span className="body-small">{decl?.elapsed ? `${(decl.elapsed / 1000).toFixed(1)}s recall time` : 'Skipped'}</span>
            </div>
            <div className="onboarding__fp-card">
              <span className="label-large">Analytical</span>
              <span className="display-small">{anal ? `${(anal.speedFactor).toFixed(2)}×` : '—'}</span>
              <span className="body-small">{anal?.elapsed ? `${(anal.elapsed / 1000).toFixed(1)}s recall time` : 'Skipped'}</span>
            </div>
          </div>
          <p className="body-medium" style={{ color: 'var(--md-sys-color-on-surface-variant)', textAlign: 'center', maxWidth: 400 }}>
            A factor of 1.0× means you match population baseline. Lower = faster learner.
          </p>
          <Button variant="filled" label="Start Using Memorize" onClick={handleFinish} />
        </div>
      </div>
    );
  }

  // Calibration test step (declarative or analytical)
  return (
    <div className="onboarding">
      <div className="onboarding__test">
        {renderStepIndicator()}
        <h1 className="headline-medium">{currentStep.title}</h1>
        <p className="body-large" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>{currentStep.subtitle}</p>

        {phase === 'study' && (
          <div className="onboarding__study">
            <div className="onboarding__study-card">
              <span className="label-large">Study this:</span>
              <p className="body-large">{currentStep.prompt}</p>
            </div>
            <div className="onboarding__study-actions">
              <Button variant="filled" label="I've memorised it" onClick={handleStartWait} />
              <Button variant="text" label="Skip" onClick={handleSkip} />
            </div>
          </div>
        )}

        {phase === 'wait' && (
          <div className="onboarding__wait">
            <CircularProgress value={(1 - waitTime / 15) * 100} size={120} />
            <div className="onboarding__wait-text">
              <span className="display-small">{waitTime}</span>
              <span className="body-large">seconds remaining</span>
            </div>
            <p className="body-medium" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>
              Do something else while you wait... distract your brain!
            </p>
          </div>
        )}

        {phase === 'recall' && (
          <div className="onboarding__recall">
            <div className="onboarding__recall-card">
              <span className="label-large">Recall:</span>
              <p className="title-medium">{currentStep.question}</p>
            </div>
            <div className="onboarding__recall-timer">
              <span className="body-small" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>Timer running...</span>
            </div>
            <div className="onboarding__recall-actions">
              <Button variant="filled" label="I Remember" onClick={handleRecallComplete} />
              <Button variant="text" label="Skip" onClick={handleSkip} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
