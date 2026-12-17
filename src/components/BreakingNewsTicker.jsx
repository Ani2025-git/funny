import React from 'react';
import { Radio } from 'lucide-react';
import { CASE_DETAILS } from '../data/courtData';

export function BreakingNewsTicker() {
  const headline = `BREAKING NEWS: ${CASE_DETAILS.partyA.name} files for Friendship Divorce against ${CASE_DETAILS.partyB.name} • Witnesses ${CASE_DETAILS.witness1.name} & ${CASE_DETAILS.witness2.name} summoned • Treat market in shambles • Case No. ${CASE_DETAILS.caseNumber}`;

  return (
    <div
      className="w-full max-w-full bg-gradient-to-r from-red-800 via-crimsonGlow to-red-800 border-b border-red-400/40 text-white py-2 overflow-hidden no-print"
      role="region"
      aria-label="Breaking News Ticker"
    >
      <div className="animate-ticker items-center gap-6 sm:gap-8 text-xs sm:text-sm font-semibold tracking-wide">
        <span className="inline-flex items-center gap-2 px-4">
          <Radio size={14} className="text-amber-300 animate-pulse" />
          <span>{headline}</span>
        </span>
        <span className="inline-flex items-center gap-2 px-4" aria-hidden="true">
          <Radio size={14} className="text-amber-300 animate-pulse" />
          <span>{headline}</span>
        </span>
      </div>
    </div>
  );
}
