import { DJScene } from './scene/DJScene.js';
import { AudioEngine } from './audio/AudioEngine.js';
import { UIController } from './ui/UIController.js';

function initApp() {
  const container = document.getElementById('canvas-container');
  if (!container) {
    console.error('Canvas container not found');
    return;
  }
  
  // 1. Initialize 3D Scene
  const djScene = new DJScene(container);

  // 2. Initialize Audio Engine & UI Controller
  let uiController = null;

  const audioEngine = new AudioEngine(
    (track, queue, totalTracks) => {
      if (uiController) {
        uiController.onTrackChanged(track, queue, totalTracks);
      }
    },
    (isTransitioning, fromDeck, toDeck, nextTrack, mixStyle) => {
      if (uiController) {
        uiController.onTransition(isTransitioning, fromDeck, toDeck, nextTrack, mixStyle);
      }
    }
  );

  uiController = new UIController(audioEngine, djScene);

  // 3. Main Animation & Audio-Reactivity Render Loop
  function animate() {
    requestAnimationFrame(animate);

    // Analyze current audio frequencies & beats
    const audioAnalysis = audioEngine.update();

    // Pass live track metadata, progress and duration to 3D stage screen
    djScene.setTrackInfo(
      audioEngine.currentTrack,
      audioEngine.nextTrack,
      audioEngine.elapsedTime,
      audioEngine.duration
    );

    // Update UI track progress, dual deck waveforms & VU meters
    if (audioEngine.isPlaying || audioEngine.isCrossfading) {
      uiController.updateProgress(audioEngine.elapsedTime, audioEngine.duration, audioAnalysis);
    }

    // Update 3D Scene elements (DJ movements, speakers, neons, lights, stage screen)
    djScene.update(audioAnalysis, audioEngine.isPlaying);
  }

  animate();
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// Register PWA Service Worker for seamless offline shell loading
if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.warn('[SW] Registration note:', err);
    });
  });
}

