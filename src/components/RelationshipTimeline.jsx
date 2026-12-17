import React, { useState } from 'react';
import { Calendar, Plus, Pencil, Trash2, Check, X } from 'lucide-react';

const EMOJI_CHOICES = ['💬', '💍', '☕', '🥂', '🌹', '✈️', '🎬', '🌙', '📸', '❤️'];

export function RelationshipTimeline({ milestones, onAdd, onUpdate, onDelete }) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formState, setFormState] = useState({
    date: '',
    title: '',
    description: '',
    emoji: '❤️',
  });

  const sortedMilestones = [...milestones].sort((a, b) => a.date.localeCompare(b.date));

  const startNew = () => {
    setEditingId(null);
    setFormState({
      date: new Date().toISOString().slice(0, 10),
      title: '',
      description: '',
      emoji: '🌹',
    });
    setShowForm(true);
  };

  const startEdit = (m) => {
    setEditingId(m.id);
    setFormState({
      date: m.date,
      title: m.title,
      description: m.description,
      emoji: m.emoji || '❤️',
    });
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.title.trim() || !formState.date) return;

    if (editingId) {
      onUpdate({ ...formState, id: editingId });
    } else {
      onAdd({ ...formState, id: `m-${Date.now()}` });
    }
    setShowForm(false);
    setEditingId(null);
  };

  return (
    <section id="timeline" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-roseGold">
            Chapters &amp; Milestones
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white mt-1">
            Interactive Relationship Timeline
          </h2>
        </div>

        <button
          type="button"
          onClick={startNew}
          className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-crimsonRose to-neonPink hover:brightness-110 text-white text-sm font-semibold shadow-lg transition"
        >
          <Plus size={16} />
          <span>Add New Milestone</span>
        </button>
      </div>

      {/* Add / Edit Milestone Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="glass-card-glow rounded-2xl p-5 sm:p-6 space-y-4 animate-fade-up"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-bold text-roseGold">
              {editingId ? 'Edit Milestone' : 'Add New Milestone'}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-white/5"
              aria-label="Close milestone form"
            >
              <X size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-roseGold mb-1.5">
                Date
              </label>
              <input
                type="date"
                required
                value={formState.date}
                onChange={(e) => setFormState((s) => ({ ...s, date: e.target.value }))}
                className="w-full min-h-[44px] rounded-xl bg-obsidian/80 border border-slate-700 focus:border-neonPink px-3.5 py-2 text-sm text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-roseGold mb-1.5">
                Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g., First Rainy Walk"
                value={formState.title}
                onChange={(e) => setFormState((s) => ({ ...s, title: e.target.value }))}
                className="w-full min-h-[44px] rounded-xl bg-obsidian/80 border border-slate-700 focus:border-neonPink px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-roseGold mb-1.5">
              Choose Emoji
            </label>
            <div className="flex flex-wrap gap-2">
              {EMOJI_CHOICES.map((em) => (
                <button
                  key={em}
                  type="button"
                  onClick={() => setFormState((s) => ({ ...s, emoji: em }))}
                  className={`w-10 h-10 rounded-xl text-lg flex items-center justify-center border transition ${
                    formState.emoji === em
                      ? 'bg-neonPink/25 border-neonPink scale-105'
                      : 'bg-obsidian/70 border-slate-700 hover:border-roseGold/50'
                  }`}
                >
                  {em}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-roseGold mb-1.5">
              Description
            </label>
            <textarea
              rows={3}
              placeholder="Write the memory behind this moment..."
              value={formState.description}
              onChange={(e) => setFormState((s) => ({ ...s, description: e.target.value }))}
              className="w-full rounded-xl bg-obsidian/80 border border-slate-700 focus:border-neonPink px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-neonPink hover:brightness-110 text-white text-sm font-semibold"
            >
              <Check size={16} />
              <span>{editingId ? 'Save Changes' : 'Save Milestone'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Vertical Timeline */}
      <div className="relative pl-6 sm:pl-9 space-y-6 before:content-[''] before:absolute before:left-3 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-neonPink before:via-roseGold/60 before:to-transparent">
        {sortedMilestones.map((m) => (
          <article key={m.id} className="relative">
            {/* Timeline Emoji Node */}
            <div className="absolute -left-6 sm:-left-9 top-4 w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-midnightNavy border-2 border-neonPink flex items-center justify-center text-sm sm:text-base shadow-[0_0_15px_rgba(251,113,133,0.45)]">
              {m.emoji || '❤️'}
            </div>

            <div className="glass-card rounded-2xl p-4 sm:p-6 hover:border-neonPink/45 transition">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-roseGold">
                    <Calendar size={12} />
                    <span>{m.date}</span>
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mt-1">
                    {m.title}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => startEdit(m)}
                    aria-label={`Edit ${m.title}`}
                    className="p-2 rounded-lg bg-white/5 hover:bg-roseGold/20 text-roseGold transition"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(m.id)}
                    aria-label={`Delete ${m.title}`}
                    className="p-2 rounded-lg bg-white/5 hover:bg-rose-500/20 text-rose-400 transition"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              {m.description && (
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{m.description}</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
