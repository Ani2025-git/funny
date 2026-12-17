import React from 'react';
import { PartyPopper, X } from 'lucide-react';
import { CASE_DETAILS } from '../data/courtData';

export function ReconcileModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 bg-black/80 backdrop-blur-sm no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reconcileReceiptTitle"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md my-auto rounded-2xl bg-courtCard border-2 border-goldGlow p-5 sm:p-7 text-center shadow-[0_0_55px_rgba(212,175,55,0.3)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-slate-400 hover:text-white bg-slate-800/70"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-amber-500/20 border border-goldGlow/50 text-goldBright mb-3">
          <PartyPopper size={28} />
        </div>

        <h3 id="reconcileReceiptTitle" className="font-serif text-2xl sm:text-3xl font-bold text-goldBright">
          Order Overturned!
        </h3>

        <p className="mt-3 text-sm sm:text-base text-white leading-relaxed">
          Smart Decision! Divorce Cancelled. Penalty: <strong>{CASE_DETAILS.partyB.name}</strong>{' '}
          owes <strong>{CASE_DETAILS.partyA.name}</strong> a grand treat (Witnesses{' '}
          <strong>{CASE_DETAILS.witness1.name}</strong> &amp;{' '}
          <strong>{CASE_DETAILS.witness2.name}</strong> are officially invited!).
        </p>

        <div className="mt-4 rounded-xl bg-abyss border border-slate-700 p-3.5 text-left text-xs sm:text-sm text-slate-300 space-y-1.5">
          <div className="flex flex-wrap justify-between gap-1 font-bold text-goldBright border-b border-slate-700 pb-1">
            <span>OFFICIAL PEACE RECEIPT</span>
            <span>{CASE_DETAILS.caseNumber}</span>
          </div>
          <div className="flex justify-between pt-1">
            <span>• Date of Reconciliation</span>
            <span>{CASE_DETAILS.separationDate}</span>
          </div>
          <div className="flex justify-between">
            <span>• Mandatory Treat Guests</span>
            <span>4 (All Parties &amp; Witnesses)</span>
          </div>
          <div className="flex justify-between">
            <span>• Status</span>
            <span className="text-emerald-400 font-semibold">Saved by Food</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full min-h-[44px] py-3 px-4 rounded-xl bg-goldGlow hover:bg-amber-400 text-slate-950 font-bold text-sm sm:text-base transition"
        >
          Accept Treat Receipt &amp; Close
        </button>
      </div>
    </div>
  );
}
