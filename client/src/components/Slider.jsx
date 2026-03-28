/**
 * MEMORIZE — M3 Slider Component
 * Spec: https://m3.material.io/components/sliders/specs
 * Continuous + discrete slider with value label bubble.
 * Used for Time Machine and target retention controls.
 * [M1] Material Design 3
 */
import React, { useState } from 'react';
import './Slider.css';

export default function Slider({
  min = 0,
  max = 100,
  value = 50,
  step = 1,
  onChange,
  label,
  showValue = true,
  discrete = false,
  className = '',
}) {
  const [isDragging, setIsDragging] = useState(false);
  const percent = ((value - min) / (max - min)) * 100;

  return (
    <div className={`m3-slider ${discrete ? 'm3-slider--discrete' : ''} ${className}`}>
      {label && <label className="m3-slider__label">{label}</label>}
      <div className="m3-slider__container">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          className="m3-slider__input"
          onChange={(e) => onChange?.(Number(e.target.value))}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          style={{ '--slider-percent': `${percent}%` }}
        />
        {showValue && isDragging && (
          <div
            className="m3-slider__value-label"
            style={{ left: `${percent}%` }}
          >
            {value}
          </div>
        )}
      </div>
      {showValue && (
        <span className="m3-slider__value">{value}</span>
      )}
    </div>
  );
}
