/**
 * MEMORIZE — M3 Progress Indicator Component
 * Spec: https://m3.material.io/components/progress-indicators/specs
 * Linear + Circular variants.
 * [M1] Material Design 3
 */
import React from 'react';
import './ProgressIndicator.css';

export function LinearProgress({ value, indeterminate = false, className = '' }) {
  return (
    <div className={`m3-linear-progress ${indeterminate ? 'm3-linear-progress--indeterminate' : ''} ${className}`} role="progressbar" aria-valuenow={indeterminate ? undefined : value} aria-valuemin="0" aria-valuemax="100">
      <div className="m3-linear-progress__track">
        <div className="m3-linear-progress__indicator" style={indeterminate ? {} : { width: `${value}%` }} />
      </div>
    </div>
  );
}

export function CircularProgress({ value, size = 48, indeterminate = false, className = '' }) {
  const strokeWidth = 4;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = indeterminate ? 0 : circumference - (value / 100) * circumference;

  return (
    <div className={`m3-circular-progress ${indeterminate ? 'm3-circular-progress--indeterminate' : ''} ${className}`} role="progressbar" aria-valuenow={indeterminate ? undefined : value} style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} className="m3-circular-progress__svg">
        <circle className="m3-circular-progress__track" cx={size / 2} cy={size / 2} r={radius} strokeWidth={strokeWidth} />
        <circle className="m3-circular-progress__indicator" cx={size / 2} cy={size / 2} r={radius} strokeWidth={strokeWidth} strokeDasharray={circumference} strokeDashoffset={offset} />
      </svg>
    </div>
  );
}
