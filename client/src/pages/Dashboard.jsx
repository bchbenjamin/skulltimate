/**
 * MEMORIZE — Dashboard Page
 * The Intelligent Priority Queue (IPQ) with 4 tabs:
 * Circuit (today's reviews), Brain Map, Timeline, Insights.
 *
 * [C4] FSRS v6 — Topics auto-sorted by retrievability/MSS.
 * [C1][C2][C3] — Blue colour system for cognitive focus.
 * [M1] Material Design 3 components.
 */

import React, { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Tabs from '../components/Tabs.jsx';
import TopicCard from '../components/TopicCard.jsx';
import FAB from '../components/FAB.jsx';
import Chip from '../components/Chip.jsx';
import TextField from '../components/TextField.jsx';
import Button from '../components/Button.jsx';
import Dialog from '../components/Dialog.jsx';
import TopAppBar from '../components/TopAppBar.jsx';
import AIChatPanel from '../components/AIChatPanel.jsx';
import { calculateRetrievability, retrievabilityToMSS, getMSSState, initialStability, initialDifficulty } from '../lib/fsrs.js';
import './Dashboard.css';

// Demo topics for demonstration — in production these come from API
const DEMO_TOPICS = [
  { id: '1', title: 'Binary Trees', subject_type: 'Analytical', stability: 5, difficulty: 4, last_reviewed: new Date(Date.now() - 2 * 86400000).toISOString(), tags: ['DSA', 'Trees'], description: 'Tree traversal, BST operations, balancing' },
  { id: '2', title: 'French Revolution', subject_type: 'Declarative', stability: 3, difficulty: 6, last_reviewed: new Date(Date.now() - 5 * 86400000).toISOString(), tags: ['History'], description: 'Key events, dates, causes, and outcomes' },
  { id: '3', title: 'Calculus: Integration', subject_type: 'Analytical', stability: 10, difficulty: 7, last_reviewed: new Date(Date.now() - 1 * 86400000).toISOString(), tags: ['Math'], description: 'Definite integrals, techniques of integration' },
  { id: '4', title: 'Cell Biology', subject_type: 'Declarative', stability: 2, difficulty: 5, last_reviewed: new Date(Date.now() - 8 * 86400000).toISOString(), tags: ['Biology'], description: 'Cell structure, organelles, mitosis' },
  { id: '5', title: 'Sorting Algorithms', subject_type: 'Analytical', stability: 8, difficulty: 3, last_reviewed: new Date(Date.now() - 0.5 * 86400000).toISOString(), tags: ['DSA', 'Algorithms'], description: 'QuickSort, MergeSort, HeapSort complexity' },
  { id: '6', title: 'World War II Timeline', subject_type: 'Declarative', stability: 1.5, difficulty: 7, last_reviewed: new Date(Date.now() - 10 * 86400000).toISOString(), tags: ['History'], description: 'Key battles, treaties, turning points' },
  { id: '7', title: 'React Hooks', subject_type: 'Analytical', stability: 12, difficulty: 4, last_reviewed: new Date(Date.now() - 3 * 86400000).toISOString(), tags: ['Web Dev', 'React'], description: 'useState, useEffect, useRef, custom hooks' },
  { id: '8', title: 'Organic Chemistry', subject_type: 'Declarative', stability: 4, difficulty: 8, last_reviewed: new Date(Date.now() - 6 * 86400000).toISOString(), tags: ['Chemistry'], description: 'Functional groups, reactions, nomenclature' },
];

const DASHBOARD_TABS = [
  { id: 'circuit', label: 'Circuit' },
  { id: 'brainmap', label: 'Brain Map' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'insights', label: 'Insights' },
];

export default function Dashboard({ showSnackbar }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('circuit');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newTopic, setNewTopic] = useState({ title: '', description: '', subject_type: 'Analytical', tags: '' });
  const [topics, setTopics] = useState(DEMO_TOPICS);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // Calculate current MSS for all topics
  const enrichedTopics = useMemo(() => {
    return topics.map(topic => {
      const elapsed = (Date.now() - new Date(topic.last_reviewed).getTime()) / 86400000;
      const R = calculateRetrievability(topic.stability, elapsed);
      const mss = retrievabilityToMSS(R);
      return { ...topic, mss, retrievability: R, state: getMSSState(mss) };
    });
  }, [topics]);

  // Sort into IPQ buckets
  const buckets = useMemo(() => ({
    critical: enrichedTopics.filter(t => t.state === 'critical').sort((a, b) => a.mss - b.mss),
    decaying: enrichedTopics.filter(t => t.state === 'decaying').sort((a, b) => a.mss - b.mss),
    stable: enrichedTopics.filter(t => t.state === 'stable').sort((a, b) => a.mss - b.mss),
  }), [enrichedTopics]);

  // Filtered topics for Brain Map
  const filteredTopics = useMemo(() => {
    let result = enrichedTopics;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(t => t.title.toLowerCase().includes(q) || t.tags.some(tag => tag.toLowerCase().includes(q)));
    }
    if (selectedFilter !== 'all') {
      result = result.filter(t => t.subject_type === selectedFilter);
    }
    return result;
  }, [enrichedTopics, searchQuery, selectedFilter]);

  const handleAddTopic = () => {
    if (!newTopic.title.trim()) return;
    const topic = {
      id: Date.now().toString(),
      title: newTopic.title,
      description: newTopic.description,
      subject_type: newTopic.subject_type,
      stability: initialStability(3),
      difficulty: initialDifficulty(3),
      last_reviewed: new Date().toISOString(),
      tags: newTopic.tags.split(',').map(t => t.trim()).filter(Boolean),
    };
    setTopics(prev => [...prev, topic]);
    setNewTopic({ title: '', description: '', subject_type: 'Analytical', tags: '' });
    setShowAddDialog(false);
    showSnackbar?.(`Added "${topic.title}" to your brain map`);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('document', file);
    formData.append('userId', 'user-123'); // Demo local user ID

    try {
      const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';
      const res = await fetch(`${BASE}/api/intelligence/parse-pdf`, {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      
      if (data.success && data.topics) {
        const generatedTopics = data.topics.map((t, idx) => ({
          ...t,
          id: `gen-${Date.now()}-${idx}`,
          stability: initialStability(3),
          difficulty: t.difficulty || 5,
          last_reviewed: new Date().toISOString()
        }));
        setTopics(prev => [...prev, ...generatedTopics]);
        setShowAddDialog(false);
        showSnackbar?.(`AI extracted ${data.count} topics from your PDF.`);
      } else {
        showSnackbar?.('Failed to extract topics from PDF.');
      }
    } catch (err) {
      showSnackbar?.('Error connecting to intelligence server.');
    } finally {
      setIsUploading(false);
    }
  };

  const renderCircuit = () => (
    <div className="dashboard__circuit">
      {[
        { key: 'critical', label: 'Critical', subtitle: 'MSS < 25% — Review now!', items: buckets.critical },
        { key: 'decaying', label: 'Decaying', subtitle: 'MSS 25–60% — Fading fast', items: buckets.decaying },
        { key: 'stable', label: 'Stable', subtitle: 'MSS > 60% — Looking good', items: buckets.stable },
      ].map(lane => (
        <section key={lane.key} className={`dashboard__lane dashboard__lane--${lane.key}`}>
          <div className="dashboard__lane-header">
            <h2 className="dashboard__lane-title">{lane.label}</h2>
            <span className="dashboard__lane-count">{lane.items.length}</span>
          </div>
          <p className="dashboard__lane-subtitle">{lane.subtitle}</p>
          {lane.items.length === 0 ? (
            <div className="dashboard__empty-lane">
              <span className="dashboard__empty-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
              </span>
              <span>All clear!</span>
            </div>
          ) : (
            <div className="dashboard__lane-cards">
              {lane.items.map(topic => (
                <TopicCard
                  key={topic.id}
                  title={topic.title}
                  mss={topic.mss}
                  subjectType={topic.subject_type}
                  description={topic.description}
                  tags={topic.tags}
                  lastReviewed={topic.last_reviewed}
                  onClick={() => navigate(`/topic/${topic.id}`)}
                />
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );

  const renderBrainMap = () => (
    <div className="dashboard__brainmap">
      <div className="dashboard__filters">
        <TextField
          label="Search topics..."
          value={searchQuery}
          onChange={setSearchQuery}
          leadingIcon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
            </svg>
          }
        />
        <div className="dashboard__filter-chips">
          <Chip label="All" variant="filter" selected={selectedFilter === 'all'} onClick={() => setSelectedFilter('all')} />
          <Chip label="Analytical" variant="filter" selected={selectedFilter === 'Analytical'} onClick={() => setSelectedFilter('Analytical')} />
          <Chip label="Declarative" variant="filter" selected={selectedFilter === 'Declarative'} onClick={() => setSelectedFilter('Declarative')} />
        </div>
      </div>
      <div className="dashboard__grid">
        {filteredTopics.map(topic => (
          <TopicCard
            key={topic.id}
            title={topic.title}
            mss={topic.mss}
            subjectType={topic.subject_type}
            description={topic.description}
            tags={topic.tags}
            lastReviewed={topic.last_reviewed}
            onClick={() => navigate(`/topic/${topic.id}`)}
          />
        ))}
      </div>
    </div>
  );

  const renderTimeline = () => {
    // Project MSS for next 7 days
    const days = [0, 1, 2, 3, 5, 7];
    return (
      <div className="dashboard__timeline">
        <h2 className="title-large" style={{ marginBottom: 16 }}>Memory Decay Forecast</h2>
        <div className="dashboard__timeline-grid">
          {enrichedTopics.slice(0, 6).map(topic => {
            const baseElapsed = (Date.now() - new Date(topic.last_reviewed).getTime()) / 86400000;
            return (
              <div key={topic.id} className="dashboard__timeline-row">
                <span className="dashboard__timeline-title">{topic.title}</span>
                <div className="dashboard__timeline-bars">
                  {days.map(d => {
                    const futR = calculateRetrievability(topic.stability, baseElapsed + d);
                    const futMSS = retrievabilityToMSS(futR);
                    const state = getMSSState(futMSS);
                    return (
                      <div key={d} className="dashboard__timeline-cell">
                        <div className={`dashboard__timeline-bar mss-bar--${state}`} style={{ height: `${futMSS}%` }}>
                          <span className="dashboard__timeline-val">{futMSS}</span>
                        </div>
                        <span className="dashboard__timeline-day">{d === 0 ? 'Now' : `+${d}d`}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderInsights = () => {
    const totalTopics = enrichedTopics.length;
    const avgMSS = totalTopics > 0 ? Math.round(enrichedTopics.reduce((s, t) => s + t.mss, 0) / totalTopics) : 0;
    const critCount = buckets.critical.length;
    const stableCount = buckets.stable.length;

    return (
      <div className="dashboard__insights">
        <div className="dashboard__insight-cards">
          <div className="dashboard__insight-card">
            <span className="dashboard__insight-value display-small">{totalTopics}</span>
            <span className="dashboard__insight-label label-large">Total Topics</span>
          </div>
          <div className="dashboard__insight-card">
            <span className="dashboard__insight-value display-small">{avgMSS}%</span>
            <span className="dashboard__insight-label label-large">Average MSS</span>
          </div>
          <div className="dashboard__insight-card dashboard__insight-card--critical">
            <span className="dashboard__insight-value display-small">{critCount}</span>
            <span className="dashboard__insight-label label-large">Critical</span>
          </div>
          <div className="dashboard__insight-card dashboard__insight-card--stable">
            <span className="dashboard__insight-value display-small">{stableCount}</span>
            <span className="dashboard__insight-label label-large">Stable</span>
          </div>
        </div>

        {/* Retention distribution bar */}
        <div className="dashboard__distribution">
          <h3 className="title-medium">Retention Distribution</h3>
          <div className="dashboard__dist-bar">
            {totalTopics > 0 && (
              <>
                <div className="dashboard__dist-segment dashboard__dist-segment--critical" style={{ width: `${(critCount / totalTopics) * 100}%` }} />
                <div className="dashboard__dist-segment dashboard__dist-segment--decaying" style={{ width: `${(buckets.decaying.length / totalTopics) * 100}%` }} />
                <div className="dashboard__dist-segment dashboard__dist-segment--stable" style={{ width: `${(stableCount / totalTopics) * 100}%` }} />
              </>
            )}
          </div>
          <div className="dashboard__dist-legend">
            <span className="dashboard__dist-legend-item"><span className="dashboard__dist-dot dashboard__dist-dot--critical" /> Critical ({critCount})</span>
            <span className="dashboard__dist-legend-item"><span className="dashboard__dist-dot dashboard__dist-dot--decaying" /> Decaying ({buckets.decaying.length})</span>
            <span className="dashboard__dist-legend-item"><span className="dashboard__dist-dot dashboard__dist-dot--stable" /> Stable ({stableCount})</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="dashboard">
      <TopAppBar 
        title="Memorize" 
        centerAligned 
        trailingIcons={
          <button className="m3-icon-button" onClick={() => setIsChatOpen(!isChatOpen)} aria-label="Open AI Assistant">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
            </svg>
          </button>
        }
      />

      <Tabs tabs={DASHBOARD_TABS} activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="dashboard__content">
        {activeTab === 'circuit' && renderCircuit()}
        {activeTab === 'brainmap' && renderBrainMap()}
        {activeTab === 'timeline' && renderTimeline()}
        {activeTab === 'insights' && renderInsights()}
      </div>

      <FAB onClick={() => setShowAddDialog(true)} label="Add Topic" />

      <Dialog
        open={showAddDialog}
        onClose={() => setShowAddDialog(false)}
        title="Add New Topic"
        actions={
          <>
            <Button variant="text" label="Cancel" onClick={() => setShowAddDialog(false)} />
            <Button variant="filled" label="Add Manual Topic" onClick={handleAddTopic} />
          </>
        }
      >
        <div className="dashboard__add-form" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div className="dashboard__ai-upload p-4" style={{ backgroundColor: 'var(--md-sys-color-primary-container)', color: 'var(--md-sys-color-on-primary-container)', borderRadius: '12px', padding: '16px' }}>
            <h3 className="title-medium" style={{ marginBottom: '8px' }}>Auto-Extract via AI</h3>
            <p className="body-medium" style={{ marginBottom: '16px' }}>Upload a PDF of your lecture notes, and Gemini will automatically structure and categorize them.</p>
            <input type="file" accept="application/pdf" id="pdf-upload" style={{ display: 'none' }} onChange={handleFileUpload} />
            <Button 
              variant="outlined" 
              label={isUploading ? "AI Parsing..." : "Upload PDF Note"} 
              disabled={isUploading}
              onClick={() => document.getElementById('pdf-upload').click()} 
              style={{ background: 'var(--md-sys-color-surface)' }}
            />
          </div>

          <div style={{ textAlign: 'center', margin: '8px 0', color: 'var(--md-sys-color-on-surface-variant)' }}>— OR MANUAL ENTRY —</div>

          <TextField label="Topic title" value={newTopic.title} onChange={(v) => setNewTopic(p => ({ ...p, title: v }))} />
          <TextField label="Description (optional)" value={newTopic.description} onChange={(v) => setNewTopic(p => ({ ...p, description: v }))} multiline />
          <div className="dashboard__add-type">
            <label className="label-large">Subject Type</label>
            <div className="dashboard__add-type-chips" style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
              <Chip label="Analytical" variant="filter" selected={newTopic.subject_type === 'Analytical'} onClick={() => setNewTopic(p => ({ ...p, subject_type: 'Analytical' }))} />
              <Chip label="Declarative" variant="filter" selected={newTopic.subject_type === 'Declarative'} onClick={() => setNewTopic(p => ({ ...p, subject_type: 'Declarative' }))} />
            </div>
          </div>
          <TextField label="Tags (comma-separated)" value={newTopic.tags} onChange={(v) => setNewTopic(p => ({ ...p, tags: v }))} />
        </div>
      </Dialog>
      
      <AIChatPanel isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} contextTopics={enrichedTopics} />
    </div>
  );
}
