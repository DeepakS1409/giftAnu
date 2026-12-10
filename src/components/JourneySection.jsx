import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './JourneySection.css';

const STAGES = [
  {
    step: '01',
    title: 'A New Beginning',
    text: 'An unexpected friendship that slowly became special.',
  },
  {
    step: '02',
    title: 'Little Fights',
    text: 'Not every day was perfect, but every moment became part of our story.',
  },
  {
    step: '03',
    title: 'The Long Silence',
    text: 'Sometimes misunderstandings create distance, even between people who care.',
  },
  {
    step: '04',
    title: 'The Reunion',
    text: 'One conversation can bring back something truly precious.',
  },
  {
    step: '05',
    title: 'Still Special',
    text: 'After everything, the friendship remains something worth protecting.',
  },
];

function TimelineItem({ stage, index }) {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.2 });
  const [focused, setFocused] = useState(false);

  return (
    <div
      ref={ref}
      className={`timeline-item reveal ${isVisible ? 'is-visible' : ''} ${
        focused ? 'timeline-item--focused' : ''
      }`}
      style={{ transitionDelay: `${index * 0.08}s` }}
    >
      <div className="timeline-node" aria-hidden="true">
        <span>{stage.step}</span>
      </div>

      <button
        type="button"
        className="timeline-card glass-panel glass-panel-interactive"
        onClick={() => setFocused((f) => !f)}
      >
        <div className="timeline-card__header">
          <span className="timeline-card__step">{stage.step}</span>
          <h3 className="timeline-card__title font-serif">{stage.title}</h3>
        </div>
        <p className="timeline-card__text">{stage.text}</p>
      </button>
    </div>
  );
}

export function JourneySection() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="journey" className="section-container">
      <div
        ref={ref}
        className={`section-heading reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <span className="section-eyebrow">Our Friendship Journey</span>
        <h2 className="section-title">Every Friendship Has A Story...</h2>
      </div>

      <div className="timeline">
        <div className="timeline-line" aria-hidden="true" />
        {STAGES.map((stage, index) => (
          <TimelineItem key={stage.step} stage={stage} index={index} />
        ))}
      </div>
    </section>
  );
}
