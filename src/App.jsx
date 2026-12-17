import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { cinematicAudio } from './utils/cinematicAudio';
import { PersistentHud } from './components/shared/PersistentHud';
import { SceneOneEmergency } from './components/scenes/SceneOneEmergency';
import { SceneTwoLetter } from './components/scenes/SceneTwoLetter';
import { SceneThreeInvestigation } from './components/scenes/SceneThreeInvestigation';
import { SceneFourCourtroom } from './components/scenes/SceneFourCourtroom';
import { SceneFiveVerdict } from './components/scenes/SceneFiveVerdict';
import { SceneSixFarewell } from './components/scenes/SceneSixFarewell';
import { SceneSevenEnding } from './components/scenes/SceneSevenEnding';

export default function App() {
  const [scene, setScene] = useState(1);
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.65);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const curtainRef = useRef(null);

  const handleActivateDrama = () => {
    const ok = cinematicAudio.activateDrama();
    if (ok) {
      setIsAudioEnabled(true);
      setIsMuted(false);
    }
  };

  const handleToggleMute = () => {
    if (!isAudioEnabled) {
      handleActivateDrama();
      return;
    }
    const unmuted = cinematicAudio.toggleMute();
    setIsMuted(!unmuted);
  };

  const handleVolumeChange = (val) => {
    setVolume(val);
    cinematicAudio.setVolume(val);
    if (val > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const goToScene = (targetScene) => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    // Fade out Act 1 audio cleanly when leaving Scene 1 or entering Scene 5 silence
    if (scene === 1) {
      cinematicAudio.fadeMusicTo(0.25, 0.45);
    }

    const curtain = curtainRef.current;
    if (curtain) {
      gsap
        .timeline()
        .set(curtain, { display: 'block', opacity: 0 })
        .to(curtain, {
          opacity: 1,
          duration: 0.45,
          ease: 'power2.inOut',
          onComplete: () => {
            setScene(targetScene);
            window.scrollTo({ top: 0, behavior: 'instant' });
            if (targetScene >= 2 && targetScene <= 4 && isAudioEnabled) {
              cinematicAudio.setMood('comedy');
            }
          },
        })
        .to(curtain, {
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out',
          onComplete: () => {
            gsap.set(curtain, { display: 'none' });
            setIsTransitioning(false);
          },
        });
    } else {
      setScene(targetScene);
      setIsTransitioning(false);
    }
  };

  const handleReplay = () => {
    cinematicAudio.stopRain(0.6);
    if (isAudioEnabled) {
      cinematicAudio.setMood('comedy');
    }
    goToScene(1);
  };

  return (
    <div className="story-shell">
      <PersistentHud
        currentScene={scene}
        isAudioEnabled={isAudioEnabled}
        isMuted={isMuted}
        volume={volume}
        onToggleMute={handleToggleMute}
        onVolumeChange={handleVolumeChange}
      />

      {/* GSAP Fade-to-black curtain overlay */}
      <div
        ref={curtainRef}
        className="scene-curtain"
        style={{ display: 'none', opacity: 0 }}
        aria-hidden="true"
      />

      <main className="scene-stage">
        {scene === 1 && (
          <SceneOneEmergency
            isAudioEnabled={isAudioEnabled}
            onActivateDrama={handleActivateDrama}
            onNextScene={() => goToScene(2)}
          />
        )}
        {scene === 2 && <SceneTwoLetter onNextScene={() => goToScene(3)} />}
        {scene === 3 && <SceneThreeInvestigation onNextScene={() => goToScene(4)} />}
        {scene === 4 && <SceneFourCourtroom onNextScene={() => goToScene(5)} />}
        {scene === 5 && <SceneFiveVerdict onNextScene={() => goToScene(6)} />}
        {scene === 6 && <SceneSixFarewell onNextScene={() => goToScene(7)} />}
        {scene === 7 && <SceneSevenEnding onReplay={handleReplay} />}
      </main>
    </div>
  );
}
