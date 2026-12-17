import React from 'react';
import { Gavel } from 'lucide-react';
import { CASE_DETAILS, WITNESS_VERDICT_OPTIONS } from '../data/courtData';

export function WitnessVerdictsPanel({ verdicts, onSelectVerdict }) {
  const witnesses = [CASE_DETAILS.witness1, CASE_DETAILS.witness2];

  return (
    <section className="rounded-2xl bg-courtCard border border-goldGlow/30 p-5 sm:p-6 shadow-xl no-print">
      <h2 className="font-serif text-xl font-bold text-goldBright flex items-center gap-2 mb-1">
        <Gavel size={18} />
        <span>Witness Verdict Toggles</span>
      </h2>
      <p className="text-xs sm:text-sm text-slate-400 mb-4">
        Sworn gallery verdicts on {CASE_DETAILS.partyB.name}:
      </p>

      <div className="grid grid-cols-1 gap-4">
        {witnesses.map((w) => (
          <div
            key={w.key}
            className="rounded-xl bg-abyss/60 border border-slate-800 p-3.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-goldGlow block">
                  {w.role}
                </span>
                <span className="text-sm sm:text-base font-bold text-white">{w.name}</span>
              </div>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-slate-800 text-amber-200">
                {verdicts[w.key]}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2">
              {WITNESS_VERDICT_OPTIONS.map((option) => {
                const active = verdicts[w.key] === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => onSelectVerdict(w.key, option)}
                    className={`w-full sm:w-auto min-h-[44px] px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition ${
                      active
                        ? 'bg-crimsonGlow border-red-400 text-white shadow'
                        : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-goldGlow/50'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
