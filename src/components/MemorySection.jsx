import React, { useState } from 'react';
import { Camera, HeartHandshake } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './MemorySection.css';

const PHOTO_CANDIDATES = [
  '/memory.jpeg',
  '/memory.jpg',
  '/memory.png',
  '/memory.webp',
];

export function MemorySection() {
  const [ref, isVisible] = useScrollReveal();
  const [candidateIdx, setCandidateIdx] = useState(0);
  const [imgStatus, setImgStatus] = useState('loading');

  const handleError = () => {
    if (candidateIdx < PHOTO_CANDIDATES.length - 1) {
      setCandidateIdx((idx) => idx + 1);
    } else {
      setImgStatus('missing');
    }
  };

  return (
    <section id="memory" className="section-container memory-section">
      <div
        ref={ref}
        className={`reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-heading">
          <span className="section-eyebrow">Our Little Memory 📸</span>
          <h2 className="section-title">One Picture. A Thousand Feelings.</h2>
          <p className="section-subtitle">
            Sometimes, one photograph is enough to remind us how special a
            person is.
          </p>
        </div>

        <div className="memory-frame glass-panel glass-panel-interactive">
          <div className="memory-frame__inner glass-layer-inner">
            <img
              src={PHOTO_CANDIDATES[candidateIdx]}
              alt="A cherished friendship memory"
              loading="lazy"
              className={`memory-photo ${
                imgStatus === 'loaded' ? 'memory-photo--visible' : ''
              }`}
              onLoad={() => setImgStatus('loaded')}
              onError={handleError}
            />

            {imgStatus === 'missing' && (
              <div className="memory-placeholder">
                <div className="memory-placeholder__icon glass-layer-inner">
                  <Camera size={28} />
                </div>
                <p className="memory-placeholder__title font-serif">
                  Your Cherished Photograph Goes Here
                </p>
                <p className="memory-placeholder__hint">
                  Place the original photo at <code>public/memory.jpeg</code>{' '}
                  (or <code>public/memory.jpg</code>) so it appears inside this
                  glass frame untouched.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="memory-caption glass-layer-inner">
          <h2 className="font-serif">
            <HeartHandshake size={18} className="memory-caption__icon" />
            <span>A Bond Beyond Words</span>
          </h2>
          <p>
            Some people are not related by blood, but become family by heart.
          </p>
        </div>
      </div>
    </section>
  );
}
