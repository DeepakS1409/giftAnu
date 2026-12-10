import React, { useEffect, useState } from 'react';

export function CursorGlow() {
  const [pos, setPos] = useState({ x: -300, y: -300, visible: false });

  useEffect(() => {
    const isDesktopPointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!isDesktopPointer || prefersReduced) return;

    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY, visible: true });
    };

    const handleLeave = () => {
      setPos((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!pos.visible) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '320px',
        height: '320px',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 1,
        transform: `translate3d(${pos.x - 160}px, ${pos.y - 160}px, 0)`,
        background:
          'radial-gradient(circle, rgba(191, 162, 255, 0.14) 0%, rgba(245, 185, 219, 0.05) 45%, transparent 72%)',
        transition: 'transform 0.08s linear',
      }}
    />
  );
}
