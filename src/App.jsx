import React, { useRef, useState } from 'react';
import { Download, Gavel, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react';
import { CERTIFICATE_DATA } from './data/divorceData';
import { dramaticAudio } from './utils/dramaticAudio';
import { generateCertificatePdf } from './utils/generateCertificatePdf';
import { AudioControl } from './components/AudioControl';
import { LandingHero } from './components/LandingHero';
import { ProceedingsTimeline } from './components/ProceedingsTimeline';
import { DivorceCertificate } from './components/DivorceCertificate';
import { AppealModal } from './components/AppealModal';
import './App.css';

export default function App() {
  const [isRevealed, setIsRevealed] = useState(false);
  const [isRevealAnimating, setIsRevealAnimating] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isAppealOpen, setIsAppealOpen] = useState(false);
  const [pdfNotice, setPdfNotice] = useState(false);
  const proceedingsRef = useRef(null);

  const handleToggleMusic = () => {
    const playing = dramaticAudio.toggle();
    setIsMusicPlaying(playing);
  };

  const handleViewProceedings = () => {
    if (isRevealed) {
      proceedingsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    // Start dramatic reveal transition
    setIsRevealAnimating(true);

    // Start score on explicit user gesture if not already playing
    if (!isMusicPlaying) {
      const started = dramaticAudio.start();
      if (started) {
        setIsMusicPlaying(true);
      }
    }

    window.setTimeout(() => {
      setIsRevealed(true);
      setIsRevealAnimating(false);
      dramaticAudio.playDramaticStamp();
      window.setTimeout(() => {
        proceedingsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }, 680);
  };

  const handleGeneratePdf = () => {
    dramaticAudio.playDramaticStamp();
    generateCertificatePdf(CERTIFICATE_DATA);
    setPdfNotice(true);
    window.setTimeout(() => setPdfNotice(false), 3800);
  };

  const handleOpenAppeal = () => {
    dramaticAudio.playDramaticStamp();
    setIsAppealOpen(true);
  };

  return (
    <div className="app-shell">
      <div className="cinema-backdrop" aria-hidden="true" />

      {/* Top Sticky Utility Bar */}
      <nav className="top-bar" aria-label="Portal Controls">
        <div className="top-bar-brand">
          <span className="brand-dot" />
          <span className="brand-text">FRIENDSHIP DIVORCE PORTAL</span>
          <span className="brand-case">#{CERTIFICATE_DATA.documentId}</span>
        </div>
        <AudioControl isPlaying={isMusicPlaying} onToggle={handleToggleMusic} />
      </nav>

      {/* Dramatic Unsealing Curtain Flash */}
      {isRevealAnimating && (
        <div className="unseal-curtain-overlay" aria-live="polite">
          <div className="unseal-curtain-card">
            <Sparkles size={28} />
            <p className="unseal-kicker">UNSEALING CASE FILE {CERTIFICATE_DATA.documentId}</p>
            <p className="unseal-sub">Summoning witnesses &amp; preparing the crimson stamp...</p>
          </div>
        </div>
      )}

      <main className="main-container">
        <LandingHero
          data={CERTIFICATE_DATA}
          isRevealed={isRevealed}
          onViewProceedings={handleViewProceedings}
        />

        {isRevealed && (
          <div ref={proceedingsRef} className="proceedings-reveal-stage">
            {/* Key Case Summary Cards */}
            <section className="case-overview-strip" aria-label="Case Summary">
              <div className="overview-card">
                <span className="ov-label">DOCUMENT TITLE</span>
                <span className="ov-value">{CERTIFICATE_DATA.documentTitle}</span>
              </div>
              <div className="overview-card">
                <span className="ov-label">DOCUMENT ID</span>
                <span className="ov-value mono">{CERTIFICATE_DATA.documentId}</span>
              </div>
              <div className="overview-card">
                <span className="ov-label">EFFECTIVE DATE</span>
                <span className="ov-value">{CERTIFICATE_DATA.date}</span>
              </div>
              <div className="overview-card">
                <span className="ov-label">WITNESSES ON RECORD</span>
                <span className="ov-value">
                  {CERTIFICATE_DATA.witnesses[0].name} &amp; {CERTIFICATE_DATA.witnesses[1].name}
                </span>
              </div>
            </section>

            {/* Dramatic 4-Stage Timeline */}
            <ProceedingsTimeline timeline={CERTIFICATE_DATA.timeline} />

            {/* Full Official Certificate */}
            <DivorceCertificate data={CERTIFICATE_DATA} />

            {/* Final Dramatic Message & Interactive Action Buttons */}
            <section className="final-verdict-section" aria-label="Final Verdict and Actions">
              <div className="final-quote-box">
                <span className="quote-eyebrow">FINAL JUDICIAL DECLARATION</span>
                <blockquote className="final-dramatic-quote">
                  &ldquo;{CERTIFICATE_DATA.finalMessage}&rdquo;
                </blockquote>
              </div>

              <div className="action-buttons-row">
                <button
                  type="button"
                  className="btn-generate-pdf"
                  onClick={handleGeneratePdf}
                >
                  <Download size={19} />
                  <span>Generate Divorce Certificate</span>
                </button>

                <button
                  type="button"
                  className="btn-appeal"
                  onClick={handleOpenAppeal}
                >
                  <Gavel size={19} />
                  <span>Appeal Against This Decision</span>
                </button>
              </div>

              {pdfNotice && (
                <div className="pdf-toast" role="status">
                  <CheckCircle2 size={17} />
                  <span>
                    Certificate PDF downloaded ({CERTIFICATE_DATA.documentId}.pdf) — frame it
                    wisely!
                  </span>
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      {/* Always-visible Legal Parody Disclaimer Footer */}
      <footer className="site-footer">
        <div className="disclaimer-banner" role="note">
          <ShieldAlert size={18} />
          <p>{CERTIFICATE_DATA.disclaimer}</p>
        </div>
        <p className="footer-meta">
          Case File {CERTIFICATE_DATA.documentId} • {CERTIFICATE_DATA.date} • Built for laughs &amp;
          dramatic closure
        </p>
      </footer>

      <AppealModal
        isOpen={isAppealOpen}
        onClose={() => setIsAppealOpen(false)}
        data={CERTIFICATE_DATA}
      />
    </div>
  );
}
