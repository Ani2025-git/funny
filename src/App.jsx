import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Heart,
  Lock,
  Download,
  Upload,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { REGISTRY_CONFIG } from './data/loveRegistryData';
import {
  STORAGE_KEYS,
  exportBackupJson,
  getInitialData,
  saveToStorage,
} from './utils/storage';
import { FloatingParticles } from './components/FloatingParticles';
import { PasscodeLock } from './components/PasscodeLock';
import { HeroLoveTimer } from './components/HeroLoveTimer';
import { LoveCertificate } from './components/LoveCertificate';
import { RelationshipTimeline } from './components/RelationshipTimeline';
import { MemoryGallery } from './components/MemoryGallery';
import { LoveNotesBoard } from './components/LoveNotesBoard';
import { BucketList } from './components/BucketList';
import { OpenWhenLetters } from './components/OpenWhenLetters';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(() => {
    try {
      return window.sessionStorage.getItem(STORAGE_KEYS.unlocked) === '1';
    } catch {
      return false;
    }
  });

  const initial = getInitialData();
  const [milestones, setMilestones] = useState(initial.milestones);
  const [photos, setPhotos] = useState(initial.photos);
  const [notes, setNotes] = useState(initial.notes);
  const [bucketList, setBucketList] = useState(initial.bucketList);
  const [letters, setLetters] = useState(initial.letters);

  const [backupNotice, setBackupNotice] = useState(null); // { type: 'ok' | 'err', text: string }
  const importInputRef = useRef(null);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.milestones, milestones);
  }, [milestones]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.photos, photos);
  }, [photos]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.notes, notes);
  }, [notes]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.bucketList, bucketList);
  }, [bucketList]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.letters, letters);
  }, [letters]);

  const showNotice = (type, text) => {
    setBackupNotice({ type, text });
    window.setTimeout(() => setBackupNotice(null), 3500);
  };

  const handleUnlock = () => {
    try {
      window.sessionStorage.setItem(STORAGE_KEYS.unlocked, '1');
    } catch {
      // Ignore storage failures
    }
    setIsUnlocked(true);
    confetti({
      particleCount: 85,
      spread: 80,
      origin: { y: 0.55 },
      colors: ['#fb7185', '#e8b4b8', '#be123c', '#ffffff'],
    });
  };

  const handleLock = () => {
    try {
      window.sessionStorage.removeItem(STORAGE_KEYS.unlocked);
    } catch {
      // Ignore
    }
    setIsUnlocked(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleExportBackup = () => {
    exportBackupJson({
      milestones,
      photos,
      notes,
      bucketList,
      letters,
    });
    showNotice('ok', 'Backup JSON exported safely!');
  };

  const handleImportBackup = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target?.result || '{}');
        const payload = parsed.data || parsed;
        if (Array.isArray(payload.milestones)) setMilestones(payload.milestones);
        if (Array.isArray(payload.photos)) setPhotos(payload.photos);
        if (Array.isArray(payload.notes)) setNotes(payload.notes);
        if (Array.isArray(payload.bucketList)) setBucketList(payload.bucketList);
        if (Array.isArray(payload.letters)) setLetters(payload.letters);
        showNotice('ok', 'Backup restored successfully!');
      } catch {
        showNotice('err', 'Invalid backup JSON file.');
      } finally {
        if (importInputRef.current) importInputRef.current.value = '';
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen relative flex flex-col overflow-x-hidden">
      <FloatingParticles />

      {!isUnlocked ? (
        <PasscodeLock onUnlock={handleUnlock} />
      ) : (
        <div className="relative z-10 flex flex-col min-h-screen animate-fade-up">
          {/* Top Glass Navigation & Backup Controls */}
          <header className="sticky top-0 z-40 bg-obsidian/80 backdrop-blur-xl border-b border-roseGold/20 no-print">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
              <a
                href="#love-timer"
                className="inline-flex items-center gap-2 font-serif text-base sm:text-lg font-bold text-white"
              >
                <Heart size={18} className="text-neonPink fill-current" />
                <span>Love Registry</span>
                <span className="hidden sm:inline text-xs font-mono text-roseGold/80">
                  #{REGISTRY_CONFIG.registryId}
                </span>
              </a>

              <nav
                aria-label="Registry sections"
                className="hidden lg:flex items-center gap-5 text-xs font-medium text-slate-300"
              >
                <a href="#love-timer" className="hover:text-roseGold transition">Timer</a>
                <a href="#certificate" className="hover:text-roseGold transition">Certificate</a>
                <a href="#timeline" className="hover:text-roseGold transition">Timeline</a>
                <a href="#gallery" className="hover:text-roseGold transition">Gallery</a>
                <a href="#notes" className="hover:text-roseGold transition">Notes</a>
                <a href="#bucket-list" className="hover:text-roseGold transition">Bucket List</a>
                <a href="#letters" className="hover:text-roseGold transition">Letters</a>
              </nav>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportBackup}
                  title="Export JSON Backup"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-roseGold/15 border border-white/10 text-xs font-medium text-roseGold transition"
                >
                  <Download size={13} />
                  <span className="hidden sm:inline">Export</span>
                </button>

                <button
                  type="button"
                  onClick={() => importInputRef.current?.click()}
                  title="Import JSON Backup"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-roseGold/15 border border-white/10 text-xs font-medium text-roseGold transition"
                >
                  <Upload size={13} />
                  <span className="hidden sm:inline">Import</span>
                </button>
                <input
                  ref={importInputRef}
                  type="file"
                  accept="application/json,.json"
                  className="hidden"
                  onChange={(e) => handleImportBackup(e.target.files?.[0])}
                />

                <button
                  type="button"
                  onClick={handleLock}
                  title="Lock Registry"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-crimsonRose/20 hover:bg-crimsonRose/35 border border-neonPink/40 text-xs font-medium text-white transition"
                >
                  <Lock size={13} />
                  <span className="hidden sm:inline">Lock</span>
                </button>
              </div>
            </div>
          </header>

          {/* Backup Status Toast */}
          {backupNotice && (
            <div className="fixed top-16 right-4 z-50 no-print">
              <div
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold shadow-xl backdrop-blur-md ${
                  backupNotice.type === 'ok'
                    ? 'bg-emerald-950/90 border-emerald-400/50 text-emerald-200'
                    : 'bg-rose-950/90 border-rose-400/50 text-rose-200'
                }`}
              >
                {backupNotice.type === 'ok' ? (
                  <CheckCircle2 size={15} />
                ) : (
                  <AlertCircle size={15} />
                )}
                <span>{backupNotice.text}</span>
              </div>
            </div>
          )}

          {/* Main Content Sections */}
          <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16 sm:space-y-20">
            <HeroLoveTimer />

            <LoveCertificate />

            <RelationshipTimeline
              milestones={milestones}
              onAdd={(item) => setMilestones((prev) => [...prev, item])}
              onUpdate={(updated) =>
                setMilestones((prev) =>
                  prev.map((m) => (m.id === updated.id ? updated : m))
                )
              }
              onDelete={(id) =>
                setMilestones((prev) => prev.filter((m) => m.id !== id))
              }
            />

            <MemoryGallery
              photos={photos}
              onAddPhoto={(photo) => setPhotos((prev) => [photo, ...prev])}
              onDeletePhoto={(id) =>
                setPhotos((prev) => prev.filter((p) => p.id !== id))
              }
            />

            <LoveNotesBoard
              notes={notes}
              onAddNote={(note) => setNotes((prev) => [note, ...prev])}
              onTogglePin={(id) =>
                setNotes((prev) =>
                  prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n))
                )
              }
              onDeleteNote={(id) =>
                setNotes((prev) => prev.filter((n) => n.id !== id))
              }
            />

            <BucketList
              items={bucketList}
              onAddItem={(item) => setBucketList((prev) => [...prev, item])}
              onToggleItem={(id) =>
                setBucketList((prev) =>
                  prev.map((b) => (b.id === id ? { ...b, done: !b.done } : b))
                )
              }
              onDeleteItem={(id) =>
                setBucketList((prev) => prev.filter((b) => b.id !== id))
              }
            />

            <OpenWhenLetters
              letters={letters}
              onUpdateLetter={(updated) =>
                setLetters((prev) =>
                  prev.map((l) => (l.id === updated.id ? updated : l))
                )
              }
              onAddLetter={(letter) => setLetters((prev) => [...prev, letter])}
            />
          </main>

          {/* Footer with Backup Reminder */}
          <footer className="border-t border-roseGold/15 bg-obsidian/80 py-8 px-4 text-center space-y-3 pb-24 no-print">
            <p className="font-cormorant italic text-lg text-roseGold">
              {REGISTRY_CONFIG.partnerA} ❤️ {REGISTRY_CONFIG.partnerB} • Registered{' '}
              {REGISTRY_CONFIG.startDateDisplay}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleExportBackup}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-roseGold/15 border border-roseGold/30 text-xs font-semibold text-roseGold transition"
              >
                <Download size={14} />
                <span>Export Backup (JSON)</span>
              </button>
              <button
                type="button"
                onClick={() => importInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-roseGold/15 border border-roseGold/30 text-xs font-semibold text-roseGold transition"
              >
                <Upload size={14} />
                <span>Import Backup (JSON)</span>
              </button>
            </div>
            <p className="text-[11px] text-slate-500">
              Registry ID {REGISTRY_CONFIG.registryId} • All memories persisted locally in your
              browser
            </p>
          </footer>

          <MusicPlayer />
        </div>
      )}
    </div>
  );
}
