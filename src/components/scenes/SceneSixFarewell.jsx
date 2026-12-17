import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FAREWELL_LINES } from '../../data/storyData';
import { cinematicAudio } from '../../utils/cinematicAudio';
import { RainOverlay } from '../shared/RainOverlay';
import { HeartVisualizer } from '../shared/HeartVisualizer';

export function SceneSixFarewell({ onNextScene }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [showClosing, setShowClosing] = useState(false);

  useEffect(() => {
    cinematicAudio.setMood('emotional');
    cinematicAudio.startRain(0.24);

    const lineTimers = FAREWELL_LINES.map((_, idx) =>
      window.setTimeout(() => {
        setVisibleCount((prev) => Math.max(prev, idx + 1));
      }, 650 + idx * 1200)
    );

    const closingTimer = window.setTimeout(() => {
      setShowClosing(true);
    }, 650 + FAREWELL_LINES.length * 1200 + 600);

    return () => {
      lineTimers.forEach(clearTimeout);
      clearTimeout(closingTimer);
    };
  }, []);

  return (
    <section className="window-frame-glass" aria-label="Scene Six: The Heartbreaking Farewell">
      <div className="scene-farewell-bg" aria-hidden="true" />
      <RainOverlay density={42} windowMode={true} />

      <div style={{ position: 'relative', zIndex: 2 }}>
        <span className="scene-kicker" style={{ color: '#a5c6ff' }}>
          SCENE VI • RAIN AGAINST THE WINDOW
        </span>

        <div style={{ margin: '1rem 0 1.4rem' }}>
          <HeartVisualizer mode="broken" size={108} />
        </div>

        <div className="farewell-lines" aria-live="polite">
          {FAREWELL_LINES.slice(0, visibleCount).map((line) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95 }}
              className="farewell-line-item"
            >
              {line}
            </motion.p>
          ))}
        </div>

        {showClosing && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1 }}
          >
            <h3 className="farewell-closing-title">SOME GOODBYES ARE NEVER EASY.</h3>

            <button type="button" className="btn-drama-ghost" onClick={onNextScene}>
              <span>CHOOSE HOW THIS CHAPTER ENDS</span>
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
