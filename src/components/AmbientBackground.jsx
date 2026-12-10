import React, { useMemo } from 'react';
import './AmbientBackground.css';

export function AmbientBackground({ lit }) {
  const stars = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 11) % 98}%`,
        top: `${(i * 53 + 7) % 96}%`,
        size: (i % 3) + 1.5,
        delay: `${(i % 7) * 0.8}s`,
        duration: `${3.5 + (i % 4) * 1.1}s`,
      })),
    []
  );

  const hearts = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => ({
        id: i,
        left: `${10 + i * 13}%`,
        delay: `${i * 2.6}s`,
        duration: `${16 + (i % 4) * 3}s`,
        size: 12 + (i % 3) * 4,
      })),
    []
  );

  return (
    <div
      className={`ambient-bg ${lit ? 'ambient-bg--lit' : ''}`}
      aria-hidden="true"
    >
      {/* Slowly moving gradient orbs */}
      <div className="ambient-orb ambient-orb--lavender" />
      <div className="ambient-orb ambient-orb--pink" />
      <div className="ambient-orb ambient-orb--deep" />

      {/* Tiny floating stars & glowing particles */}
      <div className="ambient-stars">
        {stars.map((s) => (
          <span
            key={s.id}
            className="ambient-star"
            style={{
              left: s.left,
              top: s.top,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: s.delay,
              animationDuration: s.duration,
            }}
          />
        ))}
      </div>

      {/* Very soft floating heart shapes */}
      <div className="ambient-hearts">
        {hearts.map((h) => (
          <svg
            key={h.id}
            className="ambient-heart"
            viewBox="0 0 24 24"
            width={h.size}
            height={h.size}
            style={{
              left: h.left,
              animationDelay: h.delay,
              animationDuration: h.duration,
            }}
          >
            <path
              fill="currentColor"
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            />
          </svg>
        ))}
      </div>

      {/* Subtle radial vignette */}
      <div className="ambient-vignette" />
    </div>
  );
}
