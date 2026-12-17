import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, FileText } from 'lucide-react';
import { cinematicAudio } from '../../utils/cinematicAudio';
import { HeartVisualizer } from '../shared/HeartVisualizer';
import { CertificateView } from '../CertificateView';

export function SceneSevenEnding({ onReplay }) {
  const [endingChoice, setEndingChoice] = useState(null); // 'accept' | 'hug' | 'rewrite'
  const [showCertInAltEnding, setShowCertInAltEnding] = useState(false);

  const handleSelect = (choice) => {
    setEndingChoice(choice);
    setShowCertInAltEnding(false);
    cinematicAudio.stopRain(1.2);

    if (choice === 'accept') {
      cinematicAudio.playStampSlam();
    } else {
      cinematicAudio.playWarmHealingChord();
    }
  };

  return (
    <section className="scene-ending" aria-label="Scene Seven: Final Interactive Ending">
      <div className="scene-header-block no-print">
        <span className="scene-kicker">SCENE VII • THE FINAL CHOICE</span>
        <h2 className="scene-main-heading">How Does This Story End?</h2>
        <p className="scene-sub-heading">
          Every courtroom verdict can still meet one final human choice. Pick an ending below.
        </p>
      </div>

      <div className="ending-buttons-grid no-print">
        <button
          type="button"
          className={`ending-choice-btn ${endingChoice === 'accept' ? 'is-selected' : ''}`}
          onClick={() => handleSelect('accept')}
        >
          <span style={{ fontSize: '1.8rem' }}>💔</span>
          <span>ACCEPT THE GOODBYE 💔</span>
        </button>

        <button
          type="button"
          className={`ending-choice-btn ${endingChoice === 'hug' ? 'is-selected' : ''}`}
          onClick={() => handleSelect('hug')}
        >
          <span style={{ fontSize: '1.8rem' }}>🫂</span>
          <span>ONE LAST HUG 🫂</span>
        </button>

        <button
          type="button"
          className={`ending-choice-btn ${endingChoice === 'rewrite' ? 'is-selected' : ''}`}
          onClick={() => handleSelect('rewrite')}
        >
          <span style={{ fontSize: '1.8rem' }}>❤️</span>
          <span>REWRITE OUR STORY ❤️</span>
        </button>
      </div>

      {endingChoice === 'accept' && (
        <motion.div
          key="accept"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="ending-outcome-panel no-print">
            <HeartVisualizer mode="broken" size={100} />
            <h3 className="outcome-headline">THE CHAPTER HAS ENDED.</h3>
            <p className="outcome-submessage">
              With quiet dignity and one last nostalgic smile, the gavel rests. Here is your
              official commemorative certificate for the archives.
            </p>
          </div>
          <CertificateView onReplay={onReplay} />
        </motion.div>
      )}

      {endingChoice === 'hug' && (
        <motion.div
          key="hug"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
        >
          <div className="ending-outcome-panel no-print">
            <HeartVisualizer mode="healing" size={116} />
            <h3 className="outcome-headline">Some friendships are too precious to end.</h3>
            <p className="outcome-submessage">
              Surprise verdict override: The broken pieces just snapped right back together.
              No court order on Earth can erase the memories, the late-night laughs, or the bond we
              built. Consider this a truce sealed with one giant virtual hug. 🫂
            </p>
            <div className="cert-actions-row">
              <button
                type="button"
                className="btn-drama-gold"
                onClick={() => setShowCertInAltEnding((v) => !v)}
              >
                <FileText size={17} />
                <span>{showCertInAltEnding ? 'Hide Souvenir Certificate' : 'View Souvenir Certificate'}</span>
              </button>
              <button type="button" className="btn-drama-ghost" onClick={onReplay}>
                <RotateCcw size={17} />
                <span>Replay Experience</span>
              </button>
            </div>
          </div>

          {showCertInAltEnding && (
            <CertificateView
              onReplay={onReplay}
              customBanner="SOUVENIR EDITION — OVERRULED BY ONE LAST HUG 🫂"
            />
          )}
        </motion.div>
      )}

      {endingChoice === 'rewrite' && (
        <motion.div
          key="rewrite"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
        >
          <div className="ending-outcome-panel no-print">
            <HeartVisualizer mode="radiant" size={122} />
            <h3 className="outcome-headline">MAYBE THIS IS NOT THE END AFTER ALL.</h3>
            <p className="outcome-submessage">
              Plot twist! The Friendship Supreme Court officially tore up the divorce papers.
              New chapter unlocked—same chaos, better replies, and a friendship too iconic to
              cancel. ❤️
            </p>
            <div className="cert-actions-row">
              <button
                type="button"
                className="btn-drama-gold"
                onClick={() => setShowCertInAltEnding((v) => !v)}
              >
                <FileText size={17} />
                <span>{showCertInAltEnding ? 'Hide Souvenir Certificate' : 'View Souvenir Certificate'}</span>
              </button>
              <button type="button" className="btn-drama-ghost" onClick={onReplay}>
                <RotateCcw size={17} />
                <span>Replay Experience</span>
              </button>
            </div>
          </div>

          {showCertInAltEnding && (
            <CertificateView
              onReplay={onReplay}
              customBanner="COLLECTOR'S EDITION — REWRITTEN INTO A HAPPY ENDING ❤️"
            />
          )}
        </motion.div>
      )}
    </section>
  );
}
