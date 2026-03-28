/**
 * MEMORIZE — M3 Button Component
 * Spec: https://m3.material.io/components/buttons/specs
 *
 * Variants: filled, outlined, text, tonal, elevated
 * States: enabled, hovered, focused, pressed, disabled
 * [M1] Material Design 3
 */

import React from 'react';
import './Button.css';

export default function Button({
  variant = 'filled',
  label,
  icon,
  disabled = false,
  onClick,
  type = 'button',
  className = '',
  fullWidth = false,
  ...props
}) {
  return (
    <button
      type={type}
      className={`m3-button m3-button--${variant} m3-interactive m3-ripple ${fullWidth ? 'm3-button--full-width' : ''} ${className}`}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {icon && <span className="m3-button__icon">{icon}</span>}
      <span className="m3-button__label">{label}</span>
    </button>
  );
}
