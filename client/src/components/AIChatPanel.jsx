import React, { useState, useEffect, useRef } from 'react';
import './AIChatPanel.css';

export default function AIChatPanel({ isOpen, onClose, contextTopics }) {
  const [messages, setMessages] = useState([{ role: 'ai', text: 'Hello! I am Memorize AI. How can I help you study today?' }]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setIsTyping(true);

    try {
      const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';
      const res = await fetch(`${BASE}/api/intelligence/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, contextTopics })
      });
      
      const data = await res.json();
      if (data.reply) {
        setMessages(prev => [...prev, { role: 'ai', text: data.reply }]);
      } else {
        setMessages(prev => [...prev, { role: 'system', text: 'Sorry, I encountered an error.' }]);
      }
    } catch (err) {
      setMessages(prev => [...prev, { role: 'system', text: 'Network error communicating with AI.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="ai-chat-panel fade-enter-active">
      <div className="ai-chat-panel__header">
        <h2 className="title-medium">Memorize Assistant</h2>
        <button className="m3-interactive ai-chat-panel__close" onClick={onClose} aria-label="Close Chat">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
          </svg>
        </button>
      </div>
      
      <div className="ai-chat-panel__messages">
        {messages.map((msg, i) => (
          <div key={i} className={`ai-chat-bubble ai-chat-bubble--${msg.role}`}>
            <p className="body-medium">{msg.text}</p>
          </div>
        ))}
        {isTyping && (
          <div className="ai-chat-bubble ai-chat-bubble--ai ai-chat-bubble--typing">
            <span className="dot"></span><span className="dot"></span><span className="dot"></span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="ai-chat-panel__input-area" onSubmit={handleSend}>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question..."
          className="body-medium"
        />
        <button type="submit" disabled={!input.trim()} className="m3-interactive">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
          </svg>
        </button>
      </form>
    </div>
  );
}
