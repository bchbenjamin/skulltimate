import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import TopAppBar from '../components/TopAppBar.jsx';
import TextField from '../components/TextField.jsx';
import Button from '../components/Button.jsx';
import './Auth.css';

export default function Auth({ showSnackbar }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const redirectUri = searchParams.get('redirect_uri');
  const clientId = searchParams.get('client_id');

  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'authorize'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [telegramId, setTelegramId] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      if (redirectUri && clientId) {
        setMode('authorize');
      } else {
        navigate('/dashboard');
      }
    }
  }, [redirectUri, clientId, navigate]);

  const handleAuth = async (e) => {
    e.preventDefault();
    if (!email || !password) return;
    setIsLoading(true);
    
    try {
      const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const res = await fetch(`${BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email, 
          password, 
          telegram_chat_id: mode === 'register' ? telegramId : undefined 
        })
      });
      const data = await res.json();
      
      if (data.token) {
        localStorage.setItem('token', data.token);
        if (redirectUri && clientId) {
          setMode('authorize');
        } else {
          navigate('/dashboard');
        }
      } else {
        showSnackbar?.(data.error || 'Authentication failed');
      }
    } catch (err) {
      showSnackbar?.('Network error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleApprove = async () => {
    setIsLoading(true);
    try {
      const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';
      const token = localStorage.getItem('token');
      const res = await fetch(`${BASE}/api/auth/sso/approve`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ redirect_uri: redirectUri, client_id: clientId })
      });
      const data = await res.json();
      if (data.code) {
        // Build redirect URL
        const url = new URL(data.redirect_uri);
        url.searchParams.append('code', data.code);
        window.location.href = url.toString();
      } else {
        showSnackbar?.('Authorization failed');
      }
    } catch (err) {
      showSnackbar?.('Network error during authorization');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <TopAppBar title="Memorize" centerAligned />
      <div className="auth-page__content">
        <div className="auth-card">
          {mode === 'authorize' ? (
            <div className="auth-authorize">
              <span className="auth-icon-wrapper">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 2.18l7.3 3.23v4.59c0 4.54-2.82 8.79-7.3 10-4.48-1.21-7.3-5.46-7.3-10V6.41l7.3-3.23zm3.74 5.92L11 13.8l-2.74-2.74-1.42 1.41 4.16 4.16 6.16-6.16-1.42-1.41z"/></svg>
              </span>
              <h1 className="headline-small">Authorization Request</h1>
              <p className="body-large">An external application (<strong>{clientId}</strong>) is requesting access to your Memorize Brain Map.</p>
              <div className="auth-actions">
                <Button variant="outlined" label="Cancel" onClick={() => navigate('/dashboard')} disabled={isLoading} />
                <Button variant="filled" label={isLoading ? "Approving..." : "Approve Access"} onClick={handleApprove} disabled={isLoading} />
              </div>
            </div>
          ) : (
            <form className="auth-form" onSubmit={handleAuth}>
              <h1 className="headline-small">{mode === 'login' ? 'Sign In' : 'Create Account'}</h1>
              <p className="body-medium">To sync your memory everywhere.</p>
              
              <TextField label="Email" type="email" value={email} onChange={setEmail} />
              <TextField label="Password" type="password" value={password} onChange={setPassword} />
              
              {mode === 'register' && (
                <TextField label="Telegram ID (optional)" value={telegramId} onChange={setTelegramId} helperText="For Telegram Bot syncing" />
              )}
              
              <div style={{ marginTop: '8px' }}>
                <Button type="submit" variant="filled" label={isLoading ? "Processing..." : (mode === 'login' ? 'Login' : 'Register')} fullWidth disabled={isLoading || !email || !password} />
              </div>
              
              <p className="auth-switch body-medium">
                {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
                <button type="button" className="m3-interactive" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
                  {mode === 'login' ? 'Register' : 'Login'}
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
