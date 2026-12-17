import React from 'react';
import { Gavel, Ticket, Printer, Share2, RotateCcw, Sparkles, Crown } from 'lucide-react';
import { CASE_DETAILS } from '../data/courtData';

export function FriendshipEpilogue({
  onPrintCertificate,
  onReplay,
  totalSettlementOwed,
}) {
  const handleWhatsAppShare = () => {
    const message = [
      `⚖️ *OFFICIAL CASE CLOSED — FRIENDSHIP EPILOGUE*`,
      `Case No: *${CASE_DETAILS.caseNumber}* • Date: *${CASE_DETAILS.separationDate}*`,
      `Judge's Final Order: _"Case dismissed on account of too much drama. Both parties are sentenced to stay friends anyway."_`,
      `🎟️ *Secret Treat Pass Issued To:* ${CASE_DETAILS.partyB.name}`,
      `Valid for: 1 Biriyani / Cold Coffee Treat`,
      `VIP Guests: ${CASE_DETAILS.witness1.name} & ${CASE_DETAILS.witness2.name}`,
      `(Settled Value: ₹${totalSettlementOwed.toLocaleString('en-IN')})`,
    ].join('\n');

    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      className="max-w-3xl mx-auto py-3 sm:py-8 space-y-6 animate-epilogue-enter no-print"
      aria-label="Official Case Closed — Friendship Epilogue"
    >
      {/* Epilogue Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-crimsonGlow/25 border border-goldGlow/50 text-goldBright text-[11px] sm:text-xs font-bold tracking-widest uppercase shadow">
          <Sparkles size={14} className="shrink-0" />
          <span>Official Case Closed — Friendship Epilogue</span>
        </div>

        <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          Order Overturned in Chambers
        </h2>
        <p className="text-xs sm:text-sm text-slate-400">
          Case No. <span className="font-mono text-goldBright">{CASE_DETAILS.caseNumber}</span> •{' '}
          {CASE_DETAILS.separationDate}
        </p>
      </div>

      {/* Dramatic Judge's Final Order Card */}
      <div className="relative rounded-2xl bg-courtCard border-2 border-goldGlow/60 p-5 sm:p-8 text-center shadow-[0_0_55px_rgba(212,175,55,0.2)] overflow-hidden">
        <div className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-crimsonGlow/20 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-12 w-36 h-36 rounded-full bg-goldGlow/15 blur-2xl" />

        <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-crimsonGlow/25 border border-goldGlow/50 text-goldBright mb-3 sm:mb-4">
          <Gavel size={24} />
        </div>

        <p className="text-xs font-bold uppercase tracking-[0.22em] text-goldBright mb-2">
          Judge&apos;s Final Order
        </p>

        <blockquote className="font-serif italic text-lg sm:text-2xl lg:text-3xl font-semibold text-white leading-snug max-w-2xl mx-auto">
          &ldquo;Case dismissed on account of too much drama. Both parties are sentenced to stay
          friends anyway.&rdquo;
        </blockquote>

        <p className="mt-4 text-xs sm:text-sm text-slate-400">
          Signed &amp; Sealed in favor of{' '}
          <strong className="text-slate-200">{CASE_DETAILS.partyA.name}</strong> &amp;{' '}
          <strong className="text-slate-200">{CASE_DETAILS.partyB.name}</strong>
        </p>
      </div>

      {/* Secret Treat Pass / Reunion Voucher */}
      <div className="relative rounded-2xl parchment-surface text-slate-900 p-2 border-2 border-goldGlow shadow-2xl">
        <div className="relative rounded-xl border-2 border-dashed border-crimsonGlow/70 p-4 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-900/20 pb-3 mb-4">
            <div className="inline-flex items-center gap-2 text-crimsonGlow font-bold text-xs uppercase tracking-widest">
              <Ticket size={16} className="shrink-0" />
              <span>Secret Treat Pass / Reunion Voucher</span>
            </div>
            <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded bg-abyss text-goldBright">
              VOUCHER #171226
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-8 space-y-2 text-left">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Issued Officially In The Name Of
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-900">
                {CASE_DETAILS.partyB.name}
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Valid for <strong>1 Biriyani / Cold Coffee Treat</strong> (non-refundable,
                irrevocable, and immediately redeemable).
              </p>
              <div className="pt-1 inline-flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-semibold text-crimsonGlow">
                <Crown size={14} className="shrink-0" />
                <span>
                  VIP Guests: {CASE_DETAILS.witness1.name} &amp; {CASE_DETAILS.witness2.name}
                </span>
              </div>
            </div>

            <div className="md:col-span-4 rounded-xl bg-abyss text-white p-4 text-center border border-goldGlow/50 shadow-inner">
              <span className="block text-[10px] font-bold uppercase tracking-widest text-goldBright">
                Admit Four
              </span>
              <span className="block font-serif text-2xl font-extrabold text-white mt-1">
                100% PAID
              </span>
              <span className="block text-[10px] text-slate-400 mt-1">
                By Order of the Court
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Epilogue Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={onPrintCertificate}
          className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:brightness-110 text-slate-950 text-sm font-bold shadow-lg transition"
        >
          <Printer size={16} />
          <span>Print / Save Certificate</span>
        </button>

        <button
          type="button"
          onClick={handleWhatsAppShare}
          className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-lg transition"
        >
          <Share2 size={16} />
          <span>Share on WhatsApp</span>
        </button>

        <button
          type="button"
          onClick={onReplay}
          className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-courtCard hover:bg-slate-800 border border-goldGlow/50 text-goldBright text-sm font-bold shadow-lg transition"
        >
          <RotateCcw size={16} />
          <span>Replay from Start</span>
        </button>
      </div>
    </section>
  );
}
