import React from 'react';
import { Scale, Sparkles } from 'lucide-react';
import { CASE_DETAILS } from '../data/courtData';

export function OpeningCurtainModal({ isOpen, onEnter }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 sm:p-5 bg-[#04070e]/95 backdrop-blur-md no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="courtSessionTitle"
    >
      <div className="relative max-w-xl w-full my-auto rounded-2xl bg-courtCard border border-goldGlow/50 p-6 sm:p-10 text-center shadow-[0_0_75px_rgba(212,175,55,0.22)]">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-crimsonGlow/25 border border-crimsonGlow/50 text-amber-200 text-xs font-semibold tracking-widest uppercase mb-4 sm:mb-5">
          <Scale size={14} />
          <span>Supreme Court of Friendship</span>
        </div>

        <h1
          id="courtSessionTitle"
          className="font-serif text-2xl sm:text-4xl font-extrabold tracking-wide text-white"
        >
          COURT IS NOW IN SESSION
        </h1>

        <p className="mt-2 font-mono text-xs sm:text-base text-goldBright tracking-wider break-all">
          Case No. {CASE_DETAILS.caseNumber}
        </p>

        <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
          Summons issued to <strong>{CASE_DETAILS.partyB.name}</strong> on behalf of{' '}
          <strong>{CASE_DETAILS.partyA.name}</strong>. Witnesses{' '}
          <strong>{CASE_DETAILS.witness1.name}</strong> &amp;{' '}
          <strong>{CASE_DETAILS.witness2.name}</strong> are seated in the gallery.
        </p>

        <button
          type="button"
          onClick={onEnter}
          className="mt-6 sm:mt-7 w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-500 via-goldGlow to-yellow-600 hover:brightness-110 text-slate-950 font-bold text-sm sm:text-base uppercase tracking-wider shadow-[0_0_30px_rgba(212,175,55,0.45)] transition transform hover:-translate-y-0.5"
        >
          <Sparkles size={17} />
          <span>Enter Courtroom</span>
        </button>

        <p className="mt-4 text-[11px] text-slate-500 uppercase tracking-widest">
          {CASE_DETAILS.disclaimer}
        </p>
      </div>
    </div>
  );
}
