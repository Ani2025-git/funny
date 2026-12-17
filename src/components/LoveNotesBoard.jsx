import React, { useState } from 'react';
import { Pin, Trash2, Send, HeartHandshake } from 'lucide-react';

const TAG_OPTIONS = ['From Animesh', 'From Shreya', 'Promise', 'Inside Joke'];

export function LoveNotesBoard({ notes, onAddNote, onTogglePin, onDeleteNote }) {
  const [author, setAuthor] = useState('From Animesh');
  const [content, setContent] = useState('');

  const sortedNotes = [...notes].sort((a, b) => Number(b.pinned) - Number(a.pinned));

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = content.trim();
    if (!trimmed) return;

    onAddNote({
      id: `n-${Date.now()}`,
      author,
      content: trimmed,
      pinned: false,
      createdAt: new Date().toLocaleDateString('en-GB'),
    });
    setContent('');
  };

  return (
    <section id="notes" className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-roseGold">
          Sweet Words &amp; Vows
        </span>
        <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white mt-1">
          Love Notes &amp; Promises Board
        </h2>
      </div>

      {/* Add Note Form */}
      <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap gap-2">
          {TAG_OPTIONS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setAuthor(tag)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                author === tag
                  ? 'bg-neonPink/25 border-neonPink text-white'
                  : 'bg-obsidian/70 border-slate-700 text-slate-300 hover:border-roseGold/50'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write a sweet note or future promise..."
            className="flex-1 min-h-[46px] rounded-xl bg-obsidian/80 border border-slate-700 focus:border-neonPink px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <button
            type="submit"
            className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-crimsonRose to-neonPink hover:brightness-110 text-white text-sm font-semibold shadow-lg transition"
          >
            <Send size={15} />
            <span>Post Note</span>
          </button>
        </div>
      </form>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedNotes.map((note) => (
          <article
            key={note.id}
            className={`rounded-2xl p-5 flex flex-col justify-between gap-4 transition ${
              note.pinned
                ? 'glass-card-glow border-neonPink/60'
                : 'glass-card hover:border-roseGold/40'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-roseGold/15 border border-roseGold/30 text-[11px] font-semibold text-roseGold">
                  <HeartHandshake size={12} />
                  <span>{note.author}</span>
                </span>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onTogglePin(note.id)}
                    aria-label={note.pinned ? 'Unpin note' : 'Pin note'}
                    className={`p-1.5 rounded-lg transition ${
                      note.pinned
                        ? 'bg-neonPink/25 text-neonPink'
                        : 'bg-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Pin size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteNote(note.id)}
                    aria-label="Delete note"
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-rose-500/20 text-rose-400 transition"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <p className="font-cormorant italic text-lg sm:text-xl text-white leading-relaxed">
                &ldquo;{note.content}&rdquo;
              </p>
            </div>

            <div className="text-[11px] font-mono text-slate-400 flex items-center justify-between">
              <span>{note.createdAt}</span>
              {note.pinned && <span className="text-neonPink font-semibold">Pinned</span>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
