import React from 'react';
import { Scale, ArrowDownRight, Sparkles } from 'lucide-react';
import { BrokenHeart } from './BrokenHeart';

export function LandingHero({ data, isRevealed, onViewProceedings }) {
  return (
    <header className={`hero-section ${isRevealed ? 'hero-compact' : ''}`}>
      {/* Subtle floating crimson embers */}
      <div className="embers-layer" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, idx) => (
          <span
            key={idx}
            className="ember"
            style={{
              left: `${8 + idx * 8}%`,
              animationDelay: `${(idx % 5) * 0.9}s`,
              animationDuration: `${4.5 + (idx % 4) * 1.1}s`,
            }}
          />
        ))}
      </div>

      <div className="hero-inner">
        <div className="court-kicker">
          <Scale size={15} />
          <span>{data.courtName}</span>
        </div>

        <div className="hero-heart-stage">
          <BrokenHeart split={isRevealed} size={isRevealed ? 92 : 124} />
        </div>

        <h1 className="hero-title">{data.heroHeading}</h1>

        <p className="hero-subtitle">
          Official Digital Notice of Irreconcilable Differences between{' '}
          <strong>{data.partyA.name}</strong> and <strong>{data.partyB.name}</strong>.
          Filed under Docket <span className="mono-badge">{data.documentId}</span> on{' '}
          <span>{data.date}</span>.
        </p>

        <div className="hero-dossier-strip">
          <div className="dossier-pill">
            <span className="pill-label">PARTY A</span>
            <span className="pill-value">{data.partyA.name}</span>
          </div>
          <span className="vs-divider">VS</span>
          <div className="dossier-pill">
            <span className="pill-label">PARTY B</span>
            <span className="pill-value">{data.partyB.name}</span>
          </div>
        </div>

        {!isRevealed ? (
          <div className="hero-cta-wrap">
            <button
              type="button"
              className="btn-primary-dramatic"
              onClick={onViewProceedings}
            >
              <Sparkles size={18} />
              <span>View Divorce Proceedings</span>
              <ArrowDownRight size={18} />
            </button>
            <p className="cta-hint">
              Click to unseal the official docket, timeline &amp; legal decree
            </p>
          </div>
        ) : (
          <div className="docket-unsealed-banner">
            <span className="status-dot" />
            <span>DOCKET UNSEALED • OFFICIAL PROCEEDINGS IN SESSION</span>
          </div>
        )}
      </div>
    </header>
  );
}
