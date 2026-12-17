import React from 'react';

export function OfficialSeal({ text = 'FRIENDSHIP TERMINATED', docId = 'AM-SB-171226', animate = true }) {
  return (
    <div
      className={`official-seal ${animate ? 'seal-animated' : ''}`}
      role="img"
      aria-label={`Official red seal reading ${text}`}
    >
      <svg viewBox="0 0 220 220" className="seal-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <path
            id="topArcPath"
            d="M 32,110 A 78,78 0 1,1 188,110"
          />
          <path
            id="bottomArcPath"
            d="M 188,110 A 78,78 0 1,1 32,110"
          />
        </defs>

        {/* Outer Stamp Ring */}
        <circle
          cx="110"
          cy="110"
          r="102"
          fill="rgba(155, 17, 30, 0.08)"
          stroke="#9b111e"
          strokeWidth="4.5"
        />
        <circle
          cx="110"
          cy="110"
          r="94"
          fill="none"
          stroke="#9b111e"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <circle
          cx="110"
          cy="110"
          r="64"
          fill="none"
          stroke="#9b111e"
          strokeWidth="2"
        />

        {/* Circular Legal Text */}
        <text className="seal-ring-text">
          <textPath href="#topArcPath" startOffset="50%" textAnchor="middle">
            • SUPREME COURT OF FRIENDSHIP •
          </textPath>
        </text>
        <text className="seal-ring-text">
          <textPath href="#bottomArcPath" startOffset="50%" textAnchor="middle">
            • CASE ID: {docId} • FINAL •
          </textPath>
        </text>

        {/* Center Banner */}
        <g transform="rotate(-8 110 110)">
          <rect
            x="24"
            y="86"
            width="172"
            height="48"
            rx="4"
            fill="#9b111e"
            stroke="#5a050d"
            strokeWidth="2"
          />
          <rect
            x="28"
            y="90"
            width="164"
            height="40"
            rx="2"
            fill="none"
            stroke="#faf7f2"
            strokeOpacity="0.6"
            strokeWidth="1"
          />
          <text
            x="110"
            y="108"
            textAnchor="middle"
            fill="#faf7f2"
            fontSize="13.5"
            fontWeight="800"
            letterSpacing="1.6"
            fontFamily="Inter, sans-serif"
          >
            FRIENDSHIP
          </text>
          <text
            x="110"
            y="124"
            textAnchor="middle"
            fill="#faf7f2"
            fontSize="13.5"
            fontWeight="800"
            letterSpacing="1.8"
            fontFamily="Inter, sans-serif"
          >
            TERMINATED
          </text>
        </g>

        {/* Small Stars */}
        <text x="110" y="68" textAnchor="middle" fill="#9b111e" fontSize="11">
          ★ ★ ★
        </text>
        <text x="110" y="162" textAnchor="middle" fill="#9b111e" fontSize="10" fontWeight="700">
          NO APPEALS
        </text>
      </svg>
    </div>
  );
}
