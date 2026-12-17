import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export function AudioControl({ isPlaying, onToggle }) {
  return (
    <button
      type="button"
      className={`audio-control-btn ${isPlaying ? 'is-playing' : ''}`}
      onClick={onToggle}
      aria-label={isPlaying ? 'Mute dramatic background music' : 'Unmute dramatic background music'}
      title={isPlaying ? 'Mute Dramatic Score' : 'Play Dramatic Score'}
    >
      <span className="audio-icon-wrap">
        {isPlaying ? <Volume2 size={17} /> : <VolumeX size={17} />}
      </span>
      <span className="audio-label">
        {isPlaying ? 'Dramatic Score: ON' : 'Dramatic Score: MUTED'}
      </span>
      <span className="audio-eq" aria-hidden="true">
        <span className="eq-bar" />
        <span className="eq-bar" />
        <span className="eq-bar" />
      </span>
    </button>
  );
}
