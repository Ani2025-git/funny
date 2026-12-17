import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { PROJECT_INFO, SCENES_META } from '../../data/storyData';

export function PersistentHud({
  currentScene,
  isAudioEnabled,
  isMuted,
  volume,
  onToggleMute,
  onVolumeChange,
}) {
  const sceneMeta = SCENES_META.find((s) => s.id === currentScene) || SCENES_META[0];
  const isEmotionalAct = currentScene >= 5;

  return (
    <header className="hud-bar no-print">
      <div className="hud-brand">
        <span className="hud-logo-dot" />
        <span className="hud-title">{PROJECT_INFO.websiteName}</span>
        <span className={`hud-act-pill ${isEmotionalAct ? 'is-emotional' : ''}`}>
          {sceneMeta.act}
        </span>
      </div>

      <div className="hud-progress-dots" aria-label={`Scene ${currentScene} of ${SCENES_META.length}`}>
        {SCENES_META.map((s) => (
          <span
            key={s.id}
            title={`Scene ${s.id}: ${s.label}`}
            className={`progress-pip ${
              s.id === currentScene ? 'is-active' : s.id < currentScene ? 'is-done' : ''
            }`}
          />
        ))}
      </div>

      <div className="hud-audio-controls">
        {isAudioEnabled && (
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={isMuted ? 0 : volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            className="hud-volume-slider"
            aria-label="Audio volume"
          />
        )}
        <button
          type="button"
          className="hud-audio-btn"
          onClick={onToggleMute}
          aria-label={isMuted || !isAudioEnabled ? 'Unmute audio' : 'Mute audio'}
        >
          {isMuted || !isAudioEnabled ? <VolumeX size={16} /> : <Volume2 size={16} />}
          <span>{!isAudioEnabled ? 'Audio Off' : isMuted ? 'Muted' : 'Sound On'}</span>
        </button>
      </div>
    </header>
  );
}
