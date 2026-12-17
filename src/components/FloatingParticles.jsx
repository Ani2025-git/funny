import React, { useMemo } from 'react';

export function FloatingParticles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: `${(i * 100) / 22 + (i % 3) * 1.4}%`,
        size: i % 3 === 0 ? 15 : 11,
        duration: `${13 + (i % 7) * 2.4}s`,
        delay: `${(i % 6) * 1.8}s`,
        symbol: i % 2 === 0 ? '♥' : '✦',
        color: i % 2 === 0 ? 'rgba(251, 113, 133, 0.35)' : 'rgba(232, 180, 184, 0.35)',
      })),
    []
  );

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 no-print"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle-float absolute -bottom-8 select-none"
          style={{
            left: p.left,
            fontSize: `${p.size}px`,
            color: p.color,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        >
          {p.symbol}
        </span>
      ))}
    </div>
  );
}
