/**
 * MEMORIZE — M3 Dialog Component
 * Spec: https://m3.material.io/components/dialogs/specs
 * Basic dialog with scrim backdrop.
 * [M1] Material Design 3
 */
import React, { useEffect, useRef } from 'react';
import './Dialog.css';

export default function Dialog({ open, onClose, title, children, actions, fullScreen = false }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape' && open) onClose?.(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="m3-dialog-scrim" onClick={onClose}>
      <div
        ref={dialogRef}
        className={`m3-dialog ${fullScreen ? 'm3-dialog--fullscreen' : ''}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
      >
        {title && <h2 id="dialog-title" className="m3-dialog__title">{title}</h2>}
        <div className="m3-dialog__content">{children}</div>
        {actions && <div className="m3-dialog__actions">{actions}</div>}
      </div>
    </div>
  );
}
