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
          Check the offenses or add your own custom dramatic complaint:
        </p>

        <div className="space-y-2.5 text-sm text-slate-200">
          {groundsOptions.map((reason) => (
            <label
              key={reason}
              className="flex items-start gap-2.5 cursor-pointer hover:text-amber-200"
            >
              <input
                type="checkbox"
                checked={selectedGrounds.includes(reason)}
                onChange={() => onToggleGround(reason)}
                className="mt-0.5 h-4 w-4 accent-red-600 rounded"
              />
              <span>{reason}</span>
            </label>
          ))}
        </div>

        <form onSubmit={handleAdd} className="mt-4 flex gap-2">
          <input
            type="text"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            placeholder="Add custom reason..."
            className="flex-1 rounded-lg bg-abyss border border-slate-700 px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-goldGlow"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-goldGlow/20 hover:bg-goldGlow/30 border border-goldGlow/50 text-goldBright text-xs font-semibold transition"
          >
            <Plus size={14} />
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
        <p className="text-xs text-slate-400 mb-4">
          Mandatory post-separation terms &amp; custody agreements:
        </p>

        <div className="space-y-2.5 text-sm text-slate-200">
          {assetsOptions.map((term) => (
            <label
              key={term}
              className="flex items-start gap-2.5 cursor-pointer hover:text-amber-200"
            >
              <input
                type="checkbox"
                checked={selectedAssets.includes(term)}
                onChange={() => onToggleAsset(term)}
                className="mt-0.5 h-4 w-4 accent-amber-500 rounded"
              />
              <span>{term}</span>
            </label>
          ))}
        </div>
      </section>
    </div>
  );
}
