import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2, Music2, Upload } from 'lucide-react';
import { romanticAudio } from '../utils/romanticAudio';

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [songTitle, setSongTitle] = useState(romanticAudio.songTitle);
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [mp3Url, setMp3Url] = useState('');
  const audioFileRef = useRef(null);

  const handleToggle = () => {
    const playing = romanticAudio.toggle();
    setIsPlaying(playing);
  };

  const handleVolume = (val) => {
    setVolume(val);
    romanticAudio.setVolume(val);
  };

  const handleCustomFile = (file) => {
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    const title = romanticAudio.loadCustomSource(
      objectUrl,
      file.name.replace(/\.[^/.]+$/, '')
    );
    setSongTitle(title);
    setIsPlaying(true);
    setShowCustomInput(false);
  };

  const handleLoadUrl = (e) => {
    e.preventDefault();
    if (!mp3Url.trim()) return;
    const title = romanticAudio.loadCustomSource(mp3Url.trim(), 'Our Custom Song');
    setSongTitle(title);
    setIsPlaying(true);
    setMp3Url('');
    setShowCustomInput(false);
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 max-w-[calc(100vw-2rem)] no-print">
      {showCustomInput && (
        <div className="mb-2 glass-card-glow rounded-2xl p-3.5 w-72 space-y-2.5 animate-fade-up">
          <p className="text-[11px] font-bold uppercase tracking-wider text-roseGold">
            Load Custom Romantic Audio
          </p>
          <form onSubmit={handleLoadUrl} className="flex gap-1.5">
            <input
              type="url"
              value={mp3Url}
              onChange={(e) => setMp3Url(e.target.value)}
              placeholder="Paste MP3 URL..."
              className="flex-1 rounded-lg bg-obsidian border border-slate-700 px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-neonPink"
            />
            <button
              type="submit"
              className="px-2.5 py-1.5 rounded-lg bg-neonPink text-white text-xs font-semibold"
            >
              Load
            </button>
          </form>
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <button
              type="button"
              onClick={() => audioFileRef.current?.click()}
              className="inline-flex items-center gap-1 text-roseGold hover:underline"
            >
              <Upload size={12} />
              <span>Pick local MP3/audio</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const title = romanticAudio.useBuiltInMelody();
                setSongTitle(title);
                setIsPlaying(true);
                setShowCustomInput(false);
              }}
              className="text-slate-400 hover:text-white"
            >
              Reset Melody
            </button>
          </div>
          <input
            ref={audioFileRef}
            type="file"
            accept="audio/*"
            className="hidden"
            onChange={(e) => handleCustomFile(e.target.files?.[0])}
          />
        </div>
      )}

      <div className="glass-card-glow rounded-full px-3.5 py-2 flex items-center gap-3 shadow-2xl">
        <button
          type="button"
          onClick={handleToggle}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          className="w-9 h-9 rounded-full bg-gradient-to-r from-crimsonRose to-neonPink text-white flex items-center justify-center shadow hover:brightness-110 transition shrink-0"
        >
          {isPlaying ? <Pause size={15} /> : <Play size={15} className="ml-0.5" />}
        </button>

        <button
          type="button"
          onClick={() => setShowCustomInput((v) => !v)}
          className="text-left min-w-0 max-w-[140px] sm:max-w-[190px]"
          title="Click to switch MP3 or local audio file"
        >
          <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-roseGold font-semibold">
            <Music2 size={10} />
            <span>{isPlaying ? 'Now Playing' : 'Paused'}</span>
          </span>
          <span className="block truncate text-xs font-medium text-white">{songTitle}</span>
        </button>

        <div className="hidden sm:flex items-center gap-1.5 pl-1 border-l border-white/10">
          <Volume2 size={14} className="text-roseGold" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => handleVolume(parseFloat(e.target.value))}
            aria-label="Music volume"
            className="w-16 accent-neonPink cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
