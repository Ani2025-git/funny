import React from 'react';

export function BrokenHeart({ split = false, size = 112 }) {
  return (
    <div
      className={`broken-heart-wrap ${split ? 'is-split' : ''}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 120 112"
        className="broken-heart-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="heartGradLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d92638" />
            <stop offset="55%" stopColor="#9b111e" />
            <stop offset="100%" stopColor="#4f040b" />
          </linearGradient>
          <linearGradient id="heartGradRight" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c81e2d" />
            <stop offset="60%" stopColor="#840c17" />
            <stop offset="100%" stopColor="#3c0308" />
          </linearGradient>
          <filter id="crimsonGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Left Half of the Broken Heart */}
        <g className="heart-half heart-left">
          <path
            d="M59 24 C50 8, 22 6, 12 26 C2 46, 18 70, 56 102 L52 78 L62 63 L51 47 L60 33 Z"
            fill="url(#heartGradLeft)"
            stroke="#ff6b7a"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
        </g>

        {/* Right Half of the Broken Heart */}
        <g className="heart-half heart-right">
          <path
            d="M61 24 C70 8, 98 6, 108 26 C118 46, 102 70, 62 102 L58 78 L67 63 L57 47 L65 33 Z"
            fill="url(#heartGradRight)"
            stroke="#ff6b7a"
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
        </g>

        {/* Glowing Jagged Fracture Line */}
        <path
          className="heart-fracture-line"
          d="M60 22 L64 33 L55 47 L66 63 L56 78 L60 103"
          fill="none"
          stroke="#fff3f4"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#crimsonGlow)"
        />

        {/* Tiny Floating Shards */}
        <polygon className="heart-shard shard-1" points="60,12 63,17 57,17" fill="#d92638" />
        <polygon className="heart-shard shard-2" points="48,92 52,96 46,98" fill="#9b111e" />
        <polygon className="heart-shard shard-3" points="73,88 78,92 72,95" fill="#c81e2d" />
      </svg>
    </div>
  );
}
