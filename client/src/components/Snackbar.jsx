/**
 * MEMORIZE — M3 Snackbar Component
 * Spec: https://m3.material.io/components/snackbar/specs
 * Bottom-center, auto-dismiss after 4s.
 * [M1] Material Design 3
 */

import React, { useEffect, useState } from 'react';
import './Snackbar.css';

export default function Snackbar({ message, action, onDismiss, duration = 4000 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onDismiss, 300);
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onDismiss]);

  return (
    <div className={`m3-snackbar ${visible ? 'm3-snackbar--visible' : ''}`} role="alert">
      <span className="m3-snackbar__text">{message}</span>
      {action && (
        <button className="m3-snackbar__action" onClick={action.onClick}>
          {action.label}
        </button>
      )}
      <button className="m3-snackbar__dismiss" onClick={() => { setVisible(false); setTimeout(onDismiss, 300); }} aria-label="Dismiss">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
        </svg>
      </button>
    </div>
  );
}
