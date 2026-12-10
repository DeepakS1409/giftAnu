import React from 'react';
import { Heart, RotateCcw } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './FinalSection.css';

const FINAL_LINES = [
  'Some people enter our lives unexpectedly...',
  'But become impossible to replace.',
  'Some friendships become family.',
  'And some people become precious gifts.',
];

export function FinalSection({ onReplay }) {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.2 });

  return (
    <section id="final" className="final-section">
      <div
        ref={ref}
        className={`final-card glass-panel reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="final-heart-wrap" aria-hidden="true">
          <Heart className="final-heart-icon" size={44} fill="currentColor" />
        </div>

        <div className="final-lines">
          {FINAL_LINES.map((line, index) => (
            <p
              key={index}
              className={`final-line ${isVisible ? 'final-line--show' : ''}`}
              style={{ animationDelay: `${0.18 + index * 0.28}s` }}
            >
              {line}
            </p>
          ))}
        </div>

        <div
          className={`final-closing ${isVisible ? 'final-closing--show' : ''}`}
        >
          <h2 className="final-title font-serif">
            Thank You, Anushuvetha ❤️
          </h2>
          <p className="final-subtitle">
            For being one of the most beautiful parts of my life.
          </p>

          <div className="final-signature-box glass-layer-inner">
            <p className="final-signature font-serif">
              YOUR FOREVER FRIEND 🫂
            </p>
            <p className="final-always">
              Always grateful. Always wishing you happiness.
            </p>
          </div>

          <button
            type="button"
            className="glass-btn final-replay-btn"
            onClick={onReplay}
          >
            <RotateCcw size={17} />
            <span>Experience It Again ✨</span>
          </button>
        </div>
      </div>
    </section>
  );
}
