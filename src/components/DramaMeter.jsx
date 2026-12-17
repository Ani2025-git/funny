import React from 'react';
import { Flame, Clock, Coffee } from 'lucide-react';

export function DramaMeter({ groundsCount, isReconciled }) {
  const extra = Math.max(0, groundsCount - 2);
  const patiencePct = isReconciled ? 88 : Math.max(0, 2 - extra);
  const dramaPct = isReconciled ? 15 : Math.min(100, 99 + (extra > 0 ? 1 : 0));

  return (
    <section
      className="max-w-4xl mx-auto rounded-2xl bg-courtCard/90 border border-goldGlow/35 p-4 sm:p-5 shadow-[0_0_35px_rgba(185,28,28,0.18)] no-print"
      aria-label="Live Drama and Patience Meter"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-goldBright">
          <Flame size={15} className="text-rose-400 shrink-0" />
          <span>Live Drama &amp; Patience Meter</span>
        </span>
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm font-semibold text-slate-200">
          <span>
            Patience Left: <strong className="text-emerald-300">{patiencePct}%</strong>
          </span>
          <span>
            Drama Level: <strong className="text-rose-400">{dramaPct}%</strong>
          </span>
          <span className="inline-flex items-center gap-1 text-amber-300">
            <Coffee size={13} className="shrink-0" />
            <span>Pending Treats: {isReconciled ? '1 Grand Treat' : '∞'}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-slate-300">
            <Clock size={13} className="shrink-0" />
            <span>Late Replies: Uncountable</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div>
          <div className="flex justify-between text-[11px] text-slate-400 mb-1">
            <span>Patience Left</span>
            <span>{patiencePct}%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-amber-400 transition-all duration-700"
              style={{ width: `${patiencePct}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-[11px] text-slate-400 mb-1">
            <span>Drama Level</span>
            <span className="text-rose-400 font-bold">{dramaPct}%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 via-red-600 to-rose-500 transition-all duration-700"
              style={{ width: `${dramaPct}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
