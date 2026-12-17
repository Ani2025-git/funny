import React, { useState } from 'react';
import { CheckSquare, Square, Plus, Trash2 } from 'lucide-react';

export function BucketList({ items, onAddItem, onToggleItem, onDeleteItem }) {
  const [text, setText] = useState('');

  const completedCount = items.filter((item) => item.done).length;
  const pct = items.length ? Math.round((completedCount / items.length) * 100) : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAddItem({ id: `b-${Date.now()}`, text: trimmed, done: false });
    setText('');
  };

  return (
    <section id="bucket-list" className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-roseGold">
          Future Adventures
        </span>
        <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white mt-1">
          Our Bucket List
        </h2>
        <p className="text-sm text-slate-400 mt-1">Things We Want to Do Together</p>
      </div>

      <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
            <span className="text-roseGold">
              {completedCount} of {items.length} Dreams Checked Off
            </span>
            <span className="font-mono text-neonPink">{pct}%</span>
          </div>
          <div className="h-3 w-full rounded-full bg-obsidian overflow-hidden border border-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-crimsonRose via-neonPink to-roseGold transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Add Bucket Item */}
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a trip, cafe date, or midnight adventure..."
            className="flex-1 min-h-[44px] rounded-xl bg-obsidian/80 border border-slate-700 focus:border-neonPink px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <button
            type="submit"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-xl bg-roseGold/20 hover:bg-roseGold/30 border border-roseGold/50 text-roseGold text-sm font-semibold transition"
          >
            <Plus size={16} />
            <span>Add Dream</span>
          </button>
        </form>

        {/* Checklist */}
        <ul className="space-y-2">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-xl bg-obsidian/60 border border-white/10 px-3.5 py-2.5"
            >
              <button
                type="button"
                onClick={() => onToggleItem(item.id)}
                className="flex items-center gap-3 text-left flex-1 min-h-[36px]"
              >
                {item.done ? (
                  <CheckSquare size={18} className="text-neonPink shrink-0" />
                ) : (
                  <Square size={18} className="text-slate-500 shrink-0" />
                )}
                <span
                  className={`text-sm sm:text-base transition ${
                    item.done ? 'line-through text-slate-500' : 'text-slate-100'
                  }`}
                >
                  {item.text}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onDeleteItem(item.id)}
                aria-label="Remove bucket list item"
                className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 transition shrink-0"
              >
                <Trash2 size={15} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
