import React, { useState } from 'react';
import { Mail, MailOpen, Pencil, Check, X, Plus } from 'lucide-react';

export function OpenWhenLetters({ letters, onUpdateLetter, onAddLetter }) {
  const [activeLetterId, setActiveLetterId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [draftMessage, setDraftMessage] = useState('');
  const [showNewForm, setShowNewForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newMessage, setNewMessage] = useState('');

  const activeLetter = letters.find((l) => l.id === activeLetterId) || null;

  const openEnvelope = (letter) => {
    setActiveLetterId(letter.id);
    setDraftMessage(letter.message);
    setIsEditing(false);
  };

  const saveEdit = () => {
    if (!activeLetter) return;
    onUpdateLetter({ ...activeLetter, message: draftMessage.trim() || activeLetter.message });
    setIsEditing(false);
  };

  const handleCreateLetter = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newMessage.trim()) return;
    onAddLetter({
      id: `l-${Date.now()}`,
      title: newTitle.trim(),
      tag: 'Personal Letter',
      message: newMessage.trim(),
    });
    setNewTitle('');
    setNewMessage('');
    setShowNewForm(false);
  };

  return (
    <section id="letters" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-roseGold">
            Sealed For Moments
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white mt-1">
            &ldquo;Open When...&rdquo; Digital Letters
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setShowNewForm((v) => !v)}
          className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-roseGold/15 hover:bg-roseGold/25 border border-roseGold/40 text-roseGold text-sm font-semibold transition"
        >
          <Plus size={16} />
          <span>New Envelope</span>
        </button>
      </div>

      {showNewForm && (
        <form
          onSubmit={handleCreateLetter}
          className="glass-card-glow rounded-2xl p-5 space-y-3.5 animate-fade-up"
        >
          <input
            type="text"
            required
            placeholder='Title (e.g., "Open when you need a smile")'
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="w-full min-h-[44px] rounded-xl bg-obsidian/80 border border-slate-700 focus:border-neonPink px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <textarea
            rows={3}
            required
            placeholder="Write your heartfelt message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="w-full rounded-xl bg-obsidian/80 border border-slate-700 focus:border-neonPink px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowNewForm(false)}
              className="px-4 py-2 rounded-xl bg-white/5 text-sm text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-neonPink text-white text-sm font-semibold"
            >
              Seal Envelope
            </button>
          </div>
        </form>
      )}

      {/* Envelope Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {letters.map((letter) => (
          <button
            key={letter.id}
            type="button"
            onClick={() => openEnvelope(letter)}
            className="group text-left glass-card hover:border-neonPink/60 rounded-2xl p-6 transition transform hover:-translate-y-1 shadow-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-crimsonRose/30 to-roseGold/20 border border-roseGold/40 flex items-center justify-center text-neonPink group-hover:scale-110 transition">
                <Mail size={22} />
              </div>
              <span className="text-[11px] font-mono text-roseGold/80">{letter.tag}</span>
            </div>

            <h3 className="font-serif text-xl font-bold text-white group-hover:text-roseGold transition">
              {letter.title}
            </h3>
            <p className="text-xs text-slate-400 mt-2">Tap to break the seal &amp; read</p>
          </button>
        ))}
      </div>

      {/* Opened Letter Modal */}
      {activeLetter && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 bg-black/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveLetterId(null)}
        >
          <div
            className="w-full max-w-lg my-auto glass-card-glow rounded-3xl p-6 sm:p-8 space-y-5 animate-letter-open"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-neonPink/20 border border-neonPink/40 flex items-center justify-center text-neonPink shrink-0">
                  <MailOpen size={20} />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-roseGold">
                    {activeLetter.tag}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                    {activeLetter.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveLetterId(null)}
                aria-label="Close letter"
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300"
              >
                <X size={18} />
              </button>
            </div>

            {isEditing ? (
              <div className="space-y-3">
                <textarea
                  rows={5}
                  value={draftMessage}
                  onChange={(e) => setDraftMessage(e.target.value)}
                  className="w-full rounded-xl bg-obsidian/80 border border-neonPink px-4 py-3 text-sm sm:text-base text-white focus:outline-none"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 rounded-xl bg-white/5 text-sm text-slate-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={saveEdit}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-neonPink text-white text-sm font-semibold"
                  >
                    <Check size={15} />
                    <span>Save Letter</span>
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="font-cormorant italic text-lg sm:text-2xl text-slate-100 leading-relaxed whitespace-pre-line">
                  {activeLetter.message}
                </p>
                <div className="flex justify-end pt-2 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => {
                      setDraftMessage(activeLetter.message);
                      setIsEditing(true);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-roseGold hover:text-white transition"
                  >
                    <Pencil size={13} />
                    <span>Edit Message</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
