import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { MailOpen, ArrowRight } from 'lucide-react';
import { SCENE_TWO_LETTER_LINES } from '../../data/storyData';
import { cinematicAudio } from '../../utils/cinematicAudio';

export function SceneTwoLetter({ onNextScene }) {
  const [isOpened, setIsOpened] = useState(false);
  const [revealedLines, setRevealedLines] = useState(0);
  const envelopeRef = useRef(null);
  const letterRef = useRef(null);

  useEffect(() => {
    if (envelopeRef.current) {
      gsap.fromTo(
        envelopeRef.current,
        { opacity: 0, y: 34, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'power3.out' }
      );
    }
  }, []);

  useEffect(() => {
    if (!isOpened) return undefined;

    if (letterRef.current) {
      gsap.fromTo(
        letterRef.current,
        { opacity: 0, y: 40, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power3.out' }
      );
    }

    const timers = SCENE_TWO_LETTER_LINES.map((_, idx) =>
      window.setTimeout(() => {
        setRevealedLines((prev) => Math.max(prev, idx + 1));
      }, 450 + idx * 850)
    );

    return () => timers.forEach(clearTimeout);
  }, [isOpened]);

  const handleOpenLetter = () => {
    setIsOpened(true);
    cinematicAudio.playCartoonCry();
  };

  const handleProceed = () => {
    cinematicAudio.playDramaticSigh();
    onNextScene();
  };

  return (
    <section className="scene-letter-wrap" aria-label="Scene Two: The Final Letter">
      <div className="scene-header-block">
        <span className="scene-kicker">SCENE II • PRIVATE CORRESPONDENCE</span>
        <h2 className="scene-main-heading">The Final Letter 💌</h2>
      </div>

      {!isOpened ? (
        <div ref={envelopeRef} className="envelope-card">
          <button
            type="button"
            className="wax-seal-btn"
            onClick={handleOpenLetter}
            aria-label="Break wax seal and open letter"
          >
            <MailOpen size={34} />
          </button>
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.45rem',
              margin: '0 0 0.45rem',
              color: '#fff6ee',
            }}
          >
            A Sealed Envelope Addressed To <strong>Shreya</strong>
          </p>
          <p style={{ margin: '0 0 1.4rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Handle with tissues. Emotional turbulence ahead.
          </p>
          <button type="button" className="btn-drama-gold" onClick={handleOpenLetter}>
            <span>UNSEAL THE LETTER 💌</span>
          </button>
        </div>
      ) : (
        <div ref={letterRef} className="letter-parchment">
          <div className="letter-cry-pill">
            <span style={{ fontSize: '1.15rem' }}>😭</span>
            <span>*sniffles dramatically while typing*</span>
          </div>

          <div className="letter-body" aria-live="polite">
            {SCENE_TWO_LETTER_LINES.slice(0, revealedLines).map((paragraph, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="letter-line-p"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {revealedLines >= SCENE_TWO_LETTER_LINES.length && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="letter-cta-row"
            >
              <button type="button" className="btn-drama-primary" onClick={handleProceed}>
                <span>READ MY FINAL DECISION</span>
                <ArrowRight size={17} />
              </button>
            </motion.div>
          )}
        </div>
      )}
    </section>
  );
}
