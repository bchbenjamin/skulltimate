/**
 * MEMORIZE — M3 Tabs Component
 * Spec: https://m3.material.io/components/tabs/specs
 * Primary tabs with active indicator animation.
 * [M1] Material Design 3
 */
import React, { useState, useRef, useEffect } from 'react';
import './Tabs.css';

export default function Tabs({ tabs, activeTab, onTabChange, className = '' }) {
  const [indicatorStyle, setIndicatorStyle] = useState({});
  const tabRefs = useRef([]);

  useEffect(() => {
    const activeIndex = tabs.findIndex(t => t.id === activeTab);
    const el = tabRefs.current[activeIndex];
    if (el) {
      setIndicatorStyle({
        left: el.offsetLeft,
        width: el.offsetWidth,
      });
    }
  }, [activeTab, tabs]);

  return (
    <div className={`m3-tabs ${className}`} role="tablist">
      {tabs.map((tab, index) => (
        <button
          key={tab.id}
          ref={el => tabRefs.current[index] = el}
          role="tab"
          aria-selected={activeTab === tab.id}
          className={`m3-tab m3-interactive ${activeTab === tab.id ? 'm3-tab--active' : ''}`}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.icon && <span className="m3-tab__icon">{tab.icon}</span>}
          <span className="m3-tab__label">{tab.label}</span>
        </button>
      ))}
      <div
        className="m3-tabs__indicator"
        style={{
          left: indicatorStyle.left,
          width: indicatorStyle.width,
        }}
      />
    </div>
  );
}
