import { WaveformController } from './WaveformController.js';
import { JogWheelController } from './JogWheelController.js';
import { MobileMenuController } from './MobileMenuController.js';

export class UIController {
  constructor(audioEngine, djScene) {
    this.audioEngine = audioEngine;
    this.djScene = djScene;

    // Overlay
    this.overlay = document.getElementById('start-overlay');
    this.btnStart = document.getElementById('btn-start-stream');

    // Header tools
    this.waveIndicator = document.getElementById('wave-indicator');
    this.queueDrawer = document.getElementById('queue-drawer');
    this.btnQueueToggle = document.getElementById('btn-queue-toggle');
    this.queueCloseBtn = document.getElementById('queue-close-btn');
    this.queueList = document.getElementById('queue-list');
    this.btnModeDj = document.getElementById('btn-mode-dj');
    this.btnModeRadio = document.getElementById('btn-mode-radio');
    this.transitionBanner = document.getElementById('transition-banner');
    this.transitionText = document.getElementById('transition-text');

    // Toolbars
    this.camButtons = document.querySelectorAll('.cam-btn');

    // --- DECK A CONTROLS ---
    this.deckAUnit = document.getElementById('deck-a-unit');
    this.deckATitle = document.getElementById('deck-a-title');
    this.deckAArtist = document.getElementById('deck-a-artist');
    this.deckAState = document.getElementById('deck-a-state');
    this.deckABpm = document.getElementById('deck-a-bpm');
    this.deckAPitchVal = document.getElementById('deck-a-pitch-val');
    this.deckAPitch = document.getElementById('deck-a-pitch');
    this.deckAPitchReset = document.getElementById('deck-a-pitch-reset');
    this.deckATempoPlus = document.getElementById('deck-a-tempo-plus');
    this.deckATempoMinus = document.getElementById('deck-a-tempo-minus');
    this.deckACanvas = document.getElementById('deck-a-canvas');
    this.deckAWaveWrap = document.getElementById('deck-a-waveform-wrap');
    this.deckATimeCur = document.getElementById('deck-a-time-cur');
    this.deckATimeRem = document.getElementById('deck-a-time-rem');
    this.deckAJog = document.getElementById('deck-a-jog');
    this.deckAJogBpm = document.getElementById('deck-a-jog-bpm');
    this.deckAJogPitch = document.getElementById('deck-a-jog-pitch');
    this.deckACue = document.getElementById('deck-a-cue');
    this.deckAPlay = document.getElementById('deck-a-play');
    this.deckASync = document.getElementById('deck-a-sync');
    this.deckALoop4 = document.getElementById('deck-a-loop-4');
    this.deckALoop8 = document.getElementById('deck-a-loop-8');
    this.deckAFxToggle = document.getElementById('deck-a-fx-toggle');

    // --- DECK B CONTROLS ---
    this.deckBUnit = document.getElementById('deck-b-unit');
    this.deckBTitle = document.getElementById('deck-b-title');
    this.deckBArtist = document.getElementById('deck-b-artist');
    this.deckBState = document.getElementById('deck-b-state');
    this.deckBBpm = document.getElementById('deck-b-bpm');
    this.deckBPitchVal = document.getElementById('deck-b-pitch-val');
    this.deckBPitch = document.getElementById('deck-b-pitch');
    this.deckBPitchReset = document.getElementById('deck-b-pitch-reset');
    this.deckBTempoPlus = document.getElementById('deck-b-tempo-plus');
    this.deckBTempoMinus = document.getElementById('deck-b-tempo-minus');
    this.deckBCanvas = document.getElementById('deck-b-canvas');
    this.deckBWaveWrap = document.getElementById('deck-b-waveform-wrap');
    this.deckBTimeCur = document.getElementById('deck-b-time-cur');
    this.deckBTimeRem = document.getElementById('deck-b-time-rem');
    this.deckBJog = document.getElementById('deck-b-jog');
    this.deckBJogBpm = document.getElementById('deck-b-jog-bpm');
    this.deckBJogPitch = document.getElementById('deck-b-jog-pitch');
    this.deckBCue = document.getElementById('deck-b-cue');
    this.deckBPlay = document.getElementById('deck-b-play');
    this.deckBSync = document.getElementById('deck-b-sync');
    this.deckBLoop4 = document.getElementById('deck-b-loop-4');
    this.deckBLoop8 = document.getElementById('deck-b-loop-8');
    this.deckBFxToggle = document.getElementById('deck-b-fx-toggle');

    // --- PIONEER DJM MIXER CONTROLS ---
    this.faderCh1 = document.getElementById('fader-ch1');
    this.vuMeterCh1Leds = document.querySelectorAll('#vu-meter-ch1 .led');
    this.faderCh2 = document.getElementById('fader-ch2');
    this.vuMeterCh2Leds = document.querySelectorAll('#vu-meter-ch2 .led');

    this.masterVuL = document.querySelectorAll('#master-vu-l .led');
    this.masterVuR = document.querySelectorAll('#master-vu-r .led');
    this.btnMixNow = document.getElementById('btn-mix-now');
    this.btnPrev = document.getElementById('btn-prev');
    this.btnNext = document.getElementById('btn-next');
    this.btnMixerPlay = document.getElementById('btn-mixer-play');
    this.btnMute = document.getElementById('btn-mute');
    this.iconVol = document.getElementById('icon-vol');
    this.iconMute = document.getElementById('icon-mute');
    this.btnFullscreen = document.getElementById('btn-fullscreen');

    this.crossfaderTrack = document.getElementById('crossfader-track');
    this.crossfaderCap = document.getElementById('crossfader-cap');

    // Bottom Utility Bar
    this.btnAutoDj = document.getElementById('btn-auto-dj');
    this.btnRecord = document.getElementById('btn-record');
    this.btnSplit = document.getElementById('btn-split');
    this.horizVuBars = document.querySelectorAll('.horiz-vu-bar');

    // Radio Mode Console Elements (100% Mockup)
    this.radioModeConsole = document.getElementById('radio-mode-console');
    this.djStation = document.querySelector('.hardware-dj-station');
    this.mobileDeckTabs = document.getElementById('mobile-deck-tabs');
    this.bottomUtilityBar = document.querySelector('.bottom-utility-bar');
    this.radioTrackTitle = document.getElementById('radio-track-title');
    this.radioTrackArtist = document.getElementById('radio-track-artist');
    this.btnRadioPrev = document.getElementById('btn-radio-prev');
    this.btnRadioPlay = document.getElementById('btn-radio-play');
    this.btnRadioNext = document.getElementById('btn-radio-next');
    this.radioWaveformCanvas = document.getElementById('radio-waveform-canvas');
    this.radioWaveformWrap = document.getElementById('radio-waveform-wrap');
    this.radioTimeCur = document.getElementById('radio-time-cur');
    this.radioTimeTotal = document.getElementById('radio-time-total');
    this.radioEqPreset = document.getElementById('radio-eq-preset');
    this.btnRadioEqToggle = document.getElementById('btn-radio-eq-toggle');
    this.radioHpSegs = document.querySelectorAll('#radio-hp-meter .r-seg');
    this.radioMasterVuLSegs = document.querySelectorAll('.r-row-l .r-seg');
    this.radioMasterVuRSegs = document.querySelectorAll('.r-row-r .r-seg');

    this.waveform = new WaveformController(audioEngine, this.deckAWaveWrap, this.deckBWaveWrap, this.deckACanvas, this.deckBCanvas, this.radioWaveformCanvas, this.radioWaveformWrap);
    
    this.jogWheel = new JogWheelController(
      audioEngine,
      this.deckAJog, this.deckBJog,
      this.deckAJogBpm, this.deckBJogBpm,
      this.deckAJogPitch, this.deckBJogPitch,
      this.deckAPitch, this.deckBPitch,
      this.deckAPitchVal, this.deckBPitchVal,
      this.deckAPitchReset, this.deckBPitchReset,
      this.deckATempoPlus, this.deckATempoMinus,
      this.deckBTempoPlus, this.deckBTempoMinus
    );

    this.mobileMenu = new MobileMenuController(audioEngine, djScene);

    this.initHardwareEvents();
    this.initGenreControls();
    this.initOfflineController();
    this.initStatsController();
    this.initLiveController();
    this.updateVolumeIcons(this.audioEngine.isMuted);
  }

  initLiveController() {
    this.btnLiveToggle = document.getElementById('btn-live-toggle');
    this.btnLiveToggleText = document.getElementById('btn-live-toggle-text');

    if (this.btnLiveToggle) {
      this.btnLiveToggle.addEventListener('click', () => {
        this.audioEngine.toggleLiveMode();
      });
    }

    this.audioEngine.onLiveStateChange = (liveInfo, isListeningLive) => {
      if (!this.btnLiveToggle) return;
      if (liveInfo?.active) {
        this.btnLiveToggle.classList.remove('hidden');
        this.btnLiveToggle.classList.toggle('active', Boolean(isListeningLive));
        if (this.btnLiveToggleText) {
          this.btnLiveToggleText.textContent = isListeningLive ? 'LIVE ON' : 'JOIN LIVE';
        }
        this.btnLiveToggle.title = `${liveInfo.artist} — ${liveInfo.title} (click to ${isListeningLive ? 'return to AutoDJ' : 'listen live'})`;
      } else {
        this.btnLiveToggle.classList.add('hidden');
        this.btnLiveToggle.classList.remove('active');
      }
      if (this.stationOnAirText) {
        this.stationOnAirText.textContent = isListeningLive ? 'LIVE SET' : (this.audioEngine.isOnline ? 'ON AIR' : 'OFF AIR');
      }
    };
  }

  formatCompactCount(value) {
    const n = Math.max(0, Math.floor(Number(value) || 0));
    if (n >= 1000000) return `${(n / 1000000).toFixed(n >= 10000000 ? 0 : 1)}M`;
    if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}K`;
    return String(n);
  }

  initStatsController() {
    this.statsPill = document.getElementById('station-stats-pill');
    this.statListeningEl = document.getElementById('stat-listening-count');
    this.statVisitsEl = document.getElementById('stat-visits-count');
    this.mStatListeningEl = document.getElementById('m-stat-listening');
    this.mStatOnlineEl = document.getElementById('m-stat-online');
    this.mStatVisitsEl = document.getElementById('m-stat-visits');
    this.aboutStatListeningEl = document.getElementById('about-stat-listening');
    this.aboutStatOnlineEl = document.getElementById('about-stat-online');
    this.aboutStatVisitsEl = document.getElementById('about-stat-visits');

    this.audioEngine.onStatsUpdate = (stats) => this.updateStatsUI(stats);
    if (this.audioEngine.stats) {
      this.updateStatsUI(this.audioEngine.stats);
    }
  }

  updateStatsUI(stats) {
    if (!stats) return;
    const online = Math.max(0, Math.floor(Number(stats.online) || 0));
    const listening = Math.max(0, Math.floor(Number(stats.listening) || 0));
    const totalVisits = Math.max(0, Math.floor(Number(stats.totalVisits) || 0));

    if (this.statListeningEl) this.statListeningEl.textContent = this.formatCompactCount(listening);
    if (this.statVisitsEl) this.statVisitsEl.textContent = this.formatCompactCount(totalVisits);
    if (this.statsPill) {
      this.statsPill.title = `Слушают сейчас: ${listening} • На сайте: ${online} • Всего визитов: ${totalVisits}`;
    }

    if (this.mStatListeningEl) this.mStatListeningEl.textContent = String(listening);
    if (this.mStatOnlineEl) this.mStatOnlineEl.textContent = String(online);
    if (this.mStatVisitsEl) this.mStatVisitsEl.textContent = String(totalVisits);

    if (this.aboutStatListeningEl) this.aboutStatListeningEl.textContent = String(listening);
    if (this.aboutStatOnlineEl) this.aboutStatOnlineEl.textContent = String(online);
    if (this.aboutStatVisitsEl) this.aboutStatVisitsEl.textContent = String(totalVisits);
  }


  initHardwareEvents() {
    const handleStart = async (e) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (this.overlay) {
        this.overlay.classList.add('hidden');
        this.overlay.style.display = 'none';
      }
      try {
        await this.audioEngine.start();
      } catch (err) {
        console.warn('Audio start error:', err);
      }
      this.updatePlayState(true);
    };

    if (this.btnStart) {
      this.btnStart.addEventListener('click', handleStart);
      this.btnStart.addEventListener('touchend', handleStart);
    }
    if (this.overlay) {
      this.overlay.addEventListener('click', (e) => {
        if (e.target === this.overlay) handleStart(e);
      });
    }

    // --- DECK A Hardware Events ---
    if (this.deckAPlay) {
      this.deckAPlay.addEventListener('click', () => {
        const isPlaying = this.audioEngine.togglePlayDeck('A');
        this.deckAPlay.classList.toggle('active-play', isPlaying);
        this.updatePlayState(isPlaying);
      });
    }
    if (this.deckACue) {
      this.deckACue.addEventListener('click', () => {
        this.audioEngine.cueDeck('A');
        if (this.deckAPlay) this.deckAPlay.classList.remove('active-play');
        this.updatePlayState(false);
      });
    }
    if (this.deckAPitch) {
      this.deckAPitch.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        this.audioEngine.setPitch('A', val);
        const pitchText = `${val >= 0 ? '+' : ''}${val.toFixed(1)}%`;
        if (this.deckAPitchVal) this.deckAPitchVal.textContent = pitchText;
        if (this.deckAJogPitch) this.deckAJogPitch.textContent = pitchText;
      });
    }
    if (this.deckAPitchReset) {
      this.deckAPitchReset.addEventListener('click', () => {
        if (this.deckAPitch) this.deckAPitch.value = 0;
        this.audioEngine.setPitch('A', 0);
        if (this.deckAPitchVal) this.deckAPitchVal.textContent = '+0.0%';
        if (this.deckAJogPitch) this.deckAJogPitch.textContent = '0.0%';
      });
    }
    if (this.deckATempoPlus) {
      this.deckATempoPlus.addEventListener('click', () => {
        if (this.deckAPitch) {
          this.deckAPitch.value = Math.min(8, parseFloat(this.deckAPitch.value) + 0.5);
          this.deckAPitch.dispatchEvent(new Event('input'));
        }
      });
    }
    if (this.deckATempoMinus) {
      this.deckATempoMinus.addEventListener('click', () => {
        if (this.deckAPitch) {
          this.deckAPitch.value = Math.max(-8, parseFloat(this.deckAPitch.value) - 0.5);
          this.deckAPitch.dispatchEvent(new Event('input'));
        }
      });
    }
    if (this.deckALoop4) {
      this.deckALoop4.addEventListener('click', () => {
        const active = this.audioEngine.toggleLoop('A', 4);
        this.deckALoop4.classList.toggle('active', active);
        if (this.deckALoop8) this.deckALoop8.classList.remove('active');
      });
    }
    if (this.deckALoop8) {
      this.deckALoop8.addEventListener('click', () => {
        const active = this.audioEngine.toggleLoop('A', 8);
        this.deckALoop8.classList.toggle('active', active);
        if (this.deckALoop4) this.deckALoop4.classList.remove('active');
      });
    }
    if (this.deckASync) {
      this.deckASync.addEventListener('click', () => {
        if (this.deckASync.classList.contains('active')) {
          this.audioEngine.setPitch('A', 0, { isAutoSync: false });
          this.deckASync.classList.remove('active');
        } else {
          const result = this.audioEngine.syncDeckTo('A', 'B', { isAutoSync: false });
          this.deckASync.classList.toggle('active', Boolean(result.synced));
          if (this.deckBSync) this.deckBSync.classList.remove('active');
        }
      });
    }
    // FX A Type and Toggle
    const deckAFxType = document.getElementById('deck-a-fx-type');
    if (deckAFxType) {
      deckAFxType.addEventListener('change', (e) => this.audioEngine.setFXType('A', e.target.value));
    }
    if (this.deckAFxToggle) {
      this.deckAFxToggle.addEventListener('click', () => {
        const enabled = !this.deckAFxToggle.classList.contains('active');
        this.deckAFxToggle.classList.toggle('active', enabled);
        this.audioEngine.setFXToggle('A', enabled);
      });
    }

    // --- DECK B Hardware Events ---
    if (this.deckBPlay) {
      this.deckBPlay.addEventListener('click', () => {
        const isPlaying = this.audioEngine.togglePlayDeck('B');
        this.deckBPlay.classList.toggle('active-play', isPlaying);
        this.updatePlayState(isPlaying);
      });
    }
    if (this.deckBCue) {
      this.deckBCue.addEventListener('click', () => {
        this.audioEngine.cueDeck('B');
        if (this.deckBPlay) this.deckBPlay.classList.remove('active-play');
        this.updatePlayState(false);
      });
    }
    if (this.deckBPitch) {
      this.deckBPitch.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        this.audioEngine.setPitch('B', val);
        const pitchText = `${val >= 0 ? '+' : ''}${val.toFixed(1)}%`;
        if (this.deckBPitchVal) this.deckBPitchVal.textContent = pitchText;
        if (this.deckBJogPitch) this.deckBJogPitch.textContent = pitchText;
      });
    }
    if (this.deckBPitchReset) {
      this.deckBPitchReset.addEventListener('click', () => {
        if (this.deckBPitch) this.deckBPitch.value = 0;
        this.audioEngine.setPitch('B', 0);
        if (this.deckBPitchVal) this.deckBPitchVal.textContent = '+0.0%';
        if (this.deckBJogPitch) this.deckBJogPitch.textContent = '0.0%';
      });
    }
    if (this.deckBTempoPlus) {
      this.deckBTempoPlus.addEventListener('click', () => {
        if (this.deckBPitch) {
          this.deckBPitch.value = Math.min(8, parseFloat(this.deckBPitch.value) + 0.5);
          this.deckBPitch.dispatchEvent(new Event('input'));
        }
      });
    }
    if (this.deckBTempoMinus) {
      this.deckBTempoMinus.addEventListener('click', () => {
        if (this.deckBPitch) {
          this.deckBPitch.value = Math.max(-8, parseFloat(this.deckBPitch.value) - 0.5);
          this.deckBPitch.dispatchEvent(new Event('input'));
        }
      });
    }
    if (this.deckBLoop4) {
      this.deckBLoop4.addEventListener('click', () => {
        const active = this.audioEngine.toggleLoop('B', 4);
        this.deckBLoop4.classList.toggle('active', active);
        if (this.deckBLoop8) this.deckBLoop8.classList.remove('active');
      });
    }
    if (this.deckBLoop8) {
      this.deckBLoop8.addEventListener('click', () => {
        const active = this.audioEngine.toggleLoop('B', 8);
        this.deckBLoop8.classList.toggle('active', active);
        if (this.deckBLoop4) this.deckBLoop4.classList.remove('active');
      });
    }
    if (this.deckBSync) {
      this.deckBSync.addEventListener('click', () => {
        if (this.deckBSync.classList.contains('active')) {
          this.audioEngine.setPitch('B', 0, { isAutoSync: false });
          this.deckBSync.classList.remove('active');
        } else {
          const result = this.audioEngine.syncDeckTo('B', 'A', { isAutoSync: false });
          this.deckBSync.classList.toggle('active', Boolean(result.synced));
          if (this.deckASync) this.deckASync.classList.remove('active');
        }
      });
    }

    // Keep deck pitch slider & LCD readout synced when AudioEngine auto-matches tempo
    this.audioEngine.onPitchChange = (deck, pct, isAutoSync) => {
      const pitchText = `${pct >= 0 ? '+' : ''}${pct.toFixed(1)}%`;
      if (deck === 'A') {
        if (this.deckAPitch) this.deckAPitch.value = pct;
        if (this.deckAPitchVal) this.deckAPitchVal.textContent = pitchText;
        if (this.deckAJogPitch) this.deckAJogPitch.textContent = `${pct.toFixed(1)}%`;
        if (isAutoSync && this.deckASync) this.deckASync.classList.toggle('active', Math.abs(pct) >= 0.1);
      } else {
        if (this.deckBPitch) this.deckBPitch.value = pct;
        if (this.deckBPitchVal) this.deckBPitchVal.textContent = pitchText;
        if (this.deckBJogPitch) this.deckBJogPitch.textContent = `${pct.toFixed(1)}%`;
        if (isAutoSync && this.deckBSync) this.deckBSync.classList.toggle('active', Math.abs(pct) >= 0.1);
      }
    };

    // FX B Type and Toggle
    const deckBFxType = document.getElementById('deck-b-fx-type');
    if (deckBFxType) {
      deckBFxType.addEventListener('change', (e) => this.audioEngine.setFXType('B', e.target.value));
    }
    if (this.deckBFxToggle) {
      this.deckBFxToggle.addEventListener('click', () => {
        const enabled = !this.deckBFxToggle.classList.contains('active');
        this.deckBFxToggle.classList.toggle('active', enabled);
        this.audioEngine.setFXToggle('B', enabled);
      });
    }

    // --- Faders ---
    this.isFaderDragging = { A: false, B: false };
    if (this.faderCh1) {
      this.faderCh1.addEventListener('pointerdown', () => { this.isFaderDragging.A = true; });
      this.faderCh1.addEventListener('pointerup', () => { this.isFaderDragging.A = false; });
      this.faderCh1.addEventListener('pointercancel', () => { this.isFaderDragging.A = false; });
      this.faderCh1.addEventListener('input', (e) => this.audioEngine.setChannelGain('A', parseFloat(e.target.value)));
    }
    if (this.faderCh2) {
      this.faderCh2.addEventListener('pointerdown', () => { this.isFaderDragging.B = true; });
      this.faderCh2.addEventListener('pointerup', () => { this.isFaderDragging.B = false; });
      this.faderCh2.addEventListener('pointercancel', () => { this.isFaderDragging.B = false; });
      this.faderCh2.addEventListener('input', (e) => this.audioEngine.setChannelGain('B', parseFloat(e.target.value)));
    }

    // Master Controls
    if (this.btnMixNow) {
      this.btnMixNow.addEventListener('click', () => this.audioEngine.triggerDJCrossfade());
    }
    if (this.btnNext) {
      this.btnNext.addEventListener('click', () => this.audioEngine.skipNext());
    }
    if (this.btnPrev) {
      this.btnPrev.addEventListener('click', () => this.audioEngine.skipPrev());
    }
    if (this.btnMixerPlay) {
      this.btnMixerPlay.addEventListener('click', () => {
        const isPlaying = this.audioEngine.togglePlay();
        this.updatePlayState(isPlaying);
      });
    }
    if (this.btnMute) {
      this.btnMute.addEventListener('click', () => {
        const isMuted = this.audioEngine.toggleMute();
        this.updateVolumeIcons(isMuted);
      });
    }
    if (this.btnFullscreen) {
      this.btnFullscreen.addEventListener('click', () => {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
        else document.exitFullscreen().catch(() => {});
      });
    }

    // Crossfader Click / Drag & CH 1 / CH 2 Smooth Transition Buttons
    const btnCfCh1 = document.getElementById('btn-cf-ch1');
    const btnCfCh2 = document.getElementById('btn-cf-ch2');
    if (btnCfCh1) {
      btnCfCh1.addEventListener('click', () => {
        this.audioEngine.crossfadeToDeck('A', 5.0);
      });
    }
    if (btnCfCh2) {
      btnCfCh2.addEventListener('click', () => {
        this.audioEngine.crossfadeToDeck('B', 5.0);
      });
    }

    if (this.crossfaderTrack) {
      this.crossfaderTrack.addEventListener('click', (e) => {
        const rect = this.crossfaderTrack.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const pct = Math.max(0, Math.min(1, clickX / rect.width));
        if (pct < 0.35) {
          this.audioEngine.crossfadeToDeck('A', 4.0);
        } else if (pct > 0.65) {
          this.audioEngine.crossfadeToDeck('B', 4.0);
        } else {
          this.audioEngine.setCrossfader(pct);
        }
      });
    }

    // Mode Switcher (DJ Workstation vs Minimalist Radio Mode)
    this.setMode = (mode) => {
      const mBtnDj = document.getElementById('m-btn-mode-dj');
      const mBtnRadio = document.getElementById('m-btn-mode-radio');

      if (mode === 'radio') {
        this.audioEngine.setMixMode('radio');
        if (this.btnModeRadio) this.btnModeRadio.classList.add('active');
        if (this.btnModeDj) this.btnModeDj.classList.remove('active');
        if (mBtnRadio) mBtnRadio.classList.add('active');
        if (mBtnDj) mBtnDj.classList.remove('active');

        document.body.classList.add('mode-radio');
        document.body.classList.remove('mode-dj');

        if (this.djStation) this.djStation.classList.add('hidden');
        if (this.mobileDeckTabs) this.mobileDeckTabs.style.display = 'none';
        if (this.bottomUtilityBar) this.bottomUtilityBar.classList.add('hidden');
        if (this.radioModeConsole) this.radioModeConsole.classList.remove('hidden');
        if (this.transitionBanner) this.transitionBanner.classList.add('hidden');
      } else {
        this.audioEngine.setMixMode('dj');
        if (this.btnModeDj) this.btnModeDj.classList.add('active');
        if (this.btnModeRadio) this.btnModeRadio.classList.remove('active');
        if (mBtnDj) mBtnDj.classList.add('active');
        if (mBtnRadio) mBtnRadio.classList.remove('active');

        document.body.classList.add('mode-dj');
        document.body.classList.remove('mode-radio');

        if (this.djStation) this.djStation.classList.remove('hidden');
        if (this.mobileDeckTabs) this.mobileDeckTabs.style.display = '';
        if (this.bottomUtilityBar) this.bottomUtilityBar.classList.remove('hidden');
        if (this.radioModeConsole) this.radioModeConsole.classList.add('hidden');
      }
    };

    // Auto-detect mobile devices and default to Radio Mode
    const isMobileDevice = window.innerWidth <= 820 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (isMobileDevice) {
      this.setMode('radio');
    } else {
      this.setMode('dj');
    }

    if (this.btnModeDj && this.btnModeRadio) {
      this.btnModeDj.addEventListener('click', () => this.setMode('dj'));
      this.btnModeRadio.addEventListener('click', () => this.setMode('radio'));
    }

    // Radio Mode Controls
    if (this.btnRadioPlay) {
      this.btnRadioPlay.addEventListener('click', () => {
        const isPlaying = this.audioEngine.togglePlay();
        this.updatePlayState(isPlaying);
      });
    }
    if (this.btnRadioPrev) {
      this.btnRadioPrev.addEventListener('click', () => this.audioEngine.skipPrev());
    }
    if (this.btnRadioNext) {
      this.btnRadioNext.addEventListener('click', () => this.audioEngine.skipNext());
    }
    if (this.radioEqPreset) {
      this.radioEqPreset.addEventListener('change', (e) => {
        this.audioEngine.setEQPreset(e.target.value);
      });
    }
    if (this.btnRadioEqToggle && this.radioEqPreset) {
      this.btnRadioEqToggle.addEventListener('click', () => {
        const options = ['flat', 'bass', 'club', 'vocal', 'electronic'];
        const currentIdx = options.indexOf(this.radioEqPreset.value);
        const nextIdx = (currentIdx + 1) % options.length;
        this.radioEqPreset.value = options[nextIdx];
        this.audioEngine.setEQPreset(options[nextIdx]);
      });
    }
    if (this.radioWaveformWrap) {
      this.radioWaveformWrap.addEventListener('click', (e) => {
        const rect = this.radioWaveformWrap.getBoundingClientRect();
        const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const audio = this.audioEngine.getActiveAudio();
        if (audio && audio.duration) {
          audio.currentTime = pct * audio.duration;
        }
      });
    }

    // Cameras
    this.camButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        this.camButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.djScene.setCameraPreset(btn.getAttribute('data-cam'));
      });
    });

    // Queue Toggle
    if (this.btnQueueToggle && this.queueDrawer) {
      this.btnQueueToggle.addEventListener('click', () => this.queueDrawer.classList.toggle('hidden'));
    }
    if (this.queueCloseBtn && this.queueDrawer) {
      this.queueCloseBtn.addEventListener('click', () => this.queueDrawer.classList.add('hidden'));
    }

    // ========================================================
    // 💡 CLUB LIGHTING & VISUAL FX CONTROLS
    // ========================================================
    this.lightingModal = document.getElementById('lighting-modal');
    this.btnLightsToggle = document.getElementById('btn-lights-toggle');
    this.btnLightsClose = document.getElementById('btn-lights-close');
    this.btnSettingsOpen = document.getElementById('btn-settings-open');
    this.btnRadioSettings = document.getElementById('btn-radio-settings');

    const openLightingModal = () => {
      if (this.lightingModal) this.lightingModal.classList.remove('hidden');
    };
    const closeLightingModal = () => {
      if (this.lightingModal) this.lightingModal.classList.add('hidden');
    };

    if (this.btnLightsToggle) this.btnLightsToggle.addEventListener('click', openLightingModal);
    if (this.btnSettingsOpen) this.btnSettingsOpen.addEventListener('click', openLightingModal);
    if (this.btnRadioSettings) this.btnRadioSettings.addEventListener('click', openLightingModal);
    if (this.btnLightsClose) this.btnLightsClose.addEventListener('click', closeLightingModal);

    if (this.lightingModal) {
      this.lightingModal.addEventListener('click', (e) => {
        if (e.target === this.lightingModal) closeLightingModal();
      });
    }

    // Color Theme Buttons
    const themeButtons = document.querySelectorAll('.l-theme-btn');
    themeButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        themeButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const theme = btn.getAttribute('data-theme');
        this.djScene.setTheme(theme);
      });
    });

    // Strobe, Lasers, Fog Toggles
    const toggleStrobe = document.getElementById('toggle-strobe');
    if (toggleStrobe) {
      toggleStrobe.addEventListener('change', (e) => {
        this.djScene.lighting.setStrobeEnabled(e.target.checked);
      });
    }

    const toggleLasers = document.getElementById('toggle-lasers');
    if (toggleLasers) {
      toggleLasers.addEventListener('change', (e) => {
        this.djScene.lighting.setLasersEnabled(e.target.checked);
      });
    }

    const toggleFog = document.getElementById('toggle-fog');
    if (toggleFog) {
      toggleFog.addEventListener('change', (e) => {
        this.djScene.lighting.setFogEnabled(e.target.checked);
      });
    }

    const toggleQuality = document.getElementById('toggle-quality');
    if (toggleQuality) {
      toggleQuality.checked = this.djScene.quality !== 'low';
      toggleQuality.addEventListener('change', (e) => {
        this.djScene.setQuality(e.target.checked ? 'high' : 'low');
      });
    }

    // Sliders: Intensity & Speed
    const sliderIntensity = document.getElementById('slider-light-intensity');
    const valIntensity = document.getElementById('val-light-intensity');
    if (sliderIntensity && valIntensity) {
      sliderIntensity.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        valIntensity.textContent = `${Math.round(val * 100)}%`;
        this.djScene.lighting.setIntensityMultiplier(val);
      });
    }

    const sliderSpeed = document.getElementById('slider-laser-speed');
    const valSpeed = document.getElementById('val-laser-speed');
    if (sliderSpeed && valSpeed) {
      sliderSpeed.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        valSpeed.textContent = `${val.toFixed(1)}x`;
        this.djScene.lighting.setLaserSpeed(val);
      });
    }

    // Mobile Deck / Mixer Switcher Tabs
    const mobileTabs = document.querySelectorAll('.m-tab-btn');
    const deckAUnit = document.getElementById('deck-a-unit');
    const mixerUnit = document.getElementById('djm-mixer');
    const deckBUnit = document.getElementById('deck-b-unit');

    mobileTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        mobileTabs.forEach(t => t.className = 'm-tab-btn');
        const target = tab.getAttribute('data-tab');

        if (target === 'deck-a') {
          tab.classList.add('active-tab-a');
          if (deckAUnit) deckAUnit.classList.add('m-active-panel');
          if (mixerUnit) mixerUnit.classList.remove('m-active-panel');
          if (deckBUnit) deckBUnit.classList.remove('m-active-panel');
        } else if (target === 'mixer') {
          tab.classList.add('active-tab-mixer');
          if (deckAUnit) deckAUnit.classList.remove('m-active-panel');
          if (mixerUnit) mixerUnit.classList.add('m-active-panel');
          if (deckBUnit) deckBUnit.classList.remove('m-active-panel');
        } else if (target === 'deck-b') {
          tab.classList.add('active-tab-b');
          if (deckAUnit) deckAUnit.classList.remove('m-active-panel');
          if (mixerUnit) mixerUnit.classList.remove('m-active-panel');
          if (deckBUnit) deckBUnit.classList.add('m-active-panel');
        }
      });
    });

    // ========================================================
    // 🎛️ HOT CUES & PERFORMANCE PADS
    // ========================================================
    for (let i = 1; i <= 4; i++) {
      const padA = document.getElementById(`deck-a-pad-${i}`);
      if (padA) {
        padA.addEventListener('click', (e) => {
          const res = this.audioEngine.triggerHotCue('A', i - 1, e.shiftKey);
          if (res) {
            padA.classList.add('active');
            padA.style.transform = 'scale(0.92)';
            setTimeout(() => { padA.style.transform = ''; }, 120);
          }
        });
      }

      const padB = document.getElementById(`deck-b-pad-${i}`);
      if (padB) {
        padB.addEventListener('click', (e) => {
          const res = this.audioEngine.triggerHotCue('B', i - 1, e.shiftKey);
          if (res) {
            padB.classList.add('active');
            padB.style.transform = 'scale(0.92)';
            setTimeout(() => { padB.style.transform = ''; }, 120);
          }
        });
      }
    }

    // Auto DJ toggle button
    const btnAutoDj = document.getElementById('btn-auto-dj');
    if (btnAutoDj) {
      btnAutoDj.addEventListener('click', () => {
        const enabled = this.audioEngine.toggleAutoDj();
        btnAutoDj.classList.toggle('active', enabled);
      });
    }

    // Global Keyboard Shortcuts (Space: Play/Pause, Escape: Close Modals)
    window.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        const isPlaying = this.audioEngine.togglePlay();
        this.updatePlayState(isPlaying);
      } else if (e.code === 'Escape') {
        if (this.queueDrawer) this.queueDrawer.classList.add('hidden');
        if (this.lightingModal) this.lightingModal.classList.add('hidden');
        const genreModal = document.getElementById('genre-modal');
        if (genreModal) genreModal.classList.add('hidden');
        const djAuthModal = document.getElementById('dj-auth-modal');
        if (djAuthModal) djAuthModal.classList.add('hidden');
        const aboutModal = document.getElementById('about-modal');
        if (aboutModal) aboutModal.classList.add('hidden');
        const mDrawer = document.getElementById('mobile-menu-drawer');
        const mBackdrop = document.getElementById('mobile-menu-backdrop');
        if (mDrawer) mDrawer.classList.add('hidden');
        if (mBackdrop) mBackdrop.classList.add('hidden');
      }
    });

    // ========================================================
    // 🎧 RESIDENT DJ BOOTH ACCESS MODAL (BILINGUAL RU / EN)
    // ========================================================
    const djAuthModal = document.getElementById('dj-auth-modal');
    const btnDjAuthClose = document.getElementById('btn-dj-auth-close');
    const btnDjEnjoy = document.getElementById('btn-dj-enjoy');
    const inputDjKey = document.getElementById('input-dj-key');
    const btnSubmitDjKey = document.getElementById('btn-submit-dj-key');
    const djAuthError = document.getElementById('dj-auth-error');
    const btnDjLangRu = document.getElementById('btn-dj-lang-ru');
    const btnDjLangEn = document.getElementById('btn-dj-lang-en');

    const djAuthDict = {
      ru: {
        title: 'JMF RESIDENT DJ BOOTH',
        heading: 'ДОСТУП К ПУЛЬТУ ОГРАНИЧЕН',
        desc: 'Сейчас за пультом играют резиденты <strong>JMF Radio</strong>.<br><br>Чтобы встать за вертушки, управлять треками эфира или заказать свой сет — обратитесь к <strong>администратору клуба</strong> за персональным DJ-ключом.',
        label: 'ЕСТЬ DJ-КЛЮЧ ДОСТУПА?',
        placeholder: 'Введите ключ...',
        submit: 'Встать за пульт',
        enjoy: 'Наслаждаться музыкой и атмосферой',
        success: 'DJ-ключ сохранён! Пробуем войти за пульт...'
      },
      en: {
        title: 'JMF RESIDENT DJ BOOTH',
        heading: 'DJ BOOTH ACCESS RESTRICTED',
        desc: 'Resident DJs are currently performing live on <strong>JMF Radio</strong>.<br><br>To take over the decks, control the broadcast, or request a set — please contact the <strong>club administrator</strong> for a personal DJ access key.',
        label: 'HAVE A DJ ACCESS KEY?',
        placeholder: 'Enter access key...',
        submit: 'Take the Decks',
        enjoy: 'Enjoy the music & club vibes',
        success: 'DJ Key saved! Taking over the decks...'
      }
    };

    let currentDjLang = localStorage.getItem('jmf_ui_lang') || 'en';

    const updateDjModalLang = (lang) => {
      currentDjLang = lang;
      localStorage.setItem('jmf_ui_lang', lang);
      const dict = djAuthDict[lang] || djAuthDict.en;

      const titleEl = document.getElementById('dj-auth-title');
      const headingEl = document.getElementById('dj-auth-heading');
      const descEl = document.getElementById('dj-auth-desc');
      const labelEl = document.getElementById('dj-auth-label');
      const enjoyEl = document.getElementById('dj-auth-enjoy-text');

      if (titleEl) titleEl.textContent = dict.title;
      if (headingEl) headingEl.textContent = dict.heading;
      if (descEl) descEl.innerHTML = dict.desc;
      if (labelEl) labelEl.textContent = dict.label;
      if (inputDjKey) inputDjKey.placeholder = dict.placeholder;
      if (btnSubmitDjKey) btnSubmitDjKey.textContent = dict.submit;
      if (enjoyEl) enjoyEl.textContent = dict.enjoy;

      if (btnDjLangRu) btnDjLangRu.classList.toggle('active', lang === 'ru');
      if (btnDjLangEn) btnDjLangEn.classList.toggle('active', lang === 'en');
    };

    if (btnDjLangRu) btnDjLangRu.addEventListener('click', () => updateDjModalLang('ru'));
    if (btnDjLangEn) btnDjLangEn.addEventListener('click', () => updateDjModalLang('en'));

    // Apply initial language
    updateDjModalLang(currentDjLang);

    this.showDjAuthModal = () => {
      if (djAuthModal) {
        updateDjModalLang(currentDjLang);
        djAuthModal.classList.remove('hidden');
        if (djAuthError) djAuthError.classList.add('hidden');
        if (inputDjKey) {
          inputDjKey.value = '';
          inputDjKey.focus();
        }
      }
    };

    if (btnDjAuthClose && djAuthModal) {
      btnDjAuthClose.addEventListener('click', () => djAuthModal.classList.add('hidden'));
    }
    if (btnDjEnjoy && djAuthModal) {
      btnDjEnjoy.addEventListener('click', () => djAuthModal.classList.add('hidden'));
    }

    if (btnSubmitDjKey && inputDjKey) {
      const handleKeySubmit = async () => {
        const key = inputDjKey.value.trim();
        if (!key) return;

        localStorage.setItem('jmf_dj_key', key);
        const dict = djAuthDict[currentDjLang] || djAuthDict.ru;
        if (djAuthError) {
          djAuthError.classList.remove('hidden');
          djAuthError.style.color = '#00ff88';
          djAuthError.textContent = dict.success;
        }

        setTimeout(() => {
          if (djAuthModal) djAuthModal.classList.add('hidden');
          this.audioEngine.skipNext();
        }, 600);
      };

      btnSubmitDjKey.addEventListener('click', handleKeySubmit);
      inputDjKey.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleKeySubmit();
      });
    }

    this.audioEngine.onAuthRequired = () => {
      this.showDjAuthModal();
    };

    // ========================================================
    // ℹ️ ABOUT JMF RADIO & STORY MODAL (BILINGUAL RU / EN)
    // ========================================================
    const aboutModal = document.getElementById('about-modal');
    const btnAboutToggle = document.getElementById('btn-about-toggle');
    const mBtnAboutOpen = document.getElementById('m-btn-about-open');
    const btnAboutClose = document.getElementById('btn-about-close');
    const btnAboutLangRu = document.getElementById('btn-about-lang-ru');
    const btnAboutLangEn = document.getElementById('btn-about-lang-en');

    const aboutDict = {
      ru: {
        title: 'О ПРОЕКТЕ JMF RADIO',
        tagline: 'Интерактивная 3D киберпанк-станция нового поколения и платформа онлайн-вещания на базе Web Audio API.',
        storyHeading: 'ИСТОРИЯ И КОНЦЕПЦИЯ',
        storyText: 'JMF Radio зародилось как ранний аудио-эксперимент на GitHub и выросло в атмосферный 3D киберпанк-клуб. Объединяя процедурный мир на Three.js, реалистичную эмуляцию диджейских дек Pioneer CDJ-3000 / микшера DJM-900 и интеллектуальный AutoDJ-движок с DSP-фильтрами в реальном времени, JMF Radio обеспечивает непрерывный электронный эфир 24/7 прямо в браузере.',
        creatorHeading: 'АВТОР И МУЗЫКАЛЬНЫЕ РЕСУРСЫ',
        scDesc: 'Оригинальные треки, живые сеты и миксы',
        bcDesc: 'Дискография, релизы и Lossless аудио',
        ghEarlyDesc: 'Истоки проекта и ранние архивы на GitHub',
        ghStationDesc: 'Исходный код 3D радио и дорожная карта',
        techHeading: 'КЛЮЧЕВЫЕ ТЕХНОЛОГИИ',
        legalHeading: 'ПРАВОВАЯ ИНФОРМАЦИЯ И DMCA',
        legalText: 'JMF Radio — некоммерческий экспериментальный веб-арт проект, созданный в образовательных, культурных и промо-целях.<br><br>Все права на музыкальные произведения, ремиксы и фонограммы принадлежат их законным авторам, исполнителям и лейблам. JMF Radio не продает треки и не взимает плату за прослушивание.<br><br><strong>Правообладателям и авторам:</strong> Если вы являетесь автором или правообладателем и хотите удалить свой трек из ротации, либо хотите отправить свои оригинальные треки для ротации в эфире — свяжитесь с нами через GitHub или контакты администратора.'
      },
      en: {
        title: 'ABOUT JMF RADIO',
        tagline: 'Next-generation interactive 3D cyberpunk nightclub & real-time Web Audio broadcasting platform.',
        storyHeading: 'HISTORY & CONCEPT',
        storyText: 'JMF Radio began as an early experimental audio project on GitHub and has evolved into an immersive cyberpunk nightclub experience. Combining a procedural 3D world built with Three.js, realistic Pioneer CDJ-3000/DJM-900 hardware emulation, and an intelligent AutoDJ engine with real-time DSP filters, JMF Radio delivers continuous 24/7 electronic music streaming directly in your web browser.',
        creatorHeading: 'CREATOR & MUSIC CHANNELS',
        scDesc: 'Original tracks, live sets & mixes',
        bcDesc: 'Discography, releases & lossless audio',
        ghEarlyDesc: 'Original roots & GitHub archives',
        ghStationDesc: 'Full 3D station source code & roadmap',
        techHeading: '🛠️ CORE TECHNOLOGIES',
        legalHeading: '⚖️ LEGAL DISCLAIMER & DMCA NOTICE',
        legalText: 'JMF Radio is an experimental, non-commercial web audio art & cultural project created for educational, developmental, and promotional purposes.<br><br>All musical works, remixes, and sound recordings remain the intellectual property of their respective artists, composers, and record labels. JMF Radio does not sell audio files or charge listeners for streaming.<br><br><strong>For Artists & Copyright Holders:</strong> If you are a copyright owner and wish to have your music removed from the rotation, or if you would like to submit your original tracks for 24/7 broadcast promotion, please reach out via GitHub or contact the administrator.'
      }
    };

    const updateAboutModalLang = (lang) => {
      const dict = aboutDict[lang] || aboutDict.en;
      const titleEl = document.getElementById('about-modal-title');
      const taglineEl = document.getElementById('about-tagline');
      const storyHeadingEl = document.getElementById('about-story-heading');
      const storyTextEl = document.getElementById('about-story-text');
      const creatorHeadingEl = document.getElementById('about-creator-heading');
      const scDescEl = document.getElementById('about-sc-desc');
      const bcDescEl = document.getElementById('about-bc-desc');
      const ghEarlyDescEl = document.getElementById('about-gh-early-desc');
      const ghStationDescEl = document.getElementById('about-gh-station-desc');
      const techHeadingEl = document.getElementById('about-tech-heading');
      const legalHeadingEl = document.getElementById('about-legal-heading');
      const legalTextEl = document.getElementById('about-legal-text');

      if (titleEl) titleEl.textContent = dict.title;
      if (taglineEl) taglineEl.textContent = dict.tagline;
      if (storyHeadingEl) storyHeadingEl.textContent = dict.storyHeading;
      if (storyTextEl) storyTextEl.textContent = dict.storyText;
      if (creatorHeadingEl) creatorHeadingEl.textContent = dict.creatorHeading;
      if (scDescEl) scDescEl.textContent = dict.scDesc;
      if (bcDescEl) bcDescEl.textContent = dict.bcDesc;
      if (ghEarlyDescEl) ghEarlyDescEl.textContent = dict.ghEarlyDesc;
      if (ghStationDescEl) ghStationDescEl.textContent = dict.ghStationDesc;
      if (techHeadingEl) techHeadingEl.textContent = dict.techHeading;
      if (legalHeadingEl) legalHeadingEl.textContent = dict.legalHeading;
      if (legalTextEl) legalTextEl.innerHTML = dict.legalText;

      if (btnAboutLangRu) btnAboutLangRu.classList.toggle('active', lang === 'ru');
      if (btnAboutLangEn) btnAboutLangEn.classList.toggle('active', lang === 'en');
    };

    if (btnAboutLangRu) btnAboutLangRu.addEventListener('click', () => updateAboutModalLang('ru'));
    if (btnAboutLangEn) btnAboutLangEn.addEventListener('click', () => updateAboutModalLang('en'));

    const openAboutModal = () => {
      if (aboutModal) {
        updateAboutModalLang(currentDjLang);
        aboutModal.classList.remove('hidden');
      }
    };

    if (btnAboutToggle) btnAboutToggle.addEventListener('click', openAboutModal);
    if (mBtnAboutOpen) mBtnAboutOpen.addEventListener('click', () => {
      const mDrawer = document.getElementById('mobile-menu-drawer');
      const mBackdrop = document.getElementById('mobile-menu-backdrop');
      if (mDrawer) mDrawer.classList.add('hidden');
      if (mBackdrop) mBackdrop.classList.add('hidden');
      openAboutModal();
    });
    if (btnAboutClose && aboutModal) {
      btnAboutClose.addEventListener('click', () => aboutModal.classList.add('hidden'));
    }

    // ========================================================
    // 🎛️ HARDWARE CONSOLE COMPACT POPOVERS (RADIO EQ & DECK FX)
    // ========================================================
    const btnRadioEqToggle = document.getElementById('btn-radio-eq-toggle');
    const radioEqPopover = document.getElementById('radio-eq-popover');
    const radioEqVal = document.getElementById('radio-eq-val');
    const radioEqOpts = document.querySelectorAll('#radio-eq-popover .popover-opt');
    const mEqChips = document.querySelectorAll('#m-eq-chips-group .m-genre-chip');

    const btnDeckAFxToggle = document.getElementById('btn-deck-a-fx-toggle');
    const deckAFxPopover = document.getElementById('deck-a-fx-popover');
    const deckAFxVal = document.getElementById('deck-a-fx-val');
    const deckAFxOpts = document.querySelectorAll('#deck-a-fx-popover .popover-opt');

    const btnDeckBFxToggle = document.getElementById('btn-deck-b-fx-toggle');
    const deckBFxPopover = document.getElementById('deck-b-fx-popover');
    const deckBFxVal = document.getElementById('deck-b-fx-val');
    const deckBFxOpts = document.querySelectorAll('#deck-b-fx-popover .popover-opt');

    const updateActiveEQ = (eqPreset) => {
      this.audioEngine.setEQPreset(eqPreset);
      const names = {
        flat: 'FLAT',
        bass: 'BASS BOOST',
        club: 'CLUB PUNCH',
        vocal: 'VOCAL',
        electronic: 'ELECTRONIC'
      };
      if (radioEqVal) radioEqVal.textContent = `EQ: ${names[eqPreset] || eqPreset.toUpperCase()}`;
      radioEqOpts.forEach(opt => {
        opt.classList.toggle('active', opt.getAttribute('data-eq') === eqPreset);
      });
      mEqChips.forEach(chip => {
        chip.classList.toggle('active', chip.getAttribute('data-eq') === eqPreset);
      });
    };

    // 1. Radio Console Master EQ Popover
    if (btnRadioEqToggle && radioEqPopover) {
      btnRadioEqToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = radioEqPopover.classList.contains('hidden');
        if (deckAFxPopover) deckAFxPopover.classList.add('hidden');
        if (deckBFxPopover) deckBFxPopover.classList.add('hidden');
        radioEqPopover.classList.toggle('hidden', !isHidden);
      });

      radioEqOpts.forEach(opt => {
        opt.addEventListener('click', (e) => {
          e.stopPropagation();
          const preset = opt.getAttribute('data-eq');
          updateActiveEQ(preset);
          radioEqPopover.classList.add('hidden');
        });
      });
    }

    // Sync Mobile Drawer EQ Chips
    mEqChips.forEach(chip => {
      chip.addEventListener('click', () => {
        const preset = chip.getAttribute('data-eq');
        updateActiveEQ(preset);
      });
    });

    // 2. Deck A Hardware FX Popover
    if (btnDeckAFxToggle && deckAFxPopover) {
      btnDeckAFxToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = deckAFxPopover.classList.contains('hidden');
        if (radioEqPopover) radioEqPopover.classList.add('hidden');
        if (deckBFxPopover) deckBFxPopover.classList.add('hidden');
        deckAFxPopover.classList.toggle('hidden', !isHidden);
      });

      deckAFxOpts.forEach(opt => {
        opt.addEventListener('click', (e) => {
          e.stopPropagation();
          const fxType = opt.getAttribute('data-fx');
          this.audioEngine.setFXType('A', fxType);
          if (deckAFxVal) deckAFxVal.textContent = fxType.toUpperCase();
          deckAFxOpts.forEach(o => o.classList.toggle('active', o === opt));
          deckAFxPopover.classList.add('hidden');
        });
      });
    }

    // 3. Deck B Hardware FX Popover
    if (btnDeckBFxToggle && deckBFxPopover) {
      btnDeckBFxToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = deckBFxPopover.classList.contains('hidden');
        if (radioEqPopover) radioEqPopover.classList.add('hidden');
        if (deckAFxPopover) deckAFxPopover.classList.add('hidden');
        deckBFxPopover.classList.toggle('hidden', !isHidden);
      });

      deckBFxOpts.forEach(opt => {
        opt.addEventListener('click', (e) => {
          e.stopPropagation();
          const fxType = opt.getAttribute('data-fx');
          this.audioEngine.setFXType('B', fxType);
          if (deckBFxVal) deckBFxVal.textContent = fxType.toUpperCase();
          deckBFxOpts.forEach(o => o.classList.toggle('active', o === opt));
          deckBFxPopover.classList.add('hidden');
        });
      });
    }

    // Close all popovers when clicking anywhere outside
    document.addEventListener('click', (e) => {
      if (radioEqPopover && !radioEqPopover.contains(e.target) && !btnRadioEqToggle?.contains(e.target)) {
        radioEqPopover.classList.add('hidden');
      }
      if (deckAFxPopover && !deckAFxPopover.contains(e.target) && !btnDeckAFxToggle?.contains(e.target)) {
        deckAFxPopover.classList.add('hidden');
      }
      if (deckBFxPopover && !deckBFxPopover.contains(e.target) && !btnDeckBFxToggle?.contains(e.target)) {
        deckBFxPopover.classList.add('hidden');
      }
    });
  }


  updatePlayState(isPlaying) {
    if (isPlaying) {
      if (this.waveIndicator) this.waveIndicator.classList.add('wave-playing');
      if (this.btnRadioPlay) {
        this.btnRadioPlay.classList.add('active-play');
        this.btnRadioPlay.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>`;
      }
    } else {
      if (this.waveIndicator) this.waveIndicator.classList.remove('wave-playing');
      if (this.btnRadioPlay) {
        this.btnRadioPlay.classList.remove('active-play');
        this.btnRadioPlay.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>`;
      }
    }
  }

  updateVolumeIcons(isMuted) {
    if (isMuted) {
      if (this.iconVol) this.iconVol.classList.add('hidden');
      if (this.iconMute) this.iconMute.classList.remove('hidden');
    } else {
      if (this.iconVol) this.iconVol.classList.remove('hidden');
      if (this.iconMute) this.iconMute.classList.add('hidden');
    }
  }

  formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  // ========================================================
  // 📡 OFFLINE & STREAM STATUS BANNER CONTROLLER
  // ========================================================
  initOfflineController() {
    this.offlineBanner = document.getElementById('offline-banner');
    this.offlineMiniPill = document.getElementById('offline-mini-pill');
    this.offlineMiniText = document.getElementById('offline-mini-text');
    this.btnOfflineRetry = document.getElementById('btn-offline-retry');
    this.offlineSpinIcon = document.getElementById('offline-spin-icon');
    this.offlineCountdown = document.getElementById('offline-countdown');
    this.btnOfflineAmbient = document.getElementById('btn-offline-ambient');
    this.onlineToast = document.getElementById('online-toast');
    this.onlineToastText = document.getElementById('online-toast-text');
    this.btnOfflineLangRu = document.getElementById('btn-offline-lang-ru');
    this.btnOfflineLangEn = document.getElementById('btn-offline-lang-en');

    this.stationOnAirBadge = document.getElementById('station-on-air-badge');
    this.stationOnAirText = document.getElementById('station-on-air-text');
    this.mStationOnAirBadge = document.getElementById('m-station-on-air-badge');
    this.mStationOnAirText = document.getElementById('m-station-on-air-text');

    this.startOfflineBadge = document.getElementById('start-offline-badge');
    this.startOfflineBadgeText = document.getElementById('start-offline-badge-text');
    this.startOverlayDesc = document.getElementById('start-overlay-desc');
    this.startStreamBtnText = document.getElementById('start-stream-btn-text');

    this.offlineDict = {
      ru: {
        statusTag: 'РАДИО НЕ В СЕТИ',
        tunnelTag: 'ЭФИР НЕДОСТУПЕН',
        heading: 'ТРАНСЛЯЦИЯ ВРЕМЕННО НЕДОСТУПНА',
        desc: 'Сервер трансляции временно недоступен — идут технические работы или переподключение. Вы можете свободно осматривать 3D-клуб в режиме ожидания; связь проверится автоматически.',
        retryBtn: 'ПЕРЕПОДКЛЮЧИТЬСЯ',
        timerLabel: 'Повтор через:',
        ambientBtn: '3D Стендбай',
        miniPrefix: 'РАДИО НЕ В СЕТИ • ПОВТОР',
        toast: 'СТАНЦИЯ СНОВА В СЕТИ! СВЯЗЬ ВОССТАНОВЛЕНА',
        offAir: 'OFF AIR',
        onAir: 'ON AIR',
        startOfflineBadge: 'СТАНЦИЯ НЕ В СЕТИ // СТЕНДБАЙ',
        startOnlineDesc: 'Нажмите "ENTER CLUB", чтобы запустить прямой эфир и погрузиться в атмосферу клуба',
        startOfflineDesc: 'Эфир временно недоступен. Вы можете войти в 3D-клуб в режиме ожидания'
      },
      en: {
        statusTag: 'STATION OFFLINE',
        tunnelTag: 'STREAM DISCONNECTED',
        heading: 'RADIO BROADCAST UNAVAILABLE',
        desc: 'The broadcast server is temporarily unavailable due to maintenance or reconnecting. Feel free to explore the 3D nightclub in standby mode while we reconnect automatically.',
        retryBtn: 'RETRY CONNECTION',
        timerLabel: 'Auto-reconnect in:',
        ambientBtn: '3D Venue Standby',
        miniPrefix: 'RADIO OFFLINE • RETRYING',
        toast: 'STATION BACK ONLINE! CONNECTED',
        offAir: 'OFF AIR',
        onAir: 'ON AIR',
        startOfflineBadge: 'STREAM OFFLINE // STANDBY MODE',
        startOnlineDesc: 'Click "ENTER CLUB" to activate live audio stream and start the DJ session',
        startOfflineDesc: 'Broadcast is temporarily unavailable. You can enter the 3D nightclub in standby mode'
      }
    };

    const browserLang = (typeof navigator !== 'undefined' && /^ru\b/i.test(navigator.language || '')) ? 'ru' : 'en';
    this.offlineLang = localStorage.getItem('jmf_ui_lang') || browserLang;
    this.isOfflineMinimized = false;
    this.isOfflineRetrying = false;
    this.offlineCountdownSec = 8;
    this.offlineCountdownInterval = null;
    this.toastTimer = null;

    // Apply language
    this.updateOfflineLang(this.offlineLang);

    if (this.btnOfflineLangRu) {
      this.btnOfflineLangRu.addEventListener('click', () => this.updateOfflineLang('ru'));
    }
    if (this.btnOfflineLangEn) {
      this.btnOfflineLangEn.addEventListener('click', () => this.updateOfflineLang('en'));
    }

    // Manual Retry Button
    if (this.btnOfflineRetry) {
      this.btnOfflineRetry.addEventListener('click', () => this.triggerManualRetry());
    }

    // 3D Standby / Dismiss Mode
    if (this.btnOfflineAmbient) {
      this.btnOfflineAmbient.addEventListener('click', () => {
        this.isOfflineMinimized = true;
        if (this.offlineBanner) this.offlineBanner.classList.add('hidden');
        if (this.offlineMiniPill) this.offlineMiniPill.classList.remove('hidden');
      });
    }

    // Mini Pill click: Restore banner
    if (this.offlineMiniPill) {
      this.offlineMiniPill.addEventListener('click', () => {
        this.isOfflineMinimized = false;
        if (this.offlineMiniPill) this.offlineMiniPill.classList.add('hidden');
        if (this.offlineBanner) this.offlineBanner.classList.remove('hidden');
      });
    }

    // Listen to AudioEngine connection status changes
    this.audioEngine.onConnectionChange = (isOnline, error) => {
      this.handleConnectionChange(isOnline, error);
    };

    // If AudioEngine is already detected as offline on startup
    if (this.audioEngine.isOnline === false) {
      this.handleConnectionChange(false);
    }
  }

  updateOfflineLang(lang) {
    this.offlineLang = lang;
    localStorage.setItem('jmf_ui_lang', lang);
    const dict = this.offlineDict[lang] || this.offlineDict.en;

    const statusText = document.getElementById('offline-status-text');
    const tunnelText = document.getElementById('offline-tunnel-text');
    const heading = document.getElementById('offline-heading');
    const desc = document.getElementById('offline-desc');
    const retryText = document.getElementById('offline-retry-text');
    const timerLabel = document.getElementById('offline-timer-label');
    const ambientText = document.getElementById('offline-ambient-text');

    if (statusText) statusText.textContent = dict.statusTag;
    if (tunnelText) tunnelText.textContent = dict.tunnelTag;
    if (heading) heading.textContent = dict.heading;
    if (desc) desc.textContent = dict.desc;
    if (retryText) retryText.textContent = dict.retryBtn;
    if (timerLabel) timerLabel.textContent = dict.timerLabel;
    if (ambientText) ambientText.textContent = dict.ambientBtn;
    if (this.onlineToastText) this.onlineToastText.textContent = dict.toast;
    if (this.startOfflineBadgeText) this.startOfflineBadgeText.textContent = dict.startOfflineBadge;
    if (this.startOverlayDesc) {
      this.startOverlayDesc.textContent = this.audioEngine.isOnline ? dict.startOnlineDesc : dict.startOfflineDesc;
    }

    if (this.btnOfflineLangRu) this.btnOfflineLangRu.classList.toggle('active', lang === 'ru');
    if (this.btnOfflineLangEn) this.btnOfflineLangEn.classList.toggle('active', lang === 'en');

    this.updateOfflineCountdownText();
  }

  updateOfflineCountdownText() {
    const dict = this.offlineDict[this.offlineLang] || this.offlineDict.en;
    if (this.offlineCountdown) {
      this.offlineCountdown.textContent = `${this.offlineCountdownSec}s`;
    }
    if (this.offlineMiniText) {
      this.offlineMiniText.textContent = `${dict.miniPrefix} (${this.offlineCountdownSec}s)`;
    }
  }

  startOfflineCountdown() {
    this.stopOfflineCountdown();
    this.offlineCountdownSec = 8;
    this.updateOfflineCountdownText();

    this.offlineCountdownInterval = setInterval(() => {
      this.offlineCountdownSec--;
      this.updateOfflineCountdownText();
      if (this.offlineCountdownSec <= 0) {
        this.triggerManualRetry();
      }
    }, 1000);
  }

  stopOfflineCountdown() {
    if (this.offlineCountdownInterval) {
      clearInterval(this.offlineCountdownInterval);
      this.offlineCountdownInterval = null;
    }
  }

  async triggerManualRetry() {
    if (this.isOfflineRetrying) return;
    this.isOfflineRetrying = true;
    if (this.offlineSpinIcon) this.offlineSpinIcon.classList.add('spinning');
    this.offlineCountdownSec = 8;
    this.updateOfflineCountdownText();

    try {
      const isOnline = await this.audioEngine.checkConnection();
      if (isOnline) {
        this.handleConnectionChange(true);
      }
    } catch (e) {
      console.warn('Retry connection error:', e);
    } finally {
      this.isOfflineRetrying = false;
      setTimeout(() => {
        if (this.offlineSpinIcon) this.offlineSpinIcon.classList.remove('spinning');
      }, 600);
    }
  }

  handleConnectionChange(isOnline, error = null) {
    const dict = this.offlineDict[this.offlineLang] || this.offlineDict.en;

    if (!isOnline) {
      // Station is Offline
      if (!this.isOfflineMinimized) {
        if (this.offlineBanner) this.offlineBanner.classList.remove('hidden');
        if (this.offlineMiniPill) this.offlineMiniPill.classList.add('hidden');
      } else {
        if (this.offlineBanner) this.offlineBanner.classList.add('hidden');
        if (this.offlineMiniPill) this.offlineMiniPill.classList.remove('hidden');
      }

      // Update Header Badges
      if (this.stationOnAirBadge) this.stationOnAirBadge.classList.add('is-offline');
      if (this.stationOnAirText) this.stationOnAirText.textContent = dict.offAir;
      if (this.mStationOnAirBadge) this.mStationOnAirBadge.classList.add('is-offline');
      if (this.mStationOnAirText) this.mStationOnAirText.textContent = dict.offAir;

      // Update Start Overlay (if still visible)
      if (this.startOfflineBadge) this.startOfflineBadge.classList.remove('hidden');
      if (this.startOverlayDesc) this.startOverlayDesc.textContent = dict.startOfflineDesc;

      this.startOfflineCountdown();
    } else {
      // Station is Back Online!
      this.stopOfflineCountdown();
      if (this.offlineBanner) this.offlineBanner.classList.add('hidden');
      if (this.offlineMiniPill) this.offlineMiniPill.classList.add('hidden');

      // Update Header Badges
      if (this.stationOnAirBadge) this.stationOnAirBadge.classList.remove('is-offline');
      if (this.stationOnAirText) this.stationOnAirText.textContent = dict.onAir;
      if (this.mStationOnAirBadge) this.mStationOnAirBadge.classList.remove('is-offline');
      if (this.mStationOnAirText) this.mStationOnAirText.textContent = dict.onAir;

      // Update Start Overlay
      if (this.startOfflineBadge) this.startOfflineBadge.classList.add('hidden');
      if (this.startOverlayDesc) this.startOverlayDesc.textContent = dict.startOnlineDesc;

      // Show Online Toast Notification
      if (this.onlineToast) {
        this.onlineToast.classList.remove('hidden');
        if (this.toastTimer) clearTimeout(this.toastTimer);
        this.toastTimer = setTimeout(() => {
          if (this.onlineToast) this.onlineToast.classList.add('hidden');
        }, 4000);
      }
    }
  }

  async initGenreControls() {
    this.btnGenresToggle = document.getElementById('btn-genres-toggle');
    this.btnCenterGenres = document.getElementById('m-btn-center-genres');
    this.genreModal = document.getElementById('genre-modal');
    this.btnGenresClose = document.getElementById('btn-genres-close');
    this.headerGenreIcon = document.getElementById('header-genre-icon');
    this.headerGenreLabel = document.getElementById('header-genre-label');
    this.mHeaderGenreLabel = document.getElementById('m-header-genre-label');
    this.genreModalGrid = document.getElementById('genre-modal-grid');
    this.queueGenreFilter = document.getElementById('queue-genre-filter');

    const getGenreSvg = (id) => {
      switch (id) {
        case 'all':
          return `<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`;
        case 'techno':
          return `<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`;
        case 'house':
          return `<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`;
        case 'bass':
          return `<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 10v4"/><path d="M6 6v12"/><path d="M10 3v18"/><path d="M14 8v8"/><path d="M18 5v14"/><path d="M22 10v4"/></svg>`;
        case 'lofi':
          return `<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
        case 'electro':
          return `<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`;
        default:
          return `<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`;
      }
    };

    const cleanGenreName = (name) => {
      if (!name) return 'ALL STYLES';
      return name.replace(/^[\p{Emoji}\p{Extended_Pictographic}\uFE0F\s]+/u, '').trim();
    };

    const openGenreModal = () => {
      if (this.genreModal) this.genreModal.classList.remove('hidden');
    };
    const closeGenreModal = () => {
      if (this.genreModal) this.genreModal.classList.add('hidden');
    };

    if (this.btnGenresToggle) this.btnGenresToggle.addEventListener('click', openGenreModal);
    if (this.btnCenterGenres) this.btnCenterGenres.addEventListener('click', openGenreModal);
    if (this.btnGenresClose) this.btnGenresClose.addEventListener('click', closeGenreModal);
    if (this.genreModal) {
      this.genreModal.addEventListener('click', (e) => {
        if (e.target === this.genreModal) closeGenreModal();
      });
    }

    const escapeHtml = (value) => String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

    const safeColor = (value, fallback = '#00f0ff') => {
      const s = String(value ?? '').trim();
      return /^#[0-9a-fA-F]{3,8}$/.test(s) ? s : fallback;
    };

    const updateAllGenreLabels = (chosen) => {
      if (chosen) {
        const svgIcon = getGenreSvg(chosen.id);
        const name = cleanGenreName(chosen.name);
        if (this.headerGenreIcon) this.headerGenreIcon.innerHTML = svgIcon;
        if (this.headerGenreLabel) this.headerGenreLabel.textContent = name;
        if (this.mHeaderGenreLabel) this.mHeaderGenreLabel.innerHTML = `${svgIcon} <span>${escapeHtml(name)}</span>`;
      }
    };

    try {
      const { genres, activeGenre } = await this.audioEngine.fetchGenres();
      this.activeGenre = activeGenre || 'all';

      const renderGenreButtons = () => {
        // 1. Populate Genre Modal Grid
        if (this.genreModalGrid && genres) {
          this.genreModalGrid.innerHTML = genres.map(g => {
            const name = escapeHtml(cleanGenreName(g.name));
            const icon = getGenreSvg(g.id);
            const id = escapeHtml(g.id);
            const color = safeColor(g.color);
            const count = Number(g.count) || 0;
            return `
              <button class="genre-card-btn ${g.id === this.activeGenre ? 'active' : ''}" data-genre="${id}">
                <div class="genre-card-header">
                  <span class="genre-card-icon">${icon}</span>
                  <span class="genre-card-count">${count} tracks</span>
                </div>
                <div class="genre-card-name" style="color: ${color};">${name}</div>
              </button>
            `;
          }).join('');

          this.genreModalGrid.querySelectorAll('.genre-card-btn').forEach(btn => {
            btn.addEventListener('click', async () => {
              const genreId = btn.getAttribute('data-genre');
              this.activeGenre = genreId;
              const chosen = genres.find(x => x.id === genreId);
              updateAllGenreLabels(chosen);
              renderGenreButtons();
              closeGenreModal();
              await this.audioEngine.setGenre(genreId);
            });
          });
        }

        // 2. Populate Quick Filter Pills in Queue Drawer
        if (this.queueGenreFilter && genres) {
          this.queueGenreFilter.innerHTML = genres.map(g => {
            const name = escapeHtml(cleanGenreName(g.name).split(' ')[0] || 'ALL');
            const icon = getGenreSvg(g.id);
            const id = escapeHtml(g.id);
            const color = safeColor(g.color);
            const count = Number(g.count) || 0;
            return `
              <button class="q-filter-pill ${g.id === this.activeGenre ? 'active' : ''}" data-genre="${id}" style="--pill-color: ${color}">
                <span class="q-filter-inner">${icon} <span>${name}</span></span>
                <span class="pill-badge">${count}</span>
              </button>
            `;
          }).join('');

          this.queueGenreFilter.querySelectorAll('.q-filter-pill').forEach(btn => {
            btn.addEventListener('click', async () => {
              const genreId = btn.getAttribute('data-genre');
              this.activeGenre = genreId;
              const chosen = genres.find(x => x.id === genreId);
              updateAllGenreLabels(chosen);
              renderGenreButtons();
              await this.audioEngine.setGenre(genreId);
            });
          });
        }

        // 3. Populate Mobile Menu Genre Chips
        const mGenreChips = document.getElementById('m-genre-chips');
        if (mGenreChips && genres) {
          mGenreChips.innerHTML = genres.map(g => {
            const name = escapeHtml(cleanGenreName(g.name));
            const icon = getGenreSvg(g.id);
            const id = escapeHtml(g.id);
            const color = safeColor(g.color);
            return `
              <button class="m-genre-chip ${g.id === this.activeGenre ? 'active' : ''}" data-genre="${id}">
                <span class="m-genre-chip-icon">${icon}</span>
                <span class="m-genre-chip-name" style="color: ${color};">${name}</span>
              </button>
            `;
          }).join('');

          mGenreChips.querySelectorAll('.m-genre-chip').forEach(btn => {
            btn.addEventListener('click', async () => {
              const genreId = btn.getAttribute('data-genre');
              this.activeGenre = genreId;
              const chosen = genres.find(x => x.id === genreId);
              updateAllGenreLabels(chosen);
              renderGenreButtons();
              await this.audioEngine.setGenre(genreId);
            });
          });
        }
      };

      renderGenreButtons();
    } catch (e) {
      console.warn('Error loading genres:', e);
    }
  }

  onTrackChanged(track, queue, totalTracks) {
    this.updateTrackInfo(track, this.audioEngine.nextTrack, queue);
  }

  updateTrackInfo(track, nextTrack, queue) {
    if (!track) return;
    this.currentTrack = track;
    if (this.mobileMenu) this.mobileMenu.currentTrack = track;
    const activeDeck = this.audioEngine.activeDeck;

    // Mobile Menu Track Info
    const mTrackTitle = document.getElementById('m-menu-track-title');
    const mTrackArtist = document.getElementById('m-menu-track-artist');
    if (mTrackTitle) mTrackTitle.textContent = track.title || 'Unknown Track';
    if (mTrackArtist) {
      const gBadge = track.genre ? ` • ${track.genre.name}` : '';
      mTrackArtist.textContent = (track.artist || 'JMF Live Station') + gBadge;
    }

    // Radio Mode Displays
    if (this.radioTrackTitle) this.radioTrackTitle.textContent = track.title || 'Unknown Track';
    if (this.radioTrackArtist) {
      const gBadge = track.genre ? ` [${track.genre.name.split(' ')[0]}]` : '';
      this.radioTrackArtist.textContent = (track.artist || 'JMF Radio 24/7') + gBadge;
    }

    if (activeDeck === 'A') {
      if (this.deckATitle) this.deckATitle.textContent = track.title || 'Unknown Track';
      if (this.deckAArtist) this.deckAArtist.textContent = track.artist || 'JMF Radio';
      if (this.deckAState) this.deckAState.textContent = 'ON AIR';
      if (this.deckAPlay) this.deckAPlay.classList.add('active-play');

      this.waveform.waveformProfileA = this.waveform.generateWaveformProfile(track.title + (track.id || 'a'));

      if (nextTrack) {
        if (this.deckBTitle) this.deckBTitle.textContent = nextTrack.title || 'Upcoming Track';
        if (this.deckBArtist) this.deckBArtist.textContent = nextTrack.artist || 'Next on Deck';
        if (this.deckBState) this.deckBState.textContent = 'CUE / NEXT';
        if (this.deckBPlay) this.deckBPlay.classList.remove('active-play');
        this.waveform.waveformProfileB = this.waveform.generateWaveformProfile(nextTrack.title + (nextTrack.id || 'b'));
      }
    } else {
      if (this.deckBTitle) this.deckBTitle.textContent = track.title || 'Unknown Track';
      if (this.deckBArtist) this.deckBArtist.textContent = track.artist || 'JMF Radio';
      if (this.deckBState) this.deckBState.textContent = 'ON AIR';
      if (this.deckBPlay) this.deckBPlay.classList.add('active-play');

      this.waveform.waveformProfileB = this.waveform.generateWaveformProfile(track.title + (track.id || 'b'));

      if (nextTrack) {
        if (this.deckATitle) this.deckATitle.textContent = nextTrack.title || 'Upcoming Track';
        if (this.deckAArtist) this.deckAArtist.textContent = nextTrack.artist || 'Next on Deck';
        if (this.deckAState) this.deckAState.textContent = 'CUE / NEXT';
        if (this.deckAPlay) this.deckAPlay.classList.remove('active-play');
        this.waveform.waveformProfileA = this.waveform.generateWaveformProfile(nextTrack.title + (nextTrack.id || 'a'));
      }
    }

    if (queue && queue.length > 0 && this.queueList) {
      const esc = (v) => String(v ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
      const safeCol = (v) => /^#[0-9a-fA-F]{3,8}$/.test(String(v ?? '').trim()) ? String(v).trim() : '#00f0ff';

      this.queueList.innerHTML = queue.map((item, idx) => {
        const col = safeCol(item.genre?.color);
        const genreLabel = item.genre?.name ? esc(String(item.genre.name).split(' ')[0]) : '';
        return `
        <div class="queue-item" data-id="${esc(item.id)}">
          <div class="queue-item-left">
            <div class="queue-item-title">${idx + 1}. ${esc(item.title)}</div>
            <div class="queue-item-artist">${esc(item.artist)}</div>
          </div>
          <div class="queue-item-right">
            ${item.genre ? `<span class="q-genre-pill" style="color: ${col}; border-color: ${col}40;">${genreLabel}</span>` : ''}
            <span class="q-bpm-pill">${esc(item.bpm || 128)} BPM</span>
          </div>
        </div>
      `;
      }).join('');
    }

    if (this.transitionBanner) this.transitionBanner.classList.add('hidden');
  }

  onTransition(isTransitioning, fromDeck, toDeck, nextTrack, mixStyle = null) {
    if (this.transitionTimer) clearTimeout(this.transitionTimer);

    if (isTransitioning && nextTrack) {
      if (this.transitionText) {
        const styleTag = mixStyle ? ` [${mixStyle}]` : '';
        this.transitionText.textContent = `DJ MIXING${styleTag}: DECK ${fromDeck} ➔ DECK ${toDeck} ("${nextTrack.title.substring(0, 22)}...")`;
      }
      if (this.transitionBanner) this.transitionBanner.classList.remove('hidden');

      if (toDeck === 'B') {
        if (this.deckBState) this.deckBState.textContent = 'MIXING IN';
        if (this.deckBPlay) this.deckBPlay.classList.add('active-play');
      } else if (toDeck === 'A') {
        if (this.deckAState) this.deckAState.textContent = 'MIXING IN';
        if (this.deckAPlay) this.deckAPlay.classList.add('active-play');
      }

      // Auto-hide transition banner after 5.5 seconds so the mix style stays readable
      this.transitionTimer = setTimeout(() => {
        if (this.transitionBanner) this.transitionBanner.classList.add('hidden');
      }, 5500);
    } else {
      if (this.transitionBanner) this.transitionBanner.classList.add('hidden');
    }
  }

  syncMixerVisuals(mixer) {
    if (!mixer) return;
    if (!this._deckFxValEls) {
      this._deckFxValEls = {
        A: document.getElementById('deck-a-fx-val'),
        B: document.getElementById('deck-b-fx-val')
      };
      this._deckFxPopOpts = {
        A: document.querySelectorAll('#deck-a-fx-popover .popover-opt'),
        B: document.querySelectorAll('#deck-b-fx-popover .popover-opt')
      };
    }

    for (const deck of ['A', 'B']) {
      const m = mixer[deck];
      if (!m) continue;
      const lower = deck.toLowerCase();

      // Rotate EQ, COLOR Filter, and FX knobs visually in real time
      this.jogWheel.setKnobVisual(`eq-${deck}-low`, m.eqLow);
      this.jogWheel.setKnobVisual(`eq-${deck}-mid`, m.eqMid);
      this.jogWheel.setKnobVisual(`eq-${deck}-high`, m.eqHigh);
      this.jogWheel.setKnobVisual(`filter-${deck}`, m.filter);
      this.jogWheel.setKnobVisual(`fx-${lower}-lpf`, m.fxLpf);
      this.jogWheel.setKnobVisual(`fx-${lower}-res`, m.fxRes);
      this.jogWheel.setKnobVisual(`fx-${lower}-drywet`, m.fxDryWet);

      // Move channel fader smoothly unless user is dragging it
      const fader = deck === 'A' ? this.faderCh1 : this.faderCh2;
      if (fader && !this.isFaderDragging?.[deck]) {
        const clamped = Math.max(0, Math.min(1, m.chGain));
        if (Math.abs(parseFloat(fader.value) - clamped) >= 0.01) {
          fader.value = clamped.toFixed(2);
        }
      }

      // Highlight active FX button & selected FX label
      const fxBtn = deck === 'A' ? this.deckAFxToggle : this.deckBFxToggle;
      if (fxBtn) fxBtn.classList.toggle('active', Boolean(m.fxEnabled));

      const fxValEl = this._deckFxValEls[deck];
      const nextFxLabel = String(m.fxType || 'filter').toUpperCase();
      if (fxValEl && fxValEl.textContent !== nextFxLabel) {
        fxValEl.textContent = nextFxLabel;
        this._deckFxPopOpts[deck]?.forEach((o) => {
          o.classList.toggle('active', o.getAttribute('data-fx') === m.fxType);
        });
      }

      // Highlight active loop pads (4 / 8)
      const loop4 = deck === 'A' ? this.deckALoop4 : this.deckBLoop4;
      const loop8 = deck === 'A' ? this.deckALoop8 : this.deckBLoop8;
      if (loop4) loop4.classList.toggle('active', m.loopBeats === 4);
      if (loop8) loop8.classList.toggle('active', m.loopBeats === 8);
    }
  }

  updateProgress(elapsedTime, duration, audioAnalysis) {
    const activeDeck = this.audioEngine.activeDeck;
    const isPlaying = this.audioEngine.isPlaying;
    const isCrossfading = this.audioEngine.isCrossfading;
    const rem = Math.max(0, duration - elapsedTime);
    const pct = duration > 0 ? Math.min(1.0, elapsedTime / duration) : 0;

    // 📻 Radio Mode Visual Updates
    if (this.radioTimeCur) this.radioTimeCur.textContent = this.formatTime(elapsedTime);
    if (this.radioTimeTotal) this.radioTimeTotal.textContent = this.formatTime(duration);
    if (this.radioWaveformCanvas) {
      this.waveform.drawWaveform(this.radioWaveformCanvas, this.waveform.waveformProfileA, pct, 'A', audioAnalysis);
    }
    if (audioAnalysis && isPlaying) {
      this.updateSegmentedLEDs(this.radioHpSegs, audioAnalysis.volume * 0.85);
      this.updateSegmentedLEDs(this.radioMasterVuLSegs, audioAnalysis.volume * 1.1 + audioAnalysis.bass * 0.3);
      this.updateSegmentedLEDs(this.radioMasterVuRSegs, audioAnalysis.volume * 1.1 + audioAnalysis.treble * 0.3);
    } else {
      this.updateSegmentedLEDs(this.radioHpSegs, 0);
      this.updateSegmentedLEDs(this.radioMasterVuLSegs, 0);
      this.updateSegmentedLEDs(this.radioMasterVuRSegs, 0);
    }

    // 1. Draw Waveforms on HTML5 Canvas & Update Time Displays
    if (activeDeck === 'A') {
      this.waveform.drawWaveform(this.deckACanvas, this.waveform.waveformProfileA, pct, 'A', audioAnalysis);
      if (this.deckATimeCur) this.deckATimeCur.textContent = this.formatTime(elapsedTime);
      if (this.deckATimeRem) this.deckATimeRem.textContent = `-${this.formatTime(rem)}`;

      if (!isCrossfading) {
        this.waveform.drawWaveform(this.deckBCanvas, this.waveform.waveformProfileB, 0, 'B', null);
        if (this.deckBTimeCur) this.deckBTimeCur.textContent = '0:00';
        if (this.deckBTimeRem) this.deckBTimeRem.textContent = 'READY';
      } else {
        const incomingAudio = this.audioEngine.audioB;
        const inElapsed = incomingAudio.currentTime || 0;
        const inDur = incomingAudio.duration || 180;
        const inPct = inDur > 0 ? Math.min(1.0, inElapsed / inDur) : 0;
        this.waveform.drawWaveform(this.deckBCanvas, this.waveform.waveformProfileB, inPct, 'B', audioAnalysis);
        if (this.deckBTimeCur) this.deckBTimeCur.textContent = this.formatTime(inElapsed);
        if (this.deckBTimeRem) this.deckBTimeRem.textContent = `-${this.formatTime(Math.max(0, inDur - inElapsed))}`;
      }
    } else {
      this.waveform.drawWaveform(this.deckBCanvas, this.waveform.waveformProfileB, pct, 'B', audioAnalysis);
      if (this.deckBTimeCur) this.deckBTimeCur.textContent = this.formatTime(elapsedTime);
      if (this.deckBTimeRem) this.deckBTimeRem.textContent = `-${this.formatTime(rem)}`;

      if (!isCrossfading) {
        this.waveform.drawWaveform(this.deckACanvas, this.waveform.waveformProfileA, 0, 'A', null);
        if (this.deckATimeCur) this.deckATimeCur.textContent = '0:00';
        if (this.deckATimeRem) this.deckATimeRem.textContent = 'READY';
      } else {
        const incomingAudio = this.audioEngine.audioA;
        const inElapsed = incomingAudio.currentTime || 0;
        const inDur = incomingAudio.duration || 180;
        const inPct = inDur > 0 ? Math.min(1.0, inElapsed / inDur) : 0;
        this.waveform.drawWaveform(this.deckACanvas, this.waveform.waveformProfileA, inPct, 'A', audioAnalysis);
        if (this.deckATimeCur) this.deckATimeCur.textContent = this.formatTime(inElapsed);
        if (this.deckATimeRem) this.deckATimeRem.textContent = `-${this.formatTime(Math.max(0, inDur - inElapsed))}`;
      }
    }

    // 2. Real Live Analyzed BPM Displays & Jog Wheel LCDs
    if (audioAnalysis) {
      const bpmAStr = `${audioAnalysis.bpmA.toFixed(1)}`;
      const bpmBStr = `${audioAnalysis.bpmB.toFixed(1)}`;
      if (this.deckABpm) this.deckABpm.textContent = bpmAStr;
      if (this.deckBBpm) this.deckBBpm.textContent = bpmBStr;
      if (this.deckAJogBpm) this.deckAJogBpm.textContent = bpmAStr;
      if (this.deckBJogBpm) this.deckBJogBpm.textContent = bpmBStr;
    }

    // 3. Spin CDJ Jog Platters Continuously Forward
    this.jogWheel.updateJogAngles(audioAnalysis, isPlaying, this.audioEngine.deckStates);

    // 4. Crossfader Position Slider & Live Mixer Knobs / Faders / FX / Loops
    if (this.crossfaderCap && audioAnalysis) {
      const faderPct = audioAnalysis.crossfadeProgress * 100;
      this.crossfaderCap.style.left = `${faderPct}%`;
    }
    if (audioAnalysis?.mixer) {
      this.syncMixerVisuals(audioAnalysis.mixer);
    }

    // 5. Multi-Segment VU-Meters
    if (audioAnalysis && isPlaying) {
      this.updateLEDs(this.vuMeterCh1Leds, audioAnalysis.deckALevel);
      this.updateLEDs(this.vuMeterCh2Leds, audioAnalysis.deckBLevel);
      this.updateLEDs(this.masterVuL, audioAnalysis.volume * 1.3 + audioAnalysis.bass * 0.3);
      this.updateLEDs(this.masterVuR, audioAnalysis.volume * 1.3 + audioAnalysis.treble * 0.3);

      this.horizVuBars.forEach(bar => {
        bar.style.width = `${Math.min(100, audioAnalysis.volume * 120)}%`;
      });
    } else {
      this.updateLEDs(this.vuMeterCh1Leds, 0);
      this.updateLEDs(this.vuMeterCh2Leds, 0);
      this.updateLEDs(this.masterVuL, 0);
      this.updateLEDs(this.masterVuR, 0);
      this.horizVuBars.forEach(bar => { bar.style.width = '10%'; });
    }
  }

  updateLEDs(leds, level) {
    if (!leds) return;
    const total = leds.length;
    for (let i = 0; i < total; i++) {
      const threshold = (total - 1 - i) / total;
      const isLit = level >= threshold;
      leds[i].className = 'led ' + (isLit ? (i <= 1 ? 'lit-red' : i <= 2 ? 'lit-orange' : i <= 3 ? 'lit-yellow' : 'lit-green') : '');
    }
  }

  updateSegmentedLEDs(elements, level) {
    if (!elements || elements.length === 0) return;
    const total = elements.length;
    for (let i = 0; i < total; i++) {
      const threshold = i / total;
      const isLit = level >= threshold;
      if (isLit) {
        if (i >= total - 3) elements[i].className = 'r-seg lit-yellow';
        else if (i >= total - 7) elements[i].className = 'r-seg lit-green';
        else elements[i].className = 'r-seg lit-cyan';
      } else {
        elements[i].className = 'r-seg';
      }
    }
  }
}
