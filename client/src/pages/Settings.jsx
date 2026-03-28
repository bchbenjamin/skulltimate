/**
 * MEMORIZE — Settings Page
 * [M1] Material Design 3 — M3 List with Section Dividers, Switches.
 */

import React from 'react';
import TopAppBar from '../components/TopAppBar.jsx';
import Switch from '../components/Switch.jsx';
import Slider from '../components/Slider.jsx';
import Button from '../components/Button.jsx';
import './Settings.css';

export default function Settings({ theme, setTheme }) {
  const [notifications, setNotifications] = React.useState(true);
  const [targetRetention, setTargetRetention] = React.useState(90);

  return (
    <div className="settings">
      <TopAppBar title="Settings" />

      <div className="settings__content">
        {/* Appearance */}
        <section className="settings__section">
          <h2 className="settings__section-title title-small">Appearance</h2>
          <div className="settings__item">
            <div className="settings__item-text">
              <span className="body-large">Theme</span>
              <span className="body-small settings__item-subtitle">Choose your preferred colour mode</span>
            </div>
            <div className="settings__theme-buttons">
              {['light', 'dark', 'system'].map(t => (
                <button
                  key={t}
                  className={`settings__theme-btn m3-interactive ${theme === t ? 'settings__theme-btn--active' : ''}`}
                  onClick={() => setTheme(t)}
                >
                  {t === 'light' ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0 .39-.39.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0 .39-.39.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41.39.39 1.03.39 1.41 0l1.06-1.06zM7.05 18.36c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41.39.39 1.03.39 1.41 0l1.06-1.06z"/></svg>
                  ) : t === 'dark' ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-3.03 0-5.5-2.47-5.5-5.5 0-1.82.89-3.42 2.26-4.4C12.92 3.04 12.46 3 12 3z"/></svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20 3H4c-1.11 0-2 .89-2 2v10c0 1.11.89 2 2 2h6v2H8v2h8v-2h-2v-2h6c1.11 0 2-.89 2-2V5c0-1.11-.89-2-2-2zm0 12H4V5h16v10z"/></svg>
                  )}
                  <span className="label-medium">{t.charAt(0).toUpperCase() + t.slice(1)}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <div className="settings__divider" />

        {/* Notifications */}
        <section className="settings__section">
          <h2 className="settings__section-title title-small">Notifications</h2>
          <Switch
            label="Enable ghost alerts"
            checked={notifications}
            onChange={setNotifications}
          />
        </section>

        <div className="settings__divider" />

        {/* Algorithm */}
        <section className="settings__section">
          <h2 className="settings__section-title title-small">Algorithm</h2>
          <div className="settings__item">
            <div className="settings__item-text">
              <span className="body-large">Target Retention</span>
              <span className="body-small settings__item-subtitle">Desired recall probability when a review is due (70–99%)</span>
            </div>
            <Slider
              min={70}
              max={99}
              step={1}
              value={targetRetention}
              onChange={setTargetRetention}
              showValue
            />
          </div>
        </section>

        <div className="settings__divider" />

        {/* Calibration */}
        <section className="settings__section">
          <h2 className="settings__section-title title-small">Cognitive Fingerprint</h2>
          <div className="settings__item">
            <div className="settings__item-text">
              <span className="body-large">Re-calibrate</span>
              <span className="body-small settings__item-subtitle">Run the cognitive fingerprint test again to update your learning speed profile</span>
            </div>
            <Button variant="outlined" label="Start Calibration" onClick={() => window.location.href = '/onboarding'} />
          </div>
        </section>

        <div className="settings__divider" />

        {/* Data */}
        <section className="settings__section">
          <h2 className="settings__section-title title-small">Data</h2>
          <div className="settings__item">
            <div className="settings__item-text">
              <span className="body-large">Export Data</span>
              <span className="body-small settings__item-subtitle">Download all your topics and review history as JSON</span>
            </div>
            <Button variant="outlined" label="Export" onClick={() => {}} />
          </div>
        </section>

        <div className="settings__divider" />

        {/* Account */}
        <section className="settings__section">
          <h2 className="settings__section-title title-small">Account</h2>
          <div className="settings__item">
            <Button variant="text" label="Delete Account" className="settings__danger-btn" onClick={() => {}} />
          </div>
        </section>
      </div>
    </div>
  );
}
