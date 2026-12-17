import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { AlertTriangle, Volume2 } from 'lucide-react';
import { PROJECT_INFO, SCENE_ONE_LINES } from '../../data/storyData';
import { cinematicAudio } from '../../utils/cinematicAudio';
import { RainOverlay } from '../shared/RainOverlay';
import { HeartVisualizer } from '../shared/HeartVisualizer';

export function SceneOneEmergency({ isAudioEnabled, onActivateDrama, onNextScene }) {
  const [visibleCount, setVisibleCount] = useState(1);
  const [isShaking, setIsShaking] = useState(true);
  const stageRef = useRef(null);

  useEffect(() => {
    const timers = SCENE_ONE_LINES.map((_, idx) =>
      window.setTimeout(() => {
        setVisibleCount((prev) => Math.max(prev, idx + 1));
      }, idx * 1150)
    );

    const calmTimer = window.setTimeout(() => setIsShaking(false), 4500);

    if (stageRef.current) {
      gsap.fromTo(
        stageRef.current,
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out' }
      );
    }

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(calmTimer);
    };
  }, []);

  const handleActivate = () => {
    onActivateDrama();
    setIsShaking(true);
    cinematicAudio.playCartoonCry();
    window.setTimeout(() => setIsShaking(false), 1800);
  };

  const handleProceed = () => {
    cinematicAudio.playComedyViolin();
    onNextScene();
  };

  return (
    <section
      ref={stageRef}
      className={`scene-emergency ${isShaking ? 'emergency-shake-active' : ''}`}
      aria-label="Scene One: The Crying Emergency"
    >
      <div className="spotlight-cone" aria-hidden="true" />
      <RainOverlay density={34} />

      <div className="bg-floating-heart">
        <HeartVisualizer mode="broken" size={230} />
      </div>

      <div className="emergency-badge">
        <AlertTriangle size={14} />
        <span>{PROJECT_INFO.websiteName} • CODE RED ALERT</span>
      </div>

      <div className="crying-emoji-stage" aria-hidden="true">
        <span className="giant-cry-emoji">😭</span>
        <span className="tear-drop left-1" />
        <span className="tear-drop left-2" />
        <span className="tear-drop right-1" />
        <span className="tear-drop right-2" />
      </div>

      <div className="emergency-lines-stack" aria-live="polite">
        {SCENE_ONE_LINES.slice(0, visibleCount).map((line, idx) => (
          <motion.div
            key={line}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className={`emergency-line ${idx === 0 || idx === 3 ? 'highlight-red' : ''}`}
          >
            {line}
          </motion.div>
        ))}
      </div>

      <div className="drama-audio-cta-row">
        <button
          type="button"
          className="btn-activate-drama"
          onClick={handleActivate}
        >
          <Volume2 size={17} />
          <span>
            {isAudioEnabled ? 'DRAMA AUDIO ACTIVE 🔊' : 'TAP TO ACTIVATE DRAMA 🔊'}
          </span>
        </button>
      </div>

      {isAudioEnabled && (
        <div className="sfx-mini-pills">
          <button
            type="button"
            className="sfx-pill-btn"
            onClick={() => cinematicAudio.playCartoonCry()}
          >
            😭 Cartoon Sobbing
          </button>
          <button
            type="button"
            className="sfx-pill-btn"
            onClick={() => cinematicAudio.playComedyViolin()}
          >
            🎻 Comedy Violin
          </button>
          <button
            type="button"
            className="sfx-pill-btn"
            onClick={() => cinematicAudio.playDramaticSigh()}
          >
            😮‍💨 Dramatic Sigh
          </button>
        </div>
      )}

      <div className="emergency-footer-prompt">
        <p className="someone-tell-text">Someone Has Something Important To Tell You...</p>
        <button
          type="button"
          className="btn-drama-primary"
          onClick={handleProceed}
        >
          <span>DISCOVER WHAT HAPPENED 💔</span>
        </button>
      </div>
    </section>
  );
}
