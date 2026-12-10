import React from 'react';
import { Sparkles } from 'lucide-react';
import './LoadingScreen.css';

export function LoadingScreen({ isDone }) {
  return (
    <div
      className={`loading-screen ${isDone ? 'loading-screen--hidden' : ''}`}
      aria-hidden={isDone}
    >
      <div className="loading-orb glass-panel">
        <Sparkles className="loading-icon" size={26} />
        <p className="loading-text font-serif">Preparing something special...</p>
      </div>
    </div>
  );
}
