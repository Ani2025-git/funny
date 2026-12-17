import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Gavel } from 'lucide-react';
import { PROJECT_INFO } from '../../data/storyData';
import { cinematicAudio } from '../../utils/cinematicAudio';
import { CourtGavel } from '../shared/CourtGavel';

export function SceneFourCourtroom({ onNextScene }) {
  const [gavelHit, setGavelHit] = useState(0);
  const courtRef = useRef(null);
  const curtainLRef = useRef(null);
  const curtainRRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    if (curtainLRef.current && curtainRRef.current) {
      tl.fromTo(
        curtainLRef.current,
        { x: -120, opacity: 0 },
        { x: 0, opacity: 0.62, duration: 0.9, ease: 'power3.out' },
        0
      ).fromTo(
        curtainRRef.current,
        { x: 120, opacity: 0 },
        { x: 0, opacity: 0.62, duration: 0.9, ease: 'power3.out' },
        0
      );
    }

    if (courtRef.current) {
      const cards = courtRef.current.querySelectorAll('.participant-card');
      tl.fromTo(
        courtRef.current,
        { opacity: 0, scale: 1.04 },
        { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' },
        0.1
      ).fromTo(
        cards,
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.1, ease: 'power3.out' },
        0.35
      );
    }

    const hitTimer = window.setTimeout(() => {
      setGavelHit((c) => c + 1);
      cinematicAudio.playGavelDoubleStrike();
    }, 850);

    return () => clearTimeout(hitTimer);
  }, []);

  const participants = [
    { role: 'FIRST PARTY', value: PROJECT_INFO.partyA.toUpperCase() },
    { role: 'SECOND PARTY', value: PROJECT_INFO.partyB.toUpperCase() },
    { role: 'WITNESS 01', value: PROJECT_INFO.witness1.toUpperCase() },
    { role: 'WITNESS 02', value: PROJECT_INFO.witness2.toUpperCase() },
    { role: 'DATE', value: PROJECT_INFO.date.toUpperCase() },
    { role: 'DOCUMENT ID', value: PROJECT_INFO.documentId },
  ];

  return (
    <section ref={courtRef} className="scene-courtroom" aria-label="Scene Four: The Courtroom">
      <div className="court-spotlight" aria-hidden="true" />
      <div ref={curtainLRef} className="curtain-left" aria-hidden="true" />
      <div ref={curtainRRef} className="curtain-right" aria-hidden="true" />

      <div className="scene-header-block">
        <span className="scene-kicker">SCENE IV • HIGH CHAMBER OF FRIENDSHIP</span>
        <CourtGavel strikeTrigger={gavelHit} />
        <h2 className="scene-main-heading">THE FRIENDSHIP COURT IS NOW IN SESSION.</h2>
        <p className="scene-sub-heading">
          All parties and witnesses are called to stand before the spotlight of truth.
        </p>
      </div>

      <div className="participants-grid">
        {participants.map((p) => (
          <div key={p.role} className="participant-card">
            <span className="participant-role">{p.role}</span>
            <div className="participant-name">{p.value}</div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="btn-drama-gold"
        onClick={() => {
          setGavelHit((c) => c + 1);
          // Silence comedy sounds as we enter Act II
          cinematicAudio.setMood('none');
          onNextScene();
        }}
      >
        <Gavel size={18} />
        <span>HEAR THE FINAL VERDICT ⚖️</span>
      </button>
    </section>
  );
}
