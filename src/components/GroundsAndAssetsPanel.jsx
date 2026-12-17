import React, { useState } from 'react';
import { FileWarning, Plus, ListChecks } from 'lucide-react';

export function GroundsAndAssetsPanel({
  groundsOptions,
  selectedGrounds,
  onToggleGround,
  onAddCustomGround,
  assetsOptions,
  selectedAssets,
  onToggleAsset,
}) {
  const [customInput, setCustomInput] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    const trimmed = customInput.trim();
    if (!trimmed) return;
    onAddCustomGround(trimmed);
    setCustomInput('');
  };

  return (
    <div className="space-y-6 no-print">
      {/* Grounds for Divorce */}
      <section className="rounded-2xl bg-courtCard border border-goldGlow/30 p-5 sm:p-6 shadow-xl">
        <h2 className="font-serif text-xl font-bold text-goldBright flex items-center gap-2 mb-1">
          <FileWarning size={18} />
          <span>Grounds for Divorce</span>
        </h2>
        <p className="text-xs text-slate-400 mb-4">
          Recorded offenses submitted to the bench:
        </p>

        <div className="space-y-1.5 text-sm sm:text-base text-slate-200">
          {groundsOptions.map((reason) => (
            <label
              key={reason}
              className="flex items-start gap-3 min-h-[44px] py-1.5 cursor-pointer hover:text-amber-200"
            >
              <input
                type="checkbox"
                checked={selectedGrounds.includes(reason)}
                onChange={() => onToggleGround(reason)}
                className="mt-1 h-4 w-4 shrink-0 accent-red-600 rounded"
              />
              <span>{reason}</span>
            </label>
          ))}
        </div>

        <form onSubmit={handleAdd} className="mt-4 flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            placeholder="Add custom reason..."
            className="flex-1 min-h-[44px] rounded-lg bg-abyss border border-slate-700 px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-goldGlow"
          />
          <button
            type="submit"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-goldGlow/20 hover:bg-goldGlow/30 border border-goldGlow/50 text-goldBright text-sm font-semibold transition"
          >
            <Plus size={15} />
            <span>Add</span>
          </button>
        </form>
      </section>

      {/* Asset & Meme Division Checklist */}
      <section className="rounded-2xl bg-courtCard border border-goldGlow/30 p-5 sm:p-6 shadow-xl">
        <h2 className="font-serif text-xl font-bold text-goldBright flex items-center gap-2 mb-1">
          <ListChecks size={18} />
          <span>Asset &amp; Meme Division</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mb-4">
          Mandatory post-separation terms &amp; custody agreements:
        </p>

        <div className="space-y-1.5 text-sm sm:text-base text-slate-200">
          {assetsOptions.map((term) => (
            <label
              key={term}
              className="flex items-start gap-3 min-h-[44px] py-1.5 cursor-pointer hover:text-amber-200"
            >
              <input
                type="checkbox"
                checked={selectedAssets.includes(term)}
                onChange={() => onToggleAsset(term)}
                className="mt-1 h-4 w-4 shrink-0 accent-amber-500 rounded"
              />
              <span>{term}</span>
            </label>
          ))}
        </div>
      </section>
    </div>
  );
}
