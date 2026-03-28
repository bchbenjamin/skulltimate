import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Onboarding from './pages/Onboarding.jsx';
import Dashboard from './pages/Dashboard.jsx';
import TopicDetail from './pages/TopicDetail.jsx';
import TimeMachine from './pages/TimeMachine.jsx';
import Settings from './pages/Settings.jsx';
import Auth from './pages/Auth.jsx';
import NavigationRail from './components/NavigationRail.jsx';
import NavigationBar from './components/NavigationBar.jsx';
import Snackbar from './components/Snackbar.jsx';
import './App.css';

/**
 * MEMORIZE — Adaptive Memory Retention System
 * Root application component with theme management and routing.
 *
 * Research mandate: [C1][C2][C3] — Blue colour system for cognitive focus.
 * Algorithm: FSRS v6 [C4][C5][C6] — Three-component memory model.
 */

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('memorize-theme') || 'system';
  });
  const [snackbar, setSnackbar] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 840);

  // Theme management
  useEffect(() => {
    const resolvedTheme = theme === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : theme;
    document.documentElement.setAttribute('data-theme', resolvedTheme);
    localStorage.setItem('memorize-theme', theme);
  }, [theme]);

  // System theme listener
  useEffect(() => {
    if (theme !== 'system') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => {
      document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [theme]);

  // Responsive breakpoint
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 840);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  const showSnackbar = (message, action) => {
    setSnackbar({ message, action });
    setTimeout(() => setSnackbar(null), 4000);
  };

  return (
    <div className="app-layout">
      {!isMobile && <NavigationRail />}

      <main className="app-content">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Auth showSnackbar={showSnackbar} />} />
          <Route path="/authorize" element={<Auth showSnackbar={showSnackbar} />} />
          <Route path="/onboarding" element={<Onboarding showSnackbar={showSnackbar} />} />
          <Route path="/dashboard" element={<Dashboard showSnackbar={showSnackbar} />} />
          <Route path="/topic/:id" element={<TopicDetail showSnackbar={showSnackbar} />} />
          <Route path="/time-machine" element={<TimeMachine />} />
          <Route path="/settings" element={<Settings theme={theme} setTheme={setTheme} />} />
        </Routes>
      </main>

      {isMobile && <NavigationBar />}

      {snackbar && (
        <Snackbar
          message={snackbar.message}
          action={snackbar.action}
          onDismiss={() => setSnackbar(null)}
        />
      )}
    </div>
  );
}
