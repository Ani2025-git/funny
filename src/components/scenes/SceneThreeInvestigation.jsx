import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { Search, Scale } from 'lucide-react';
import { INVESTIGATION_CASES } from '../../data/storyData';
import { cinematicAudio } from '../../utils/cinematicAudio';

export function SceneThreeInvestigation({ onNextScene }) {
  const [inspected, setInspected] = useState({});
  const boardRef = useRef(null);

  useEffect(() => {
    if (!boardRef.current) return;
    const cards = boardRef.current.querySelectorAll('.evidence-card');
    gsap.fromTo(
      cards,
      { opacity: 0, y: 28, rotate: -1.5 },
      {
        opacity: 1,
        y: 0,
        rotate: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
      }
    );
  }, []);

  const toggleCase = (caseNo) => {
    cinematicAudio.playStampSlam();
    setInspected((prev) => ({
      ...prev,
      [caseNo]: !prev[caseNo],
    }));
  };

  return (
    <section className="scene-investigation" aria-label="Scene Three: The Friendship Investigation">
      <div className="scene-header-block">
        <span className="scene-kicker">SCENE III • CLASSIFIED EVIDENCE BOARD</span>
        <h2 className="scene-main-heading">THE INVESTIGATION BEGINS! 🕵️</h2>
        <p className="scene-sub-heading">
          Tap each classified case file below to inspect the completely dramatic, totally exaggerated
          evidence.
        </p>
      </div>

      <div ref={boardRef} className="investigation-grid">
        {INVESTIGATION_CASES.map((item) => {
          const isOpen = !!inspected[item.caseNo];
          return (
            <button
              key={item.caseNo}
              type="button"
              onClick={() => toggleCase(item.caseNo)}
              className={`evidence-card ${isOpen ? 'is-inspected' : ''}`}
              aria-expanded={isOpen}
            >
              <span
                className="evidence-pin"
                style={{ backgroundColor: item.pinColor, color: item.pinColor }}
                aria-hidden="true"
              />
              <div className="case-code">{item.caseNo}</div>
              <h3 className="case-title">{item.title}</h3>
              <div className="case-stamp">{item.stamp}</div>
              <div className="case-status-line">
                STATUS: {item.status} • {isOpen ? 'HIDE EXHIBIT' : 'TAP TO INSPECT'}
              </div>

              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="case-evidence-reveal"
                >
                  <Search size={13} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                  {item.evidence}
                </motion.div>
              )}
            </button>
          );
        })}
      </div>

      <div className="investigation-disclaimer" role="note">
        Disclaimer: All case files above are fictional inside-jokes created purely for comedy and
        entertainment—not actual accusations!
      </div>

      <div style={{ textAlign: 'center' }}>
        <button
          type="button"
          className="btn-drama-primary"
          onClick={() => {
            cinematicAudio.playGavelDoubleStrike();
            onNextScene();
          }}
        >
          <Scale size={18} />
          <span>SUMMON THE COURTROOM ⚖️</span>
        </button>
      </div>
    </section>
  );
}
