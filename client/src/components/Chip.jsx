/**
 * MEMORIZE — M3 Chip Component
 * Spec: https://m3.material.io/components/chips/specs
 * Filter, Assist, Input, Suggestion chip variants.
 * [M1] Material Design 3
 */
import React from 'react';
import './Chip.css';

export default function Chip({
  label,
  variant = 'filter', // filter, assist, input, suggestion
  selected = false,
  onClick,
  onRemove,
  icon,
  disabled = false,
  className = '',
}) {
  return (
    <button
      className={`m3-chip m3-chip--${variant} ${selected ? 'm3-chip--selected' : ''} m3-interactive ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {selected && variant === 'filter' && (
        <svg className="m3-chip__check" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
        </svg>
      )}
      {icon && !selected && <span className="m3-chip__icon">{icon}</span>}
      <span className="m3-chip__label">{label}</span>
      {variant === 'input' && onRemove && (
        <button className="m3-chip__remove" onClick={(e) => { e.stopPropagation(); onRemove(); }} aria-label={`Remove ${label}`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
          </svg>
        </button>
      )}
    </button>
  );
}
