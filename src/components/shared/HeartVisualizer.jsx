import React from 'react';

// mode: 'broken' | 'healing' | 'radiant'
export function HeartVisualizer({ mode = 'broken', size = 128 }) {
  const isWhole = mode === 'healing' || mode === 'radiant';

  return (
    <div
      style={{
        width: size,
        height: size,
        margin: '0 auto',
        animation: 'pulseHeart 2.4s ease-in-out infinite',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 112" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
        <defs>
          <linearGradient id="hbLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={mode === 'radiant' ? '#ff5978' : '#d41c2c'} />
            <stop offset="100%" stopColor="#5e0713" />
          </linearGradient>
          <linearGradient id="hbRight" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={mode === 'radiant' ? '#f7ca59' : '#b31222'} />
            <stop offset="100%" stopColor="#4f0711" />
          </linearGradient>
          <filter id="heartSoftGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g
          style={{
            transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
            transform: isWhole ? 'translate(0px, 0px) rotate(0deg)' : 'translate(-4px, 2px) rotate(-5deg)',
            transformOrigin: 'center',
          }}
        >
          <path
            d="M60 25 C50 8, 22 6, 12 26 C2 46, 18 70, 59 102 L55 78 L63 63 L53 47 L61 33 Z"
            fill="url(#hbLeft)"
            filter="url(#heartSoftGlow)"
          />
        </g>

        <g
          style={{
            transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
            transform: isWhole ? 'translate(0px, 0px) rotate(0deg)' : 'translate(4px, 2px) rotate(5deg)',
            transformOrigin: 'center',
          }}
        >
          <path
            d="M60 25 C70 8, 98 6, 108 26 C118 46, 102 70, 60 102 L55 78 L63 63 L53 47 L61 33 Z"
            fill="url(#hbRight)"
            filter="url(#heartSoftGlow)"
          />
        </g>

        {!isWhole && (
          <path
            d="M60 23 L63 34 L54 47 L65 63 L55 78 L60 102"
            fill="none"
            stroke="#ffe6ea"
            strokeWidth="1.9"
            strokeLinecap="round"
            filter="url(#heartSoftGlow)"
          />
        )}

        {isWhole && (
          <circle
            cx="60"
            cy="56"
            r="46"
            fill="none"
            stroke={mode === 'radiant' ? '#ecd078' : '#ff9eb0'}
            strokeOpacity="0.45"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
        )}
      </svg>
    </div>
  );
}
