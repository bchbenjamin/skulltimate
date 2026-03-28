/**
 * MEMORIZE — M3 FAB (Floating Action Button)
 * Spec: https://m3.material.io/components/floating-action-button/specs
 * Large FAB — "Quick Add" trigger, fixed bottom-right.
 * [M1] Material Design 3
 */

import React from 'react';
import './FAB.css';

export default function FAB({ onClick, label = 'Add Topic', className = '' }) {
  return (
    <button
      className={`m3-fab m3-interactive m3-ripple ${className}`}
      onClick={onClick}
      aria-label={label}
      title={label}
    >
      <svg className="m3-fab__icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
      </svg>
      <span className="m3-fab__label">{label}</span>
    </button>
  );
}
