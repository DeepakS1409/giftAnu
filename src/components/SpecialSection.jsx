import React, { useState } from 'react';
import { Gift, Heart, Sparkles, Sun } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './SpecialSection.css';

const SPECIAL_CARDS = [
  {
    id: 'mother',
    icon: Heart,
    title: 'My Second Mother ❤️',
    description:
      'Someone who cares, supports and understands like family.',
    accent: 'lavender',
  },
  {
    id: 'sister',
    icon: Sparkles,
    title: 'My Good Sister 🫂',
    description: 'A bond that goes beyond ordinary friendship.',
    accent: 'pink',
  },
  {
    id: 'support',
    icon: Sun,
    title: 'My Positive Support 🤗',
    description:
      'Even during difficult days, you bring a little positivity.',
    accent: 'lavender',
  },
  {
    id: 'gift',
    icon: Gift,
    title: 'A Precious Gift 🎁',
    description:
      'A beautiful person whom I am genuinely thankful to have in my life.',
    accent: 'pink',
  },
];

export function SpecialSection() {
  const [ref, isVisible] = useScrollReveal();
  const [activeCard, setActiveCard] = useState(null);

  const toggleCard = (id) => {
    setActiveCard((prev) => (prev === id ? null : id));
  };

  return (
    <section id="special" className="section-container">
      <div
        ref={ref}
        className={`reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-heading">
          <span className="section-eyebrow">Why You Are Special ❤️</span>
          <h2 className="section-title">What You Mean To Me</h2>
          <p className="section-subtitle">
            Tap or hover each card to see why this friendship means so much.
          </p>
        </div>

        <div className="special-grid">
          {SPECIAL_CARDS.map((card, index) => {
            const Icon = card.icon;
            const isOpen = activeCard === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => toggleCard(card.id)}
                className={`special-card glass-panel glass-panel-interactive reveal-delay-${
                  index + 1
                } ${isOpen ? 'special-card--active' : ''}`}
                aria-expanded={isOpen}
              >
                <div
                  className={`special-card__icon glass-layer-inner special-card__icon--${card.accent}`}
                >
                  <Icon size={24} />
                </div>

                <h3 className="special-card__title font-serif">{card.title}</h3>

                <p className="special-card__desc">{card.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
