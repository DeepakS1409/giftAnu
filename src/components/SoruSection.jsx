import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './SoruSection.css';

export function SoruSection() {
  const [ref, isVisible] = useScrollReveal();
  const [revealed, setRevealed] = useState(false);

  return (
    <section id="soru" className="section-container">
      <div
        ref={ref}
        className={`reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-heading">
          <span className="section-eyebrow">Anu&apos;s Soru Corner 🍚😂</span>
          <h2 className="section-title">
            One Very Important Thing About Anu...
          </h2>
        </div>

        <div className="soru-card glass-panel">
          {/* Cute glowing stars */}
          <span className="soru-star soru-star--1" aria-hidden="true">
            ✦
          </span>
          <span className="soru-star soru-star--2" aria-hidden="true">
            ✦
          </span>
          <span className="soru-star soru-star--3" aria-hidden="true">
            ✦
          </span>

          {/* Custom CSS/SVG Rice Bowl Illustration */}
          <div className="soru-bowl-wrap" aria-hidden="true">
            <div className="soru-steam soru-steam--1" />
            <div className="soru-steam soru-steam--2" />
            <div className="soru-steam soru-steam--3" />

            <span className="soru-grain soru-grain--1" />
            <span className="soru-grain soru-grain--2" />
            <span className="soru-grain soru-grain--3" />

            <svg
              className="soru-bowl-svg"
              viewBox="0 0 180 140"
              width="168"
              height="130"
            >
              <defs>
                <linearGradient id="bowlGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="rgba(191,162,255,0.65)" />
                  <stop offset="100%" stopColor="rgba(245,185,219,0.45)" />
                </linearGradient>
                <linearGradient id="riceGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#E6DCFF" />
                </linearGradient>
              </defs>

              {/* Fluffy rice mound */}
              <path
                d="M34 72 C36 38, 66 26, 90 26 C114 26, 144 38, 146 72 Z"
                fill="url(#riceGrad)"
              />
              {/* Subtle rice grain details */}
              <ellipse cx="72" cy="48" rx="4" ry="2" fill="#D4C5FF" transform="rotate(-18 72 48)" />
              <ellipse cx="96" cy="41" rx="4" ry="2" fill="#D4C5FF" transform="rotate(14 96 41)" />
              <ellipse cx="114" cy="54" rx="4" ry="2" fill="#D4C5FF" transform="rotate(-12 114 54)" />
              <ellipse cx="84" cy="60" rx="4" ry="2" fill="#D4C5FF" transform="rotate(20 84 60)" />

              {/* Chopsticks */}
              <line x1="112" y1="45" x2="162" y2="18" stroke="#F5B9DB" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="118" y1="53" x2="166" y2="30" stroke="#BFA2FF" strokeWidth="3.5" strokeLinecap="round" />

              {/* Glassy Bowl */}
              <path
                d="M24 72 L156 72 C152 104, 128 122, 90 122 C52 122, 28 104, 24 72 Z"
                fill="url(#bowlGrad)"
                stroke="rgba(255,255,255,0.55)"
                strokeWidth="2"
              />
              {/* Bowl rim highlight */}
              <path
                d="M32 76 L148 76"
                stroke="rgba(255,255,255,0.4)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Bowl base */}
              <rect
                x="68"
                y="120"
                width="44"
                height="8"
                rx="4"
                fill="rgba(255,255,255,0.35)"
              />
            </svg>
          </div>

          <p className="soru-question font-serif">
            &ldquo;Unakku friendship mukkiyama... illa SORU mukkiyama? 😂&rdquo;
          </p>

          {!revealed ? (
            <button
              type="button"
              className="glass-btn soru-btn"
              onClick={() => setRevealed(true)}
            >
              <Sparkles size={17} />
              <span>Reveal The Answer 🍚</span>
            </button>
          ) : (
            <div className="soru-answer glass-layer-inner">
              <p className="soru-answer__line1">
                Okay Okay... SORU is always special! 😂
              </p>
              <p className="soru-answer__line2 font-serif">
                But nee enakku adhukum mela special, Anu! ❤️
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
