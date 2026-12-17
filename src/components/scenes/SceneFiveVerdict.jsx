import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PROJECT_INFO, VERDICT_LINES } from '../../data/storyData';
import { cinematicAudio } from '../../utils/cinematicAudio';
import { CourtGavel } from '../shared/CourtGavel';
import { OfficialSeal } from '../OfficialSeal';

export function SceneFiveVerdict({ onNextScene }) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [showDeclared, setShowDeclared] = useState(false);
  const [gavelStrike, setGavelStrike] = useState(0);

  useEffect(() => {
    // Brief moment of courtroom silence before slow emotional piano begins
    const pianoStart = window.setTimeout(() => {
      cinematicAudio.setMood('emotional');
    }, 650);

    const lineTimers = VERDICT_LINES.map((_, idx) =>
      window.setTimeout(() => {
        setVisibleLines((prev) => Math.max(prev, idx + 1));
      }, 900 + idx * 1150)
    );

    const gavelTimer = window.setTimeout(() => {
      setGavelStrike((c) => c + 1);
      cinematicAudio.playGavelDoubleStrike();
    }, 900 + VERDICT_LINES.length * 1150 + 200);

    const verdictTimer = window.setTimeout(() => {
      setShowDeclared(true);
      cinematicAudio.playStampSlam();
    }, 900 + VERDICT_LINES.length * 1150 + 950);

    return () => {
      clearTimeout(pianoStart);
      lineTimers.forEach(clearTimeout);
      clearTimeout(gavelTimer);
      clearTimeout(verdictTimer);
    };
  }, []);

  return (
    <section className="scene-verdict" aria-label="Scene Five: The Final Verdict">
      <div className="scene-header-block">
        <span className="scene-kicker">SCENE V • THE SILENCE &amp; THE DECREE</span>
      </div>

      <div className="verdict-lines" aria-live="polite">
        {VERDICT_LINES.slice(0, visibleLines).map((line) => (
          <motion.div
            key={line}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="verdict-line"
          >
            {line}
          </motion.div>
        ))}
      </div>

      {visibleLines >= VERDICT_LINES.length && <CourtGavel strikeTrigger={gavelStrike} />}

      {showDeclared && (
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        >
          <h2 className="verdict-declared-banner">FRIENDSHIP DIVORCE DECLARED!</h2>

          <div className="verdict-seal-wrap">
            <OfficialSeal
              text={PROJECT_INFO.sealText}
              docId={PROJECT_INFO.documentId}
              animate={true}
            />
          </div>

          <button type="button" className="btn-drama-ghost" onClick={onNextScene}>
            <span>READ THE FINAL FAREWELL 🌧️</span>
          </button>
        </motion.div>
      )}
    </section>
  );
}
