import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function CourtGavel({ strikeTrigger = 0 }) {
  const malletRef = useRef(null);

  useEffect(() => {
    if (!malletRef.current || strikeTrigger === 0) return;

    const tl = gsap.timeline();
    tl.to(malletRef.current, {
      rotation: -34,
      duration: 0.16,
      ease: 'power2.out',
    })
      .to(malletRef.current, {
        rotation: 8,
        duration: 0.11,
        ease: 'power4.in',
      })
      .to(malletRef.current, {
        rotation: -18,
        duration: 0.14,
        ease: 'power2.out',
      })
      .to(malletRef.current, {
        rotation: 8,
        duration: 0.1,
        ease: 'power4.in',
      })
      .to(malletRef.current, {
        rotation: 0,
        duration: 0.25,
        ease: 'elastic.out(1, 0.5)',
      });
  }, [strikeTrigger]);

  return (
    <div className="court-gavel-box" aria-hidden="true">
      <svg width="136" height="98" viewBox="0 0 136 98">
        {/* Sound Block */}
        <rect x="30" y="76" width="76" height="12" rx="4" fill="#5e3a18" stroke="#d4af37" strokeWidth="1.5" />
        <rect x="20" y="86" width="96" height="7" rx="3" fill="#3a210c" />

        {/* Animated Gavel */}
        <g ref={malletRef} style={{ transformOrigin: '96px 58px' }}>
          <rect x="46" y="45" width="66" height="9" rx="4.5" fill="#7c4b1e" stroke="#d4af37" strokeWidth="1" />
          <rect x="30" y="26" width="28" height="44" rx="5" fill="#4f0919" stroke="#d4af37" strokeWidth="1.6" />
          <rect x="27" y="24" width="34" height="6" rx="2" fill="#d4af37" />
          <rect x="27" y="66" width="34" height="6" rx="2" fill="#d4af37" />
        </g>
      </svg>
    </div>
  );
}
