import React, { useRef, useState } from 'react';
import { PenTool, RotateCcw } from 'lucide-react';
import { CASE_DETAILS } from '../data/courtData';

export function OfficialCertificate({
  selectedGrounds,
  selectedAssets,
  totalSettlementOwed,
  witnessVerdicts,
  evidenceUrl,
  signatures,
  onSign,
  onClearSignature,
  isStamped,
  stampKey,
}) {
  // Runaway button offset for "Refuse to Sign" prank next to Shreya Bhowmik
  const [runawayOffset, setRunawayOffset] = useState({ x: 0, y: 0 });
  const [dodgeCount, setDodgeCount] = useState(0);
  const runawayBtnRef = useRef(null);

  const triggerRunaway = () => {
    const btn = runawayBtnRef.current;
    let nextX = Math.round((Math.random() - 0.5) * 96);
    const nextY = Math.round((Math.random() - 0.5) * 32);

    if (btn && typeof window !== 'undefined') {
      const rect = btn.getBoundingClientRect();
      const baseLeft = rect.left - runawayOffset.x;
      const baseRight = rect.right - runawayOffset.x;
      const minX = 16 - baseLeft;
      const maxX = window.innerWidth - 16 - baseRight;
      const safeMin = Math.min(minX, 0);
      const safeMax = Math.max(maxX, 0);
      nextX = Math.max(safeMin, Math.min(safeMax, nextX));
    }

    setRunawayOffset({ x: nextX, y: nextY });
    setDodgeCount((c) => c + 1);
  };

  const signers = [
    CASE_DETAILS.partyA,
    CASE_DETAILS.partyB,
    CASE_DETAILS.witness1,
    CASE_DETAILS.witness2,
  ];

  const signedCount = Object.values(signatures).filter(Boolean).length;

  return (
    <section
      id="certificate-print-root"
      className="relative w-full max-w-4xl mx-auto parchment-surface text-slate-900 rounded-xl shadow-[0_25px_75px_rgba(0,0,0,0.85)] p-2.5 sm:p-5 border-2 border-goldGlow overflow-hidden"
    >
      <div className="relative border-2 border-slate-800 p-4 sm:p-9">
        <div className="pointer-events-none absolute inset-1.5 border border-goldGlow/70" />

        {/* Giant Tilted Red Rubber Stamp */}
        {isStamped && (
          <div
            key={stampKey}
            className="pointer-events-none absolute top-1/2 left-1/2 z-30 select-none animate-stamp-slam max-w-[88%]"
            aria-hidden="true"
          >
            <div className="border-[4px] sm:border-[6px] border-red-700 bg-red-50/90 px-4 sm:px-10 py-2.5 sm:py-4 rounded-xl shadow-2xl text-center">
              <div className="font-serif font-black text-2xl sm:text-5xl tracking-widest text-red-700 leading-none">
                DIVORCED
              </div>
              <div className="text-[10px] sm:text-xs font-extrabold tracking-[0.22em] sm:tracking-[0.28em] text-red-800 mt-1.5 uppercase">
                • CASE CLOSED •
              </div>
            </div>
          </div>
        )}

        {/* Embossed Gold Court Seal + Header */}
        <div className="relative z-10 text-center border-b border-amber-900/20 pb-4 sm:pb-5">
          <div className="inline-flex justify-center mb-2" aria-label="Embossed Gold Court Seal">
            <svg width="72" height="72" viewBox="0 0 90 90" className="drop-shadow-md sm:w-[78px] sm:h-[78px]">
              <defs>
                <radialGradient id="embossedGold" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#fff0a8" />
                  <stop offset="55%" stopColor="#d4af37" />
                  <stop offset="100%" stopColor="#8a6812" />
                </radialGradient>
              </defs>
              <circle cx="45" cy="45" r="41" fill="url(#embossedGold)" stroke="#705109" strokeWidth="2" />
              <circle cx="45" cy="45" r="34" fill="none" stroke="#fff7d1" strokeWidth="1.2" strokeDasharray="3 2" />
              <text x="45" y="25" textAnchor="middle" fontSize="6.4" fontWeight="800" fill="#3a2803">
                SUPREME BENCH
              </text>
              <text x="45" y="51" textAnchor="middle" fontSize="22">
                ⚖️
              </text>
              <text x="45" y="70" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#3a2803">
                OFFICIAL SEAL
              </text>
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-crimsonGlow mb-1">
            <span>Case No: {CASE_DETAILS.caseNumber}</span>
            <span>•</span>
            <span>Date: {CASE_DETAILS.separationDate}</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            Official Friendship Divorce Certificate
          </h2>
          <p className="font-serif italic text-xs sm:text-sm text-slate-600 mt-1">
            Supreme Court of Friendship — Parody &amp; Entertainment Decree
          </p>
        </div>

        {/* Party A vs Party B */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-11 gap-3 items-center my-5 sm:my-6">
          <div className="md:col-span-5 rounded-lg bg-white/90 border border-amber-900/20 border-t-4 border-t-crimsonGlow p-3.5 text-center shadow-sm">
            <span className="block text-[10px] font-bold uppercase tracking-widest text-crimsonGlow">
              {CASE_DETAILS.partyA.role}
            </span>
            <span className="block font-serif text-xl sm:text-2xl font-bold text-slate-900 mt-0.5 break-words">
              {CASE_DETAILS.partyA.name}
            </span>
          </div>

          <div className="md:col-span-1 flex justify-center">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-abyss text-goldBright text-xs font-bold shadow">
              VS
            </span>
          </div>

          <div className="md:col-span-5 rounded-lg bg-white/90 border border-amber-900/20 border-t-4 border-t-crimsonGlow p-3.5 text-center shadow-sm">
            <span className="block text-[10px] font-bold uppercase tracking-widest text-crimsonGlow">
              {CASE_DETAILS.partyB.role}
            </span>
            <span className="block font-serif text-xl sm:text-2xl font-bold text-slate-900 mt-0.5 break-words">
              {CASE_DETAILS.partyB.name}
            </span>
          </div>
        </div>

        {/* Witnesses, Verdict & Settlement Summary Strip */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-3 text-center bg-ivoryShade/80 rounded-lg border border-amber-900/15 p-3.5 mb-5 sm:mb-6 text-xs">
          <div>
            <span className="block uppercase tracking-wider text-[10px] font-bold text-slate-500">
              {CASE_DETAILS.witness1.role}
            </span>
            <strong className="text-slate-900 text-sm block">{CASE_DETAILS.witness1.name}</strong>
            <span className="text-[11px] font-semibold text-crimsonGlow">
              Verdict: {witnessVerdicts.witness1}
            </span>
          </div>

          <div className="flex flex-col justify-center py-2 md:py-0 border-y md:border-y-0 md:border-x border-amber-900/15">
            <span className="block uppercase tracking-wider text-[10px] font-bold text-slate-500">
              Treat Compensation Owed
            </span>
            <strong className="text-crimsonGlow font-mono text-base sm:text-lg">
              ₹{totalSettlementOwed.toLocaleString('en-IN')}
            </strong>
            <span className="text-[10px] text-slate-600">Payable by {CASE_DETAILS.partyB.name}</span>
          </div>

          <div>
            <span className="block uppercase tracking-wider text-[10px] font-bold text-slate-500">
              {CASE_DETAILS.witness2.role}
            </span>
            <strong className="text-slate-900 text-sm block">{CASE_DETAILS.witness2.name}</strong>
            <span className="text-[11px] font-semibold text-crimsonGlow">
              Verdict: {witnessVerdicts.witness2}
            </span>
          </div>
        </div>

        {/* Grounds & Asset Division Lists */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4 mb-5 sm:mb-6">
          <div className="rounded-lg bg-white/85 border border-amber-900/15 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-crimsonGlow mb-2">
              Official Grounds for Divorce
            </h3>
            <ul className="list-disc list-inside text-sm text-slate-800 space-y-1.5">
              {(selectedGrounds.length
                ? selectedGrounds
                : ['Unresolved dramatic silence in the group chat.']
              ).map((g) => (
                <li key={g} className="break-words">{g}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg bg-white/85 border border-amber-900/15 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-crimsonGlow mb-2">
              Asset &amp; Meme Division Terms
            </h3>
            <ul className="list-disc list-inside text-sm text-slate-800 space-y-1.5">
              {(selectedAssets.length
                ? selectedAssets
                : ['Both parties retain shared meme custody.']
              ).map((a) => (
                <li key={a} className="break-words">{a}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Evidence Preview Inside Certificate Docket */}
        {evidenceUrl && (
          <div className="relative z-10 mb-5 sm:mb-6 rounded-lg bg-white border border-dashed border-crimsonGlow/60 p-4 text-center">
            <p className="text-[11px] font-bold uppercase tracking-widest text-crimsonGlow mb-2">
              Exhibit A: Undeniable Proof of Audacity.
            </p>
            <img
              src={evidenceUrl}
              alt="Exhibit A uploaded screenshot evidence"
              className="max-h-56 w-auto max-w-full mx-auto rounded-md border border-slate-300 shadow-sm object-contain"
            />
          </div>
        )}

        {/* 4 Interactive Signature Pads + Runaway Prank */}
        <div className="relative z-10 pt-5 border-t border-amber-900/20">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-700">
              Official Signatures &amp; Timestamps
            </h3>
            <span className="text-xs font-semibold text-crimsonGlow no-print">
              {signedCount} / 4 Signed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {signers.map((person) => {
              const timestamp = signatures[person.key];
              const isPartyB = person.key === 'partyB';

              return (
                <div
                  key={person.key}
                  className="relative rounded-lg bg-white border border-slate-200 p-3.5 text-center flex flex-col justify-between overflow-hidden"
                >
                  <div className="min-h-[82px] flex flex-col items-center justify-center gap-2">
                    {!timestamp ? (
                      <>
                        <button
                          type="button"
                          onClick={() => onSign(person.key)}
                          className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-abyss hover:bg-slate-800 text-goldBright text-xs sm:text-sm font-semibold transition no-print"
                        >
                          <PenTool size={14} />
                          <span>Sign Here</span>
                        </button>

                        {/* Bonus Prank: Runaway "Refuse to Sign" button near Shreya Bhowmik */}
                        {isPartyB && (
                          <button
                            ref={runawayBtnRef}
                            type="button"
                            onMouseEnter={triggerRunaway}
                            onTouchStart={(e) => {
                              e.preventDefault();
                              triggerRunaway();
                            }}
                            onClick={triggerRunaway}
                            style={{
                              transform: `translate(${runawayOffset.x}px, ${runawayOffset.y}px)`,
                            }}
                            className="min-h-[32px] px-2.5 py-1 rounded bg-rose-100 border border-rose-300 text-rose-700 text-[11px] font-semibold transition-transform duration-150 no-print"
                            title="Nice try!"
                          >
                            {dodgeCount > 2 ? "Can't Catch Me!" : 'Refuse to Sign'}
                          </button>
                        )}
                      </>
                    ) : (
                      <div className="w-full">
                        <span className="block font-cursive text-3xl text-slate-900 animate-cursive leading-tight break-words">
                          {person.name}
                        </span>
                        <span className="block text-[10px] text-slate-500 font-mono mt-0.5">
                          Signed {timestamp}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="border-t border-slate-300 mt-2 pt-2">
                    <p className="text-xs sm:text-sm font-bold text-slate-900">{person.name}</p>
                    <p className="text-[11px] text-slate-500">{person.role}</p>
                    {timestamp && (
                      <button
                        type="button"
                        onClick={() => onClearSignature(person.key)}
                        className="mt-1.5 min-h-[36px] px-2 inline-flex items-center justify-center gap-1 text-xs text-crimsonGlow hover:underline no-print"
                      >
                        <RotateCcw size={11} />
                        <span>Clear</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="relative z-10 mt-6 text-center text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-slate-500 leading-relaxed">
          {CASE_DETAILS.disclaimer}
        </p>
      </div>
    </section>
  );
}
