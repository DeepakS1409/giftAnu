import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './PromisesSection.css';

const PROMISES = [
  "No matter how many fights we have, I won't intentionally leave this friendship.",
  "Distance or silence won't erase the memories we share.",
  "I'll always wish the best for you.",
  "I'll always be happy to see you succeed.",
  'Thank you for being a part of my life.',
];

function PromiseCard({ text, index }) {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.15 });

  return (
    <div
      ref={ref}
      className={`promise-card glass-panel glass-panel-interactive reveal ${
        isVisible ? 'is-visible' : ''
      }`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="promise-card__num glass-layer-inner">
        <span>0{index + 1}</span>
      </div>
      <p className="promise-card__text">{text}</p>
      <ShieldCheck
        size={20}
        className="promise-card__icon"
        aria-hidden="true"
      />
    </div>
  );
}

export function PromisesSection() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="promises" className="section-container">
      <div
        ref={ref}
        className={`section-heading reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <span className="section-eyebrow">A Few Promises 🫂</span>
        <h2 className="section-title">Things That Will Never Change</h2>
      </div>

      <div className="promises-list">
        {PROMISES.map((promise, index) => (
          <PromiseCard key={index} text={promise} index={index} />
        ))}
      </div>
    </section>
  );
}
