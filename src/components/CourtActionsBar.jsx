import React from 'react';
import { Gavel, HeartHandshake, Printer, Share2, PenTool } from 'lucide-react';
import { CASE_DETAILS } from '../data/courtData';

export function CourtActionsBar({
  onStrikeGavel,
  onReconcile,
  onAutoSignAll,
  onPrint,
  isStamped,
  totalSettlementOwed,
}) {
  const handleWhatsAppShare = () => {
    const verdictLabel = isStamped ? 'DIVORCED • CASE CLOSED' : 'TRIAL IN PROGRESS';
    const message = [
      `⚖️ *SUPREME COURT OF FRIENDSHIP — BREAKING UPDATE*`,
      `Case No: *${CASE_DETAILS.caseNumber}*`,
      `Date: *${CASE_DETAILS.separationDate}*`,
      `Petitioner: *${CASE_DETAILS.partyA.name}* vs Respondent: *${CASE_DETAILS.partyB.name}*`,
      `Witnesses: ${CASE_DETAILS.witness1.name} & ${CASE_DETAILS.witness2.name}`,
      `Verdict Status: *${verdictLabel}*`,
      `Pending Treat Settlement Owed: *₹${totalSettlementOwed.toLocaleString('en-IN')}* 🍛☕`,
      `(100% Parody • Just for Laughs!)`,
    ].join('\n');

    const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="max-w-4xl mx-auto rounded-2xl bg-courtCard border border-goldGlow/35 p-4 sm:p-6 shadow-xl space-y-4 no-print">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <button
          type="button"
          onClick={onStrikeGavel}
          className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-gradient-to-r from-red-700 via-crimsonGlow to-red-800 hover:brightness-110 text-white font-bold text-sm sm:text-base uppercase tracking-wider shadow-[0_0_25px_rgba(185,28,28,0.5)] border border-red-400/40 transition transform hover:-translate-y-0.5"
        >
          <Gavel size={18} />
          <span>Strike Gavel &amp; Stamp Divorce</span>
        </button>

        <button
          type="button"
          onClick={onReconcile}
          className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 font-bold text-sm sm:text-base border border-goldGlow/50 transition"
        >
          <HeartHandshake size={18} />
          <span>Cancel Divorce (Reconcile)</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-3 border-t border-slate-800">
        <button
          type="button"
          onClick={onAutoSignAll}
          className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center sm:justify-start gap-1.5 text-xs sm:text-sm font-semibold text-goldBright hover:text-amber-100 underline underline-offset-4"
        >
          <PenTool size={14} />
          <span>Auto-Sign All 4 Signatures</span>
        </button>

        <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={handleWhatsAppShare}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow transition"
          >
            <Share2 size={16} />
            <span>Share Drama on WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={onPrint}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:brightness-110 text-slate-950 text-sm font-bold shadow transition"
          >
            <Printer size={16} />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>
    </section>
  );
}
