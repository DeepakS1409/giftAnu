import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import './WelcomeSection.css';

export function WelcomeSection({ onOpenSurprise, hasEntered }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleClick = () => {
    setIsOpening(true);
    onOpenSurprise();
    setTimeout(() => setIsOpening(false), 1200);
  };

  return (
    <section
      id="welcome"
      className={`welcome-section ${
        hasEntered ? 'welcome-section--entered' : ''
      }`}
    >
      <div className="welcome-card glass-panel">
        <div className="welcome-badge glass-layer-inner">
          <Sparkles size={14} className="welcome-badge__icon" />
          <span>For Someone Truly Special</span>
        </div>

        <h1 className="welcome-title font-serif">Hey, Anushuvetha! ❤️</h1>

        <p className="welcome-lead">
          Someone has made a little world just for you...
        </p>

        <p className="welcome-sub">
          Not every special person needs a reason to be celebrated.
        </p>

        <div className="welcome-cta-wrap">
          <button
            type="button"
            className={`glass-btn welcome-btn ${
              isOpening ? 'welcome-btn--glowing' : ''
            }`}
            onClick={handleClick}
          >
            <span>Open Your Surprise ✨</span>
          </button>
        </div>

        <p className="welcome-footnote">
          Made with a little care and a lot of friendship.
        </p>
      </div>
    </section>
  );
}
