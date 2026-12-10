import React from 'react';
import { ArrowUp, Volume2, VolumeX } from 'lucide-react';
import './FloatingControls.css';

const SECTION_LABELS = [
  { id: 'welcome', label: 'Welcome' },
  { id: 'memory', label: 'Memory' },
  { id: 'special', label: 'Special' },
  { id: 'journey', label: 'Journey' },
  { id: 'letter', label: 'Letter' },
  { id: 'soru', label: 'Soru' },
  { id: 'promises', label: 'Promises' },
  { id: 'final', label: 'Forever' },
];

export function FloatingControls({
  audioOn,
  onToggleAudio,
  showScrollTop,
  activeSection,
  hasEntered,
}) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top-right sound toggle */}
      <div className="floating-top-bar">
        <button
          type="button"
          className={`floating-pill glass-panel ${
            audioOn ? 'floating-pill--active' : ''
          }`}
          onClick={onToggleAudio}
          aria-label={audioOn ? 'Mute ambient music' : 'Play ambient music'}
          title={audioOn ? 'Mute ambient music' : 'Play gentle ambient music'}
        >
          {audioOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
          <span className="floating-pill__text">
            {audioOn ? 'Sound On' : 'Sound Off'}
          </span>
        </button>
      </div>

      {/* Minimal progress indicator */}
      {hasEntered && (
        <nav
          className="progress-nav glass-panel"
          aria-label="Section progress"
        >
          {SECTION_LABELS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              className={`progress-dot ${
                activeSection === sec.id ? 'progress-dot--active' : ''
              }`}
              aria-label={`Jump to ${sec.label}`}
              title={sec.label}
            />
          ))}
        </nav>
      )}

      {/* Scroll to top control */}
      {showScrollTop && (
        <button
          type="button"
          className="scroll-top-btn glass-panel"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Back to top"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </>
  );
}
