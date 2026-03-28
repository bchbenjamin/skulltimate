/**
 * MEMORIZE — M3 Top App Bar Component
 * Spec: https://m3.material.io/components/top-app-bar/specs
 * Center-aligned + Small variant, scroll elevation.
 * [M1] Material Design 3
 */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './TopAppBar.css';

export default function TopAppBar({
  title,
  showBack = false,
  actions,
  centerAligned = false,
  className = '',
}) {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 0);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header className={`m3-top-app-bar ${scrolled ? 'm3-top-app-bar--scrolled' : ''} ${centerAligned ? 'm3-top-app-bar--center' : ''} ${className}`}>
      <div className="m3-top-app-bar__leading">
        {showBack && (
          <button className="m3-top-app-bar__nav-icon m3-interactive" onClick={() => navigate(-1)} aria-label="Go back">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
            </svg>
          </button>
        )}
      </div>
      <h1 className="m3-top-app-bar__title">{title}</h1>
      {actions && <div className="m3-top-app-bar__actions">{actions}</div>}
    </header>
  );
}
