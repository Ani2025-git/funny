import React, { useMemo } from 'react';

export function RainOverlay({ density = 32, windowMode = false }) {
  const drops = useMemo(
    () =>
      Array.from({ length: density }, (_, idx) => ({
        id: idx,
        left: `${(idx * 100) / density + (idx % 3) * 0.7}%`,
        height: `${windowMode ? 48 + (idx % 5) * 16 : 36 + (idx % 4) * 14}px`,
        duration: `${windowMode ? 2.1 + (idx % 6) * 0.38 : 1.05 + (idx % 5) * 0.25}s`,
        delay: `${(idx % 7) * 0.32}s`,
      })),
    [density, windowMode]
  );

  return (
    <div className="rain-overlay" aria-hidden="true">
      {drops.map((drop) => (
        <span
          key={drop.id}
          className={`rain-streak ${windowMode ? 'window-mode' : ''}`}
          style={{
            left: drop.left,
            height: drop.height,
            animationDuration: drop.duration,
            animationDelay: drop.delay,
          }}
        />
      ))}
    </div>
  );
}
