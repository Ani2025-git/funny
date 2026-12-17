import React from 'react';
import { Receipt } from 'lucide-react';
import { CASE_DETAILS, TREAT_COMPENSATION_ITEMS } from '../data/courtData';

export function TreatCalculator({ selectedItems, onToggleItem, apologyWaived, onToggleApology }) {
  const totalOwed = TREAT_COMPENSATION_ITEMS.reduce((sum, item) => {
    if (!selectedItems[item.id]) return sum;
    if (item.waivable && apologyWaived) return sum;
    return sum + item.amount;
  }, 0);

  return (
    <section className="rounded-2xl bg-courtCard border border-goldGlow/30 p-5 sm:p-6 shadow-xl no-print">
      <div className="flex items-center justify-between gap-2 mb-1">
        <h2 className="font-serif text-xl font-bold text-goldBright flex items-center gap-2">
          <Receipt size={18} />
          <span>Alimony / Treat Calculator</span>
        </h2>
        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-crimsonGlow/25 text-rose-200 border border-crimsonGlow/40">
          Final Settlement Bill
        </span>
      </div>
      <p className="text-xs sm:text-sm text-slate-400 mb-4">
        Assessed treat arrears &amp; emotional damages owed by {CASE_DETAILS.partyB.name}:
      </p>

      <div className="space-y-2.5 text-sm sm:text-base text-slate-200">
        {TREAT_COMPENSATION_ITEMS.map((item) => {
          const checked = !!selectedItems[item.id];
          const isWaived = item.waivable && apologyWaived;
          return (
            <label
              key={item.id}
              className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 min-h-[44px] p-3 rounded-lg bg-abyss/60 border border-slate-800 hover:border-goldGlow/40 cursor-pointer transition"
            >
              <span className="flex items-start sm:items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleItem(item.id)}
                  className="mt-1 sm:mt-0 h-4 w-4 shrink-0 accent-amber-500 rounded"
                />
                <span className={isWaived ? 'line-through text-slate-500' : ''}>
                  {item.label}
                </span>
              </span>
              <span className="font-mono text-xs sm:text-sm font-bold text-goldBright shrink-0 ml-auto">
                {isWaived ? 'WAIVED' : `₹${item.amount.toLocaleString('en-IN')}`}
              </span>
            </label>
          );
        })}
      </div>

      {selectedItems.emotional && (
        <label className="mt-3 min-h-[44px] flex items-center gap-2.5 text-xs sm:text-sm text-emerald-300 cursor-pointer">
          <input
            type="checkbox"
            checked={apologyWaived}
            onChange={onToggleApology}
            className="h-4 w-4 shrink-0 accent-emerald-500 rounded"
          />
          <span>Official sincere apology received (Waives ₹1,000,000 Emotional Fee)</span>
        </label>
      )}

      <div className="mt-4 p-3.5 rounded-xl bg-gradient-to-r from-crimsonGlow/20 to-amber-500/15 border border-goldGlow/45 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
          Total Settlement Owed by {CASE_DETAILS.partyB.name}
        </span>
        <span className="font-mono text-lg sm:text-xl font-extrabold text-goldBright">
          ₹{totalOwed.toLocaleString('en-IN')}
        </span>
      </div>
    </section>
  );
}
