/**
 * MEMORIZE — M3 Switch Component
 * Spec: https://m3.material.io/components/switch/specs
 * Used for theme toggle, notification toggle.
 * [M1] Material Design 3
 */
import React from 'react';
import './Switch.css';

export default function Switch({ checked = false, onChange, disabled = false, label, id }) {
  const switchId = id || `switch-${Math.random().toString(36).slice(2)}`;
  return (
    <div className="m3-switch-wrapper">
      {label && <label htmlFor={switchId} className="m3-switch-label">{label}</label>}
      <button
        id={switchId}
        role="switch"
        aria-checked={checked}
        aria-label={label}
        className={`m3-switch ${checked ? 'm3-switch--checked' : ''} ${disabled ? 'm3-switch--disabled' : ''}`}
        onClick={() => !disabled && onChange?.(!checked)}
        disabled={disabled}
      >
        <span className="m3-switch__track">
          <span className="m3-switch__handle">
            {checked && (
              <svg className="m3-switch__icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
              </svg>
            )}
          </span>
        </span>
      </button>
    </div>
  );
}
