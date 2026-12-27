export class AudioEngine {
  constructor(onTrackChange, onTransition) {
    this.onTrackChange = onTrackChange;
    this.onTransition = onTransition;

    // Dual Hardware-Style Decks
    this.audioA = new Audio();
    this.audioB = new Audio();
    this.audioA.crossOrigin = "anonymous";
    this.audioB.crossOrigin = "anonymous";
    this.audioA.preload = "auto";
    this.audioB.preload = "auto";

    this.activeDeck = 'A'; // 'A' or 'B'
    this.mixMode = 'dj';   // 'dj' or 'radio'
    this.crossfadeDuration = 8.0;
    this.activeCrossfadeDuration = 8.0;
    this.isCrossfading = false;
    this.crossfadeProgress = 0; // 0 (Deck A) to 1 (Deck B)
    this.crossfadeStartTime = 0;
    this.loadedTrackIds = { A: null, B: null };
    this.lastPlayedTrackId = null;

    // Web Audio Graph
    this.audioContext = null;
    this.analyser = null;
    this.masterGain = null;

    // Deck A Audio Nodes
    this.chGainA = null;
    this.xFaderGainA = null;
    this.eqLowA = null;
    this.eqMidA = null;
    this.eqHighA = null;
    this.filterSweepA = null;

    // Deck B Audio Nodes
    this.chGainB = null;
    this.xFaderGainB = null;
    this.eqLowB = null;
    this.eqMidB = null;
    this.eqHighB = null;
    this.filterSweepB = null;

    // Deck Control States & Real BPM Tracking
    this.deckStates = {
      A: { isPlaying: false, cueTime: 0, pitch: 1.0, bpm: 128.0, detectedBpm: 128.0, loopActive: false, loopBeats: 0, loopStart: 0, loopEnd: 0, autoSynced: false },
      B: { isPlaying: false, cueTime: 0, pitch: 1.0, bpm: 126.0, detectedBpm: 126.0, loopActive: false, loopBeats: 0, loopStart: 0, loopEnd: 0, autoSynced: false }
    };

    // Remember user's base EQ/channel/FX settings so Auto-DJ restores them cleanly after each mix
    this.userEq = {
      A: { low: 0, mid: 0, high: 0 },
      B: { low: 0, mid: 0, high: 0 }
    };
    this.userChannelGain = { A: 1.0, B: 1.0 };
    this.userFxState = {
      A: { enabled: false, type: 'filter', lpf: 0.5, res: 0.3, drywet: 0.4 },
      B: { enabled: false, type: 'filter', lpf: 0.5, res: 0.3, drywet: 0.4 }
    };
    // Live visual mixer snapshot consumed by UIController so knobs/faders/FX/loops animate in real time
    this.liveMixerState = {
      A: { eqLow: 0, eqMid: 0, eqHigh: 0, filter: 0.5, chGain: 1.0, fxEnabled: false, fxType: 'filter', fxLpf: 0.5, fxRes: 0.3, fxDryWet: 0.4, loopBeats: 0 },
      B: { eqLow: 0, eqMid: 0, eqHigh: 0, filter: 0.5, chGain: 1.0, fxEnabled: false, fxType: 'filter', fxLpf: 0.5, fxRes: 0.3, fxDryWet: 0.4, loopBeats: 0 }
    };
    this.mixStyles = ['bass_swap', 'echo_out', 'hpf_wash', 'loop_out'];
    this.lastMixStyleIndex = -1;
    this.currentMixStyle = 'bass_swap';
    this.autoLoopEngagedFor = null;
    this.lastAnalysisFrameMs = performance.now();
    this.lastPitchDriftMs = 0;
    this.onPitchChange = null;

    // Hardware FX Engine States (Disabled by default — clean bypass)
    this.fxStates = {
      A: { enabled: false, type: 'filter', lpf: 0.5, res: 0.3, drywet: 0.4 },
      B: { enabled: false, type: 'filter', lpf: 0.5, res: 0.3, drywet: 0.4 }
    };

    this.isPlaying = false;
    this.isMuted = (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('host') === '1');
    this.volume = 0.8;

    this.currentTrack = null;
    this.nextTrack = null;
    this.elapsedTime = 0;
    this.duration = 180;
    this.queue = [];
    this.history = [];
    this.totalTracks = 0;

    this.dataArray = null;
    this.freqData = null;

    // Real-time BPM and Beat Detection
    this.lastBeatTime = 0;
    this.beatIntervals = [];
    this.bpmCache = new Map();

    this.analysis = {
      bass: 0,
      mids: 0,
      treble: 0,
      volume: 0,
      rawArray: [],
      beat: 0,
      activeDeck: 'A',
      crossfadeProgress: 0,
      isCrossfading: false,
      deckALevel: 0,
      deckBLevel: 0,
      bpmA: 128.0,
      bpmB: 126.0
    };

    this.prevBass = 0;
    this.isTransitionTriggered = false;
    this.autoDjEnabled = true;
    this.hotCues = {
      A: [null, null, null, null],
      B: [null, null, null, null]
    };

    // Connection & Ngrok Health Monitoring
    this.isOnline = true;
    this.onConnectionChange = null;
    this.onStatsUpdate = null;
    this.consecutiveFailures = 0;
    this.heartbeatTimer = null;
    this.userStarted = false;
    this.streamRetries = { A: 0, B: 0 };
    this.retryTimers = { A: null, B: null };
    this.pendingSeekHandlers = { A: null, B: null };

    // Live presence & visitor stats tracking (piggybacks on /api/track heartbeat)
    this.clientId = this.getOrCreateClientId();
    this.visitReported = this.readSessionFlag('jmf_visit_reported');
    this.stats = { online: 0, listening: 0, totalVisits: 0 };
    this.lastPresencePush = 0;

    // Live broadcast relay state (PC Voicemeeter / mic / Spotify sender)
    this.liveInfo = { active: false, title: 'Live DJ Set', artist: 'JMF Live', listeners: 0 };
    this.isListeningLive = false;
    this.userDisabledLive = false;
    this.onLiveStateChange = null;

    this.setupAudioListeners();
    this.startHeartbeat();
  }

  getOrCreateClientId() {
    try {
      const existing = sessionStorage.getItem('jmf_client_id');
      if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) return existing;
      const generated =
        (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function')
          ? crypto.randomUUID()
          : `jmf-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
      sessionStorage.setItem('jmf_client_id', generated);
      return generated;
    } catch (_) {
      return `jmf-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
    }
  }

  readSessionFlag(key) {
    try {
      return sessionStorage.getItem(key) === '1';
    } catch (_) {
      return false;
    }
  }

  writeSessionFlag(key, value = '1') {
    try {
      sessionStorage.setItem(key, value);
    } catch (_) {}
  }

  buildStatusUrl(endpoint = '/api/track') {
    const params = new URLSearchParams();
    if (this.clientId) params.set('cid', this.clientId);
    params.set('playing', this.isPlaying ? '1' : '0');
    if (!this.visitReported) params.set('visit', '1');
    const sep = endpoint.includes('?') ? '&' : '?';
    return `${endpoint}${sep}${params.toString()}`;
  }

  applyStats(data) {
    if (!data) return;
    if (!this.visitReported) {
      this.visitReported = true;
      this.writeSessionFlag('jmf_visit_reported', '1');
    }
    if (data.stats && typeof data.stats === 'object') {
      this.stats = {
        online: Number(data.stats.online) || 0,
        listening: Number(data.stats.listening) || 0,
        totalVisits: Number(data.stats.totalVisits) || 0
      };
      if (this.onStatsUpdate) {
        this.onStatsUpdate(this.stats);
      }
    }
  }

  pushPresence(force = false) {
    const now = Date.now();
    if (!force && now - this.lastPresencePush < 2000) return;
    this.lastPresencePush = now;
    this.safeFetch(this.buildStatusUrl('/api/stats'), {}, 4000)
      .then((res) => res.json())
      .then((stats) => {
        if (stats && typeof stats === 'object') {
          this.applyStats({ stats });
        }
      })
      .catch(() => {});
  }

  getTrackStreamUrl(track) {
    if (!track) return '';
    const pathPart = `/api/stream/${track.id}`;
    const token = typeof track.streamToken === 'string' && track.streamToken ? track.streamToken : '';
    return this.apiUrl(token ? `${pathPart}?token=${encodeURIComponent(token)}` : pathPart);
  }

  isDeckLoadedWith(deck, trackId) {
    if (trackId === null || trackId === undefined) return false;
    const audio = deck === 'A' ? this.audioA : this.audioB;
    return (
      this.loadedTrackIds[deck] === trackId &&
      Boolean(audio.src) &&
      !audio.error &&
      audio.networkState !== 3
    );
  }

  canControlBroadcast() {
    if (typeof window === 'undefined') return false;
    const host = window.location.hostname;
    const isLocal = host === 'localhost' || host === '127.0.0.1';
    let hasKey = false;
    try {
      hasKey = Boolean(localStorage.getItem('jmf_dj_key') || new URLSearchParams(window.location.search).get('dj_key'));
    } catch (_) {}
    return isLocal || hasKey;
  }

  preloadStandbyTrack() {
    const standbyDeck = this.activeDeck === 'A' ? 'B' : 'A';
    if (!this.nextTrack) return;
    if (this.isDeckLoadedWith(standbyDeck, this.nextTrack.id)) return;
    this.loadDeck(standbyDeck, this.nextTrack, 0, false);
  }

  advanceLocalQueue(playedTrack) {
    if (playedTrack && playedTrack.id !== undefined) {
      this.lastPlayedTrackId = playedTrack.id;
    }
    this.queue = (this.queue || []).filter((t) => t && t.id !== this.currentTrack?.id);
    this.nextTrack = this.queue[0] || null;
  }

  // Optional external backend origin for separated frontend deployments (e.g. Cloud Run)
  getApiBase() {
    const raw =
      (typeof window !== 'undefined' && typeof window.__JMF_API_BASE_URL__ === 'string' && window.__JMF_API_BASE_URL__) ||
      import.meta.env.VITE_API_BASE_URL ||
      '';
    return raw.trim().replace(/\/+$/, '');
  }

  apiUrl(endpoint) {
    if (!endpoint || /^https?:\/\//i.test(endpoint)) return endpoint;
    const base = this.getApiBase();
    return base ? `${base}${endpoint}` : endpoint;
  }

  async initAudioContext() {
    if (this.audioContext) return;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    this.audioContext = new AudioContextClass();

    // Master Stage: analyser sits BEFORE masterGain so muting (?host=1 or Mute btn) keeps 3D club & VU meters alive
    this.masterGain = this.audioContext.createGain();
    this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.audioContext.currentTime);

    this.analyser = this.audioContext.createAnalyser();
    this.analyser.fftSize = 512;
    this.analyser.smoothingTimeConstant = 0.82;

    const bufferLength = this.analyser.frequencyBinCount;
    this.dataArray = new Uint8Array(bufferLength);
    this.freqData = new Uint8Array(bufferLength);

    this.analyser.connect(this.masterGain);
    this.masterGain.connect(this.audioContext.destination);

    // --- Build Deck A Processing Chain & Hardware FX Unit ---
    const sourceA = this.audioContext.createMediaElementSource(this.audioA);
    this.eqLowA = this.audioContext.createBiquadFilter();
    this.eqLowA.type = 'lowshelf';
    this.eqLowA.frequency.value = 120;
    this.eqLowA.gain.value = 0;

    this.eqMidA = this.audioContext.createBiquadFilter();
    this.eqMidA.type = 'peaking';
    this.eqMidA.frequency.value = 1000;
    this.eqMidA.Q.value = 1.0;
    this.eqMidA.gain.value = 0;

    this.eqHighA = this.audioContext.createBiquadFilter();
    this.eqHighA.type = 'highshelf';
    this.eqHighA.frequency.value = 8000;
    this.eqHighA.gain.value = 0;

    this.filterSweepA = this.audioContext.createBiquadFilter();
    this.filterSweepA.type = 'lowpass';
    this.filterSweepA.frequency.value = 22000;

    // Deck A FX Unit (Delay / Echo / Flanger / Filter)
    this.fxFilterA = this.audioContext.createBiquadFilter();
    this.fxFilterA.type = 'lowpass';
    this.fxFilterA.frequency.value = 14000;
    this.fxFilterA.Q.value = 1.5;

    this.fxDelayA = this.audioContext.createDelay(2.0);
    this.fxDelayA.delayTime.value = 0.375; // 3/8 beat sync delay

    this.fxFeedbackA = this.audioContext.createGain();
    this.fxFeedbackA.gain.value = 0.42;

    this.fxDryA = this.audioContext.createGain();
    this.fxDryA.gain.value = 1.0;

    this.fxWetA = this.audioContext.createGain();
    this.fxWetA.gain.value = 0.0;

    this.chGainA = this.audioContext.createGain();
    this.chGainA.gain.value = 1.0;

    this.xFaderGainA = this.audioContext.createGain();
    this.xFaderGainA.gain.value = 1.0;

    // Connect Deck A Graph:
    // Source -> EQs -> FilterSweep -> [Dry + Wet FX Chain] -> ChGain -> XFader -> Master
    sourceA.connect(this.eqLowA);
    this.eqLowA.connect(this.eqMidA);
    this.eqMidA.connect(this.eqHighA);
    this.eqHighA.connect(this.filterSweepA);

    // Dry path
    this.filterSweepA.connect(this.fxDryA);
    this.fxDryA.connect(this.chGainA);

    // Wet FX path
    this.filterSweepA.connect(this.fxFilterA);
    this.fxFilterA.connect(this.fxDelayA);
    this.fxDelayA.connect(this.fxFeedbackA);
    this.fxFeedbackA.connect(this.fxDelayA); // Feedback loop
    this.fxDelayA.connect(this.fxWetA);
    this.fxWetA.connect(this.chGainA);

    this.chGainA.connect(this.xFaderGainA);
    this.xFaderGainA.connect(this.analyser);

    // --- Build Deck B Processing Chain & Hardware FX Unit ---
    const sourceB = this.audioContext.createMediaElementSource(this.audioB);
    this.eqLowB = this.audioContext.createBiquadFilter();
    this.eqLowB.type = 'lowshelf';
    this.eqLowB.frequency.value = 120;
    this.eqLowB.gain.value = 0;

    this.eqMidB = this.audioContext.createBiquadFilter();
    this.eqMidB.type = 'peaking';
    this.eqMidB.frequency.value = 1000;
    this.eqMidB.Q.value = 1.0;
    this.eqMidB.gain.value = 0;

    this.eqHighB = this.audioContext.createBiquadFilter();
    this.eqHighB.type = 'highshelf';
    this.eqHighB.frequency.value = 8000;
    this.eqHighB.gain.value = 0;

    this.filterSweepB = this.audioContext.createBiquadFilter();
    this.filterSweepB.type = 'lowpass';
    this.filterSweepB.frequency.value = 22000;

    // Deck B FX Unit
    this.fxFilterB = this.audioContext.createBiquadFilter();
    this.fxFilterB.type = 'lowpass';
    this.fxFilterB.frequency.value = 14000;
    this.fxFilterB.Q.value = 1.5;

    this.fxDelayB = this.audioContext.createDelay(2.0);
    this.fxDelayB.delayTime.value = 0.375;

    this.fxFeedbackB = this.audioContext.createGain();
    this.fxFeedbackB.gain.value = 0.42;

    this.fxDryB = this.audioContext.createGain();
    this.fxDryB.gain.value = 1.0;

    this.fxWetB = this.audioContext.createGain();
    this.fxWetB.gain.value = 0.0;

    this.chGainB = this.audioContext.createGain();
    this.chGainB.gain.value = 1.0;

    this.xFaderGainB = this.audioContext.createGain();
    this.xFaderGainB.gain.value = 0.0;

    sourceB.connect(this.eqLowB);
    this.eqLowB.connect(this.eqMidB);
    this.eqMidB.connect(this.eqHighB);
    this.eqHighB.connect(this.filterSweepB);

    // Dry path
    this.filterSweepB.connect(this.fxDryB);
    this.fxDryB.connect(this.chGainB);

    // Wet FX path
    this.filterSweepB.connect(this.fxFilterB);
    this.fxFilterB.connect(this.fxDelayB);
    this.fxDelayB.connect(this.fxFeedbackB);
    this.fxFeedbackB.connect(this.fxDelayB); // Feedback loop
    this.fxDelayB.connect(this.fxWetB);
    this.fxWetB.connect(this.chGainB);

    this.chGainB.connect(this.xFaderGainB);
    this.xFaderGainB.connect(this.analyser);
  }

  setupAudioListeners() {
    const handleEnded = (deck) => {
      if (this.isListeningLive && this.activeDeck === deck) {
        // Live stream closed — check status and gracefully return to AutoDJ
        this.checkConnection().catch(() => {});
        return;
      }
      if (!this.isCrossfading && this.activeDeck === deck) {
        this.advanceOnTrackEnded();
      }
    };
    const handleStreamError = (deck, e) => {
      const audio = deck === 'A' ? this.audioA : this.audioB;
      const errCode = audio?.error?.code;
      console.warn(`Deck ${deck} audio error (code=${errCode ?? 'unknown'}):`, e);
      this.checkConnection().catch(() => {});

      // If live broadcast drops, checkConnection will switch back to AutoDJ cleanly
      if (this.isListeningLive && this.activeDeck === deck) {
        return;
      }

      // Automatically retry active deck after transient tunnel/network drops
      if (this.userStarted && this.activeDeck === deck && !this.isCrossfading && this.currentTrack) {
        this.scheduleDeckRetry(deck);
      }
    };
    const handlePlaying = (deck) => {
      this.streamRetries[deck] = 0;
      if (this.retryTimers[deck]) {
        clearTimeout(this.retryTimers[deck]);
        this.retryTimers[deck] = null;
      }
      if (this.activeDeck === deck) {
        this.pushPresence(false);
      }
    };

    this.audioA.addEventListener('ended', () => handleEnded('A'));
    this.audioB.addEventListener('ended', () => handleEnded('B'));
    this.audioA.addEventListener('playing', () => handlePlaying('A'));
    this.audioB.addEventListener('playing', () => handlePlaying('B'));
    this.audioA.addEventListener('error', (e) => handleStreamError('A', e));
    this.audioB.addEventListener('error', (e) => handleStreamError('B', e));
  }

  scheduleDeckRetry(deck) {
    if (this.retryTimers[deck]) return;
    if (this.streamRetries[deck] >= 4) return;
    const attempt = ++this.streamRetries[deck];
    const delayMs = Math.min(6000, attempt * 1500);
    const track = deck === this.activeDeck ? this.currentTrack : this.nextTrack;
    if (!track) return;

    this.retryTimers[deck] = setTimeout(async () => {
      this.retryTimers[deck] = null;
      if (!this.userStarted || this.activeDeck !== deck || !this.currentTrack) return;
      const audio = deck === 'A' ? this.audioA : this.audioB;
      const resumeAt = Number.isFinite(audio.currentTime) && audio.currentTime > 1 ? audio.currentTime : 0;
      await this.checkConnection().catch(() => {});
      if (!this.userStarted || this.activeDeck !== deck || !this.currentTrack) return;
      console.info(`Retrying Deck ${deck} stream (attempt ${attempt}) at ${resumeAt.toFixed(1)}s...`);
      this.loadDeck(deck, this.currentTrack, resumeAt, true, true);
    }, delayMs);
  }

  // --- 📡 Connection & Ngrok Health Management ---
  setConnectionState(isOnline, error = null) {
    const prev = this.isOnline;
    this.isOnline = isOnline;
    if (isOnline) {
      this.consecutiveFailures = 0;
    }
    if (prev !== isOnline || (error && this.consecutiveFailures === 1)) {
      if (this.onConnectionChange) {
        this.onConnectionChange(isOnline, error);
      }
    }
  }

  async safeFetch(url, options = {}, timeoutMs = 5000) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(this.apiUrl(url), { ...options, signal: controller.signal });
      clearTimeout(timeoutId);

      // Detect ngrok / gateway errors (502, 503, 504) or server dead-ends
      if (!res.ok && res.status >= 500) {
        throw new Error(`Server returned HTTP ${res.status}`);
      }
      this.setConnectionState(true);
      return res;
    } catch (err) {
      clearTimeout(timeoutId);
      this.consecutiveFailures++;
      this.setConnectionState(false, err);
      throw err;
    }
  }

  stopAndClearDeck(deck) {
    const audio = deck === 'A' ? this.audioA : this.audioB;
    if (!audio) return;
    if (this.pendingSeekHandlers[deck]) {
      audio.removeEventListener('loadedmetadata', this.pendingSeekHandlers[deck]);
      this.pendingSeekHandlers[deck] = null;
    }
    try { audio.pause(); } catch (_) {}
    audio.removeAttribute('src');
    try { audio.load(); } catch (_) {}
    this.loadedTrackIds[deck] = null;
    if (this.deckStates[deck]) this.deckStates[deck].isPlaying = false;
  }

  clearLiveFade() {
    if (this.liveFadeTimer) {
      clearTimeout(this.liveFadeTimer);
      this.liveFadeTimer = null;
    }
    if (this.liveFadeRaf) {
      cancelAnimationFrame(this.liveFadeRaf);
      this.liveFadeRaf = null;
    }
  }

  enterLiveMode() {
    if (!this.liveInfo?.active) return false;
    this.clearLiveFade();
    this.userDisabledLive = false;

    const prevDeck = this.activeDeck;
    const prevAudio = prevDeck === 'A' ? this.audioA : this.audioB;
    const shouldCrossfade = Boolean(this.audioContext && prevAudio && !prevAudio.paused && !this.isListeningLive);

    this.isListeningLive = true;
    this.isCrossfading = false;
    this.isTransitionTriggered = false;
    this.resetAutoSyncedPitch();
    this.restoreDeckAfterAutoMix('A');
    this.restoreDeckAfterAutoMix('B');

    const liveDeck = shouldCrossfade ? (prevDeck === 'A' ? 'B' : 'A') : 'A';
    const otherDeck = liveDeck === 'A' ? 'B' : 'A';
    const liveAudio = liveDeck === 'A' ? this.audioA : this.audioB;

    if (shouldCrossfade) {
      // Clear only the incoming deck while prevDeck smoothly fades out over 2.2s
      this.stopAndClearDeck(liveDeck);
    } else {
      // Fresh start — hard-stop both decks first
      this.stopAndClearDeck('A');
      this.stopAndClearDeck('B');
      this.setCrossfader(0);
      this.applyRawChannelGain('B', 0);
    }

    this.activeDeck = liveDeck;
    const targetGain = this.userChannelGain[liveDeck] ?? 1.0;
    this.loadedTrackIds[liveDeck] = '__LIVE__';
    liveAudio.preload = 'none';
    liveAudio.src = this.apiUrl(`/api/live?t=${Date.now()}`);
    liveAudio.playbackRate = 1.0;

    if (this.audioContext && this.audioContext.state === 'suspended') {
      this.audioContext.resume().catch(() => {});
    }

    // Smooth Web Audio crossfade (2.2s) between AutoDJ and LIVE stream
    const startMs = performance.now();
    const fadeMs = shouldCrossfade ? 2200 : 800;
    const startCf = this.crossfadeProgress;
    const endCf = liveDeck === 'A' ? 0 : 1;
    const startPrevGain = shouldCrossfade ? (this.liveMixerState[prevDeck]?.chGain ?? 1.0) : 0;

    this.applyRawChannelGain(liveDeck, 0.001);

    const stepFade = () => {
      if (!this.isListeningLive || this.loadedTrackIds[liveDeck] !== '__LIVE__') return;
      const p = Math.min(1, (performance.now() - startMs) / fadeMs);
      this.setCrossfader(startCf + (endCf - startCf) * p);
      this.applyRawChannelGain(liveDeck, Math.max(0.001, targetGain * p));
      if (shouldCrossfade) {
        this.applyRawChannelGain(prevDeck, Math.max(0, startPrevGain * (1 - p)));
      }
      if (p < 1) {
        this.liveFadeRaf = requestAnimationFrame(stepFade);
      } else {
        this.liveFadeRaf = null;
        if (shouldCrossfade) {
          this.stopAndClearDeck(otherDeck);
        }
        this.applyRawChannelGain(otherDeck, 0);
        this.applyRawChannelGain(liveDeck, targetGain);
      }
    };
    this.liveFadeRaf = requestAnimationFrame(stepFade);

    // Safety guarantee: old deck is always completely unloaded after the fade
    if (shouldCrossfade) {
      this.liveFadeTimer = setTimeout(() => {
        this.liveFadeTimer = null;
        if (this.isListeningLive && this.activeDeck === liveDeck) {
          this.stopAndClearDeck(otherDeck);
          this.applyRawChannelGain(otherDeck, 0);
        }
      }, fadeMs + 250);
    }

    liveAudio.play().then(() => {
      if (!this.isListeningLive || this.loadedTrackIds[liveDeck] !== '__LIVE__') {
        try { liveAudio.pause(); } catch (_) {}
        return;
      }
      this.isPlaying = true;
      this.deckStates[liveDeck].isPlaying = true;
      this.pushPresence(true);
    }).catch((err) => {
      console.warn('Live playback prevented:', err);
    });

    this.currentTrack = {
      id: -1,
      title: this.liveInfo.title || 'Live DJ Set',
      artist: this.liveInfo.artist || 'JMF Live',
      bpm: 128,
      duration: 0,
      isLive: true,
      genre: { id: 'live', name: 'LIVE SET', color: '#ff0055' }
    };
    this.elapsedTime = 0;
    this.duration = 0;

    if (this.onTrackChange) {
      this.onTrackChange(this.currentTrack, this.queue, this.totalTracks);
    }
    if (this.onLiveStateChange) {
      this.onLiveStateChange(this.liveInfo, true);
    }
    return true;
  }

  exitLiveMode(manual = false) {
    if (!this.isListeningLive) return;
    this.clearLiveFade();
    this.isListeningLive = false;
    if (manual) this.userDisabledLive = true;

    const liveDeck = this.activeDeck;
    const liveAudio = liveDeck === 'A' ? this.audioA : this.audioB;
    const canFadeOut = Boolean(this.audioContext && liveAudio && !liveAudio.paused);

    if (this.onLiveStateChange) {
      this.onLiveStateChange(this.liveInfo, false);
    }

    const finishReturnToAutoDj = () => {
      this.clearLiveFade();
      this.stopAndClearDeck('A');
      this.stopAndClearDeck('B');
      this.activeDeck = 'A';
      this.setCrossfader(0);
      this.applyRawChannelGain('A', this.userChannelGain.A ?? 1.0);
      this.applyRawChannelGain('B', this.userChannelGain.B ?? 1.0);
      this.fetchInitialData().catch(() => {});
    };

    if (!canFadeOut) {
      finishReturnToAutoDj();
      return;
    }

    const startMs = performance.now();
    const fadeMs = 1500;
    const startGain = this.liveMixerState[liveDeck]?.chGain ?? 1.0;
    const stepOut = () => {
      if (this.isListeningLive) return;
      const p = Math.min(1, (performance.now() - startMs) / fadeMs);
      this.applyRawChannelGain(liveDeck, Math.max(0, startGain * (1 - p)));
      if (p < 1) {
        this.liveFadeRaf = requestAnimationFrame(stepOut);
      } else {
        finishReturnToAutoDj();
      }
    };
    this.liveFadeRaf = requestAnimationFrame(stepOut);
  }

  toggleLiveMode() {
    if (this.isListeningLive) {
      this.exitLiveMode(true);
      return false;
    }
    return this.enterLiveMode();
  }

  async checkConnection() {
    const wasOffline = !this.isOnline;
    try {
      const res = await this.safeFetch(this.buildStatusUrl('/api/track'), {}, 4000);
      const data = await res.json();
      if (data && (data.track || data.totalTracks !== undefined)) {
        this.setConnectionState(true);
        this.applyStats(data);

        // Sync LIVE broadcast availability and auto-switch smoothly
        if (data.live && typeof data.live === 'object') {
          this.liveInfo = {
            active: Boolean(data.live.active),
            title: data.live.title || 'Live DJ Set',
            artist: data.live.artist || 'JMF Live',
            listeners: Number(data.live.listeners) || 0
          };
          if (!this.liveInfo.active) {
            this.userDisabledLive = false;
            if (this.isListeningLive) {
              this.exitLiveMode(false);
              return true;
            }
          } else if (this.isListeningLive) {
            if (this.currentTrack && (this.currentTrack.title !== this.liveInfo.title || this.currentTrack.artist !== this.liveInfo.artist)) {
              this.currentTrack = { ...this.currentTrack, title: this.liveInfo.title, artist: this.liveInfo.artist };
              if (this.onTrackChange) this.onTrackChange(this.currentTrack, this.queue, this.totalTracks);
            }
          } else if (this.userStarted && this.isPlaying && !this.userDisabledLive && !this.isListeningLive) {
            this.enterLiveMode();
            return true;
          }
          if (this.onLiveStateChange) {
            this.onLiveStateChange(this.liveInfo, this.isListeningLive);
          }
        }
        if (this.isListeningLive) {
          return true;
        }
        if (data.track) {
          if (Array.isArray(data.queue) && data.queue.length > 0) {
            this.queue = data.queue;
          }
          this.totalTracks = data.totalTracks || this.totalTracks;

          const serverTrackId = data.track.id;
          const serverJustBehindLocal = this.lastPlayedTrackId !== null && serverTrackId === this.lastPlayedTrackId;

          // Keep signed stream tokens and freshly analyzed BPMs up to date without interrupting playback
          if (this.currentTrack && this.currentTrack.id === serverTrackId) {
            if (data.track.streamToken) this.currentTrack.streamToken = data.track.streamToken;
            if (data.track.bpm && data.track.bpm >= 60 && data.track.bpm <= 200) {
              this.currentTrack.bpm = data.track.bpm;
              this.deckStates[this.activeDeck].bpm = data.track.bpm;
              this.deckStates[this.activeDeck].detectedBpm = data.track.bpm;
            }
          }
          if (this.nextTrack && Array.isArray(data.queue)) {
            const refreshedNext = data.queue.find((t) => t && t.id === this.nextTrack.id);
            if (refreshedNext) {
              if (refreshedNext.streamToken) this.nextTrack.streamToken = refreshedNext.streamToken;
              const standbyDeck = this.activeDeck === 'A' ? 'B' : 'A';
              if (refreshedNext.bpm && refreshedNext.bpm >= 60 && refreshedNext.bpm <= 200) {
                this.nextTrack.bpm = refreshedNext.bpm;
                this.deckStates[standbyDeck].bpm = refreshedNext.bpm;
                this.deckStates[standbyDeck].detectedBpm = refreshedNext.bpm;
              }
            }
          }

          // Avoid desyncing displayed title while local audio plays a different track in DJ mode
          // and never yank a listener back to the track they just finished locally in RADIO mode
          if (
            !this.currentTrack ||
            (!this.isCrossfading && this.mixMode === 'radio' && this.currentTrack.id !== serverTrackId && !serverJustBehindLocal)
          ) {
            const wasNew = !this.currentTrack || this.currentTrack.id !== serverTrackId;
            this.currentTrack = data.track;
            this.nextTrack = (this.queue || []).find((t) => t && t.id !== serverTrackId) || this.queue[0] || null;
            if (wasNew && this.isPlaying) {
              this.isTransitionTriggered = false;
              this.loadDeck(this.activeDeck, this.currentTrack, data.serverProgress || 0, true);
              this.preloadStandbyTrack();
            }
            if (this.onTrackChange) {
              this.onTrackChange(this.currentTrack, this.queue, this.totalTracks);
            }
          } else {
            if (!this.nextTrack || this.nextTrack.id === this.currentTrack?.id) {
              const candidate = (this.queue || []).find((t) => t && t.id !== this.currentTrack?.id);
              if (candidate) this.nextTrack = candidate;
            }
            if (this.userStarted && !this.isCrossfading) {
              this.preloadStandbyTrack();
            }
            if (this.userStarted && this.activeDeck && this.currentTrack) {
              const activeAudio = this.activeDeck === 'A' ? this.audioA : this.audioB;
              if ((wasOffline && activeAudio.paused) || activeAudio.error || activeAudio.networkState === 3) {
                const resumeAt = Number.isFinite(activeAudio.currentTime) && activeAudio.currentTime > 1 ? activeAudio.currentTime : 0;
                this.streamRetries[this.activeDeck] = 0;
                this.loadDeck(this.activeDeck, this.currentTrack, resumeAt, true, true);
              }
            }
          }
        }
        return true;
      }
      return true;
    } catch (err) {
      this.setConnectionState(false, err);
      return false;
    }
  }

  startHeartbeat() {
    if (this.heartbeatTimer) clearTimeout(this.heartbeatTimer);
    const runHeartbeat = async () => {
      await this.checkConnection().catch(() => {});
      const interval = this.isOnline ? 12000 : 7000;
      this.heartbeatTimer = setTimeout(runHeartbeat, interval);
    };
    this.heartbeatTimer = setTimeout(runHeartbeat, 2000);
  }

  destroy() {
    if (this.heartbeatTimer) {
      clearTimeout(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
    ['A', 'B'].forEach((d) => {
      if (this.retryTimers[d]) {
        clearTimeout(this.retryTimers[d]);
        this.retryTimers[d] = null;
      }
    });
    this.audioA.pause();
    this.audioB.pause();
    if (this.audioContext && this.audioContext.state !== 'closed') {
      this.audioContext.close().catch(() => {});
    }
  }

  cacheBpm(trackId, bpm) {
    if (this.bpmCache.size >= 200) {
      this.bpmCache.delete(this.bpmCache.keys().next().value);
    }
    this.bpmCache.set(trackId, bpm);
  }

  // --- Track BPM Lookup (Metadata + Cache + Deterministic Fallback) ---
  // Live tempo refinement happens on the active AnalyserNode without extra 350KB downloads per track.
  async analyzeTrackBpm(track, deck) {
    if (!track) return;

    // 1. If metadata already contains BPM tag, use it immediately
    if (track.bpm && track.bpm >= 60 && track.bpm <= 200) {
      this.deckStates[deck].bpm = track.bpm;
      this.deckStates[deck].detectedBpm = track.bpm;
      return track.bpm;
    }

    // 2. Check in-memory cache
    if (this.bpmCache.has(track.id)) {
      const cached = this.bpmCache.get(track.id);
      this.deckStates[deck].bpm = cached;
      this.deckStates[deck].detectedBpm = cached;
      return cached;
    }

    // 3. Deterministic realistic BPM fallback (120 - 138 BPM range)
    let hash = 0;
    for (let i = 0; i < (track.title || '').length; i++) {
      hash = ((hash << 5) - hash) + track.title.charCodeAt(i);
      hash |= 0;
    }
    const derivedBpm = 120.0 + (Math.abs(hash) % 18) * 1.0;
    this.deckStates[deck].bpm = derivedBpm;
    this.deckStates[deck].detectedBpm = derivedBpm;
    this.cacheBpm(track.id, derivedBpm);
    return derivedBpm;
  }

  async start() {
    this.userStarted = true;
    try {
      await this.initAudioContext();
      if (this.audioContext && this.audioContext.state === 'suspended') {
        await this.audioContext.resume();
      }
    } catch (e) {
      console.warn('AudioContext initialization note:', e);
    }
    await this.fetchInitialData();
  }

  async fetchInitialData() {
    try {
      const res = await this.safeFetch(this.buildStatusUrl('/api/track'));
      const data = await res.json();
      this.applyStats(data);
      if (data.live && typeof data.live === 'object') {
        this.liveInfo = {
          active: Boolean(data.live.active),
          title: data.live.title || 'Live DJ Set',
          artist: data.live.artist || 'JMF Live',
          listeners: Number(data.live.listeners) || 0
        };
        if (this.onLiveStateChange) {
          this.onLiveStateChange(this.liveInfo, this.isListeningLive);
        }
        if (this.liveInfo.active && !this.userDisabledLive) {
          this.queue = data.queue || this.queue || [];
          this.totalTracks = data.totalTracks || this.totalTracks;
          this.enterLiveMode();
          this.setConnectionState(true);
          return;
        }
      }
      if (data.track) {
        this.currentTrack = data.track;
        this.queue = data.queue || [];
        this.totalTracks = data.totalTracks || 0;
        this.nextTrack = this.queue[0] || null;
        this.isTransitionTriggered = false;
        this.isCrossfading = false;

        this.stopAndClearDeck('A');
        this.stopAndClearDeck('B');
        this.activeDeck = 'A';
        this.setCrossfader(0);
        this.applyRawChannelGain('A', this.userChannelGain.A ?? 1.0);
        this.applyRawChannelGain('B', this.userChannelGain.B ?? 1.0);

        this.loadDeck('A', this.currentTrack, data.serverProgress || 0);
        this.analyzeTrackBpm(this.currentTrack, 'A');

        if (this.nextTrack) {
          this.loadDeck('B', this.nextTrack, 0, false);
          this.analyzeTrackBpm(this.nextTrack, 'B');
        }

        if (this.onTrackChange) {
          this.onTrackChange(this.currentTrack, this.queue, this.totalTracks);
        }
      }
      this.setConnectionState(true);
    } catch (err) {
      console.error('Error fetching initial track data:', err);
      this.setConnectionState(false, err);
    }
  }

  loadDeck(deck, track, startTime = 0, autoPlay = true, forceReload = false) {
    if (!track) return;
    const audio = deck === 'A' ? this.audioA : this.audioB;
    const alreadyLoaded = !forceReload && this.isDeckLoadedWith(deck, track.id);

    if (!alreadyLoaded) {
      if (this.pendingSeekHandlers[deck]) {
        audio.removeEventListener('loadedmetadata', this.pendingSeekHandlers[deck]);
        this.pendingSeekHandlers[deck] = null;
      }
      audio.preload = 'auto';
      audio.src = this.getTrackStreamUrl(track);
      this.loadedTrackIds[deck] = track.id;
    }

    audio.playbackRate = this.deckStates[deck].pitch;

    const applyStartTime = () => {
      this.pendingSeekHandlers[deck] = null;
      if (startTime > 0 && Number.isFinite(startTime)) {
        try {
          if (!alreadyLoaded || Math.abs((audio.currentTime || 0) - startTime) > 1.5) {
            audio.currentTime = startTime;
          }
        } catch (err) {
          console.warn(`Deck ${deck} seek note:`, err.message);
        }
      }
    };

    if (startTime > 0) {
      if (audio.readyState >= 1) {
        applyStartTime();
      } else {
        if (this.pendingSeekHandlers[deck]) {
          audio.removeEventListener('loadedmetadata', this.pendingSeekHandlers[deck]);
        }
        this.pendingSeekHandlers[deck] = applyStartTime;
        audio.addEventListener('loadedmetadata', applyStartTime, { once: true });
      }
    }

    this.analyzeTrackBpm(track, deck);

    if (autoPlay) {
      if (this.audioContext && this.audioContext.state === 'suspended') {
        this.audioContext.resume().catch(() => {});
      }
      audio.play().then(() => {
        // Guard against race condition where deck switched to LIVE or another track while play() was resolving
        if (this.isListeningLive || this.loadedTrackIds[deck] !== track.id) {
          try { audio.pause(); } catch (_) {}
          return;
        }
        this.deckStates[deck].isPlaying = true;
        this.isPlaying = true;
        this.pushPresence(true);
      }).catch(err => {
        console.warn(`Deck ${deck} autoplay prevented:`, err);
        this.deckStates[deck].isPlaying = false;
        if (this.activeDeck === deck) this.isPlaying = false;
      });
    } else {
      this.deckStates[deck].isPlaying = false;
    }
  }

  getMixStyleLabel(styleId) {
    const labels = {
      bass_swap: 'BASS SWAP',
      echo_out: 'ECHO OUT',
      hpf_wash: 'HPF WASH',
      loop_out: 'LOOP + REVERB'
    };
    return labels[styleId] || 'AUTO MIX';
  }

  pickNextMixStyle() {
    this.lastMixStyleIndex = (this.lastMixStyleIndex + 1) % this.mixStyles.length;
    this.currentMixStyle = this.mixStyles[this.lastMixStyleIndex];
    return this.currentMixStyle;
  }

  // --- 🎛️ Hardware Mixer Controls ---
  applyRawEq(deck, band, gainDb, timeConstant = 0.04) {
    if (this.liveMixerState[deck]) {
      if (band === 'low') this.liveMixerState[deck].eqLow = gainDb;
      else if (band === 'mid') this.liveMixerState[deck].eqMid = gainDb;
      else if (band === 'high') this.liveMixerState[deck].eqHigh = gainDb;
    }
    if (!this.audioContext) return;
    let node = null;
    if (deck === 'A') {
      if (band === 'low') node = this.eqLowA;
      else if (band === 'mid') node = this.eqMidA;
      else if (band === 'high') node = this.eqHighA;
    } else {
      if (band === 'low') node = this.eqLowB;
      else if (band === 'mid') node = this.eqMidB;
      else if (band === 'high') node = this.eqHighB;
    }
    if (node) {
      node.gain.setTargetAtTime(gainDb, this.audioContext.currentTime, timeConstant);
    }
  }

  applyRawEqLow(deck, gainDb, timeConstant = 0.04) {
    this.applyRawEq(deck, 'low', gainDb, timeConstant);
  }

  applyRawFilterSweep(deck, normalizedVal, timeConstant = 0.04) {
    const clamped = Math.max(0, Math.min(1, normalizedVal));
    if (this.liveMixerState[deck]) this.liveMixerState[deck].filter = clamped;
    if (!this.audioContext) return;
    const filter = deck === 'A' ? this.filterSweepA : this.filterSweepB;
    if (!filter) return;
    const now = this.audioContext.currentTime;

    if (clamped < 0.48) {
      filter.type = 'lowpass';
      const freq = 200 + Math.pow(clamped / 0.5, 2) * 21800;
      filter.frequency.setTargetAtTime(freq, now, timeConstant);
    } else if (clamped > 0.52) {
      filter.type = 'highpass';
      const freq = 20 + Math.pow((clamped - 0.5) / 0.5, 2) * 8000;
      filter.frequency.setTargetAtTime(freq, now, timeConstant);
    } else {
      filter.type = 'lowpass';
      filter.frequency.setTargetAtTime(22000, now, timeConstant);
    }
  }

  applyRawChannelGain(deck, val) {
    const clamped = Math.max(0, Math.min(1.5, val));
    if (this.liveMixerState[deck]) this.liveMixerState[deck].chGain = clamped;
    if (!this.audioContext) return;
    const gainNode = deck === 'A' ? this.chGainA : this.chGainB;
    if (gainNode) gainNode.gain.setTargetAtTime(clamped, this.audioContext.currentTime, 0.04);
  }

  applyAutomatedFx(deck, params = {}) {
    const state = this.fxStates[deck];
    const visual = this.liveMixerState[deck];
    if (!state || !visual) return;

    if (params.type && state.type !== params.type) {
      this._applyFXTypeInternal(deck, params.type);
      visual.fxType = params.type;
    }
    if (params.lpf !== undefined) {
      this._applyFXParamInternal(deck, 'lpf', params.lpf);
      visual.fxLpf = params.lpf;
    }
    if (params.res !== undefined) {
      this._applyFXParamInternal(deck, 'res', params.res);
      visual.fxRes = params.res;
    }
    if (params.drywet !== undefined) {
      state.drywet = params.drywet;
      visual.fxDryWet = params.drywet;
    }
    if (params.enabled !== undefined) {
      state.enabled = params.enabled;
      visual.fxEnabled = params.enabled;
      this.updateFXDryWet(deck);
    } else if (params.drywet !== undefined) {
      this.updateFXDryWet(deck);
    }
  }

  restoreDeckAfterAutoMix(deck) {
    // Release any auto-engaged loop on this deck
    if (this.autoLoopEngagedFor === deck) {
      if (this.deckStates[deck]) {
        this.deckStates[deck].loopActive = false;
        this.deckStates[deck].loopBeats = 0;
      }
      if (this.liveMixerState[deck]) this.liveMixerState[deck].loopBeats = 0;
      this.autoLoopEngagedFor = null;
    }
    // Restore user's EQ, filter, channel fader, and FX unit
    const eq = this.userEq[deck] || { low: 0, mid: 0, high: 0 };
    this.applyRawEq(deck, 'low', eq.low, 0.06);
    this.applyRawEq(deck, 'mid', eq.mid, 0.06);
    this.applyRawEq(deck, 'high', eq.high, 0.06);
    this.applyRawFilterSweep(deck, 0.5, 0.06);
    this.applyRawChannelGain(deck, this.userChannelGain[deck] ?? 1.0);

    const uFx = this.userFxState[deck] || { enabled: false, type: 'filter', lpf: 0.5, res: 0.3, drywet: 0.4 };
    this.applyAutomatedFx(deck, {
      type: uFx.type,
      lpf: uFx.lpf,
      res: uFx.res,
      drywet: uFx.drywet,
      enabled: uFx.enabled
    });
  }

  setEQ(deck, band, gainDb) {
    if (this.userEq[deck] && band in this.userEq[deck]) {
      this.userEq[deck][band] = gainDb;
    }
    this.applyRawEq(deck, band, gainDb, 0.05);
  }

  setEQPreset(preset) {
    this.currentEQPreset = preset;
    const presets = {
      'flat': { low: 0, mid: 0, high: 0 },
      'bass': { low: 5.5, mid: 0, high: 2 },
      'club': { low: 4.5, mid: -2, high: 3.5 },
      'vocal': { low: -3, mid: 4, high: 2 },
      'electronic': { low: 5, mid: 1, high: 4 }
    };
    const gains = presets[preset] || presets.flat;
    this.setEQ('A', 'low', gains.low);
    this.setEQ('A', 'mid', gains.mid);
    this.setEQ('A', 'high', gains.high);
    this.setEQ('B', 'low', gains.low);
    this.setEQ('B', 'mid', gains.mid);
    this.setEQ('B', 'high', gains.high);
  }

  setFilterSweep(deck, normalizedVal) {
    this.applyRawFilterSweep(deck, normalizedVal, 0.05);
  }

  setChannelGain(deck, val) {
    const clamped = Math.max(0, Math.min(1.5, val));
    if (deck in this.userChannelGain) this.userChannelGain[deck] = clamped;
    this.applyRawChannelGain(deck, clamped);
  }

  // --- 🎛️ Hardware FX Unit Controls ---
  _applyFXTypeInternal(deck, type) {
    if (!this.fxStates[deck]) return;
    this.fxStates[deck].type = type;
    if (!this.audioContext) return;
    const now = this.audioContext.currentTime;
    const delay = deck === 'A' ? this.fxDelayA : this.fxDelayB;
    const feedback = deck === 'A' ? this.fxFeedbackA : this.fxFeedbackB;
    const filter = deck === 'A' ? this.fxFilterA : this.fxFilterB;

    if (!delay || !feedback || !filter) return;

    if (type === 'echo') {
      delay.delayTime.setTargetAtTime(0.375, now, 0.05); // 3/8 beat echo
      feedback.gain.setTargetAtTime(0.45, now, 0.05);
      filter.frequency.setTargetAtTime(12000, now, 0.05);
      filter.type = 'lowpass';
    } else if (type === 'flanger') {
      delay.delayTime.setTargetAtTime(0.006, now, 0.05); // Short comb delay
      feedback.gain.setTargetAtTime(0.65, now, 0.05);
      filter.frequency.setTargetAtTime(18000, now, 0.05);
      filter.type = 'allpass';
    } else if (type === 'reverb') {
      delay.delayTime.setTargetAtTime(0.09, now, 0.05); // Slapback spatial decay
      feedback.gain.setTargetAtTime(0.70, now, 0.05);
      filter.frequency.setTargetAtTime(8000, now, 0.05);
      filter.type = 'lowpass';
    } else if (type === 'filter') {
      delay.delayTime.setTargetAtTime(0.001, now, 0.05);
      feedback.gain.setTargetAtTime(0.0, now, 0.05);
      filter.frequency.setTargetAtTime(10000, now, 0.05);
      filter.type = 'lowpass';
    }
  }

  _applyFXParamInternal(deck, param, normalizedVal) {
    if (!this.fxStates[deck]) return;
    const state = this.fxStates[deck];
    state[param] = normalizedVal;
    if (!this.audioContext) return;
    const now = this.audioContext.currentTime;

    const delay = deck === 'A' ? this.fxDelayA : this.fxDelayB;
    const feedback = deck === 'A' ? this.fxFeedbackA : this.fxFeedbackB;
    const filter = deck === 'A' ? this.fxFilterA : this.fxFilterB;

    if (param === 'lpf' && filter) {
      const freq = 200 + Math.pow(normalizedVal, 2) * 19800;
      filter.frequency.setTargetAtTime(freq, now, 0.05);
      if (state.type === 'echo' && delay) {
        const dt = 0.1 + normalizedVal * 0.7;
        delay.delayTime.setTargetAtTime(dt, now, 0.05);
      }
    } else if (param === 'res' && filter && feedback) {
      const q = 0.5 + normalizedVal * 12.0;
      filter.Q.setTargetAtTime(q, now, 0.05);
      const fb = Math.min(0.85, normalizedVal * 0.85);
      feedback.gain.setTargetAtTime(fb, now, 0.05);
    } else if (param === 'drywet') {
      this.updateFXDryWet(deck);
    }
  }

  setFXType(deck, type) {
    if (!this.fxStates[deck]) return;
    if (this.userFxState[deck]) this.userFxState[deck].type = type;
    if (this.liveMixerState[deck]) this.liveMixerState[deck].fxType = type;
    this._applyFXTypeInternal(deck, type);
  }

  setFXToggle(deck, enabled) {
    if (!this.fxStates[deck]) return;
    if (this.userFxState[deck]) this.userFxState[deck].enabled = enabled;
    if (this.liveMixerState[deck]) this.liveMixerState[deck].fxEnabled = enabled;
    this.fxStates[deck].enabled = enabled;
    this.updateFXDryWet(deck);
  }

  setFXParam(deck, param, normalizedVal) {
    if (!this.fxStates[deck]) return;
    if (this.userFxState[deck]) this.userFxState[deck][param] = normalizedVal;
    if (this.liveMixerState[deck]) {
      if (param === 'lpf') this.liveMixerState[deck].fxLpf = normalizedVal;
      else if (param === 'res') this.liveMixerState[deck].fxRes = normalizedVal;
      else if (param === 'drywet') this.liveMixerState[deck].fxDryWet = normalizedVal;
    }
    this._applyFXParamInternal(deck, param, normalizedVal);
  }

  updateFXDryWet(deck) {
    if (!this.audioContext || !this.fxStates[deck]) return;
    const now = this.audioContext.currentTime;
    const state = this.fxStates[deck];
    const dry = deck === 'A' ? this.fxDryA : this.fxDryB;
    const wet = deck === 'A' ? this.fxWetA : this.fxWetB;
    if (!dry || !wet) return;

    if (!state.enabled) {
      dry.gain.setTargetAtTime(1.0, now, 0.05);
      wet.gain.setTargetAtTime(0.0, now, 0.05);
    } else {
      const w = state.drywet !== undefined ? state.drywet : 0.4;
      dry.gain.setTargetAtTime(Math.max(0.2, 1.0 - (w * 0.6)), now, 0.05);
      wet.gain.setTargetAtTime(w, now, 0.05);
    }
  }


  setCrossfader(val) {
    this.crossfadeProgress = Math.max(0, Math.min(1, val));
    if (!this.audioContext || !this.xFaderGainA || !this.xFaderGainB) return;
    
    const gainA = Math.cos(this.crossfadeProgress * 0.5 * Math.PI);
    const gainB = Math.sin(this.crossfadeProgress * 0.5 * Math.PI);
    this.xFaderGainA.gain.setValueAtTime(gainA, this.audioContext.currentTime);
    this.xFaderGainB.gain.setValueAtTime(gainB, this.audioContext.currentTime);
  }

  cueDeck(deck) {
    const audio = deck === 'A' ? this.audioA : this.audioB;
    if (!audio) return;

    if (audio.paused) {
      // On CDJ: When paused, pressing CUE sets a new cue point at current playhead
      this.deckStates[deck].cueTime = audio.currentTime || 0;
    } else {
      // On CDJ: When playing, pressing CUE pauses and rewinds instantly to cue point
      audio.pause();
      audio.currentTime = this.deckStates[deck].cueTime || 0;
      this.deckStates[deck].isPlaying = false;
      if (this.activeDeck === deck) {
        this.isPlaying = false;
        this.pushPresence(true);
      }
    }
  }

  togglePlayDeck(deck) {
    const audio = deck === 'A' ? this.audioA : this.audioB;
    if (this.audioContext && this.audioContext.state === 'suspended') {
      this.audioContext.resume().catch(() => {});
    }

    if (audio.paused) {
      audio.play().then(() => {
        this.deckStates[deck].isPlaying = true;
        this.isPlaying = true;
        this.pushPresence(true);
      }).catch(err => {
        console.warn(`Deck ${deck} play prevented:`, err);
      });
    } else {
      audio.pause();
      this.deckStates[deck].isPlaying = false;
      if (this.activeDeck === deck) {
        this.isPlaying = false;
        this.pushPresence(true);
      }
    }
    return this.deckStates[deck].isPlaying;
  }

  setPitch(deck, percent, options = {}) {
    const { isAutoSync = false } = options;
    const clampedPct = Math.max(-8, Math.min(8, Number(percent) || 0));
    const rate = 1.0 + (clampedPct / 100);
    const audio = deck === 'A' ? this.audioA : this.audioB;
    if (audio) audio.playbackRate = Math.max(0.5, Math.min(2.0, rate));
    if (this.deckStates[deck]) {
      this.deckStates[deck].pitch = rate;
      this.deckStates[deck].autoSynced = isAutoSync;
    }
    if (this.onPitchChange) {
      this.onPitchChange(deck, clampedPct, isAutoSync);
    }
    return clampedPct;
  }

  getEffectiveBpm(deck) {
    const state = this.deckStates[deck];
    if (!state) return 128;
    // Prefer trusted track/server BPM over noisy live onset detector
    const base = state.bpm || state.detectedBpm || 128;
    return base * (state.pitch || 1.0);
  }

  resetAutoSyncedPitch(deck = null) {
    const decks = deck ? [deck] : ['A', 'B'];
    for (const d of decks) {
      if (this.deckStates[d]?.autoSynced) {
        this.setPitch(d, 0, { isAutoSync: false });
      }
    }
  }

  // Match targetDeck's tempo to sourceDeck within ±8% (supports half/double-time)
  syncDeckTo(targetDeck, sourceDeck, options = {}) {
    const { isAutoSync = false } = options;
    const sourceBpm = this.getEffectiveBpm(sourceDeck);
    const targetBase = this.deckStates[targetDeck]?.bpm || this.deckStates[targetDeck]?.detectedBpm || 128;
    if (!Number.isFinite(sourceBpm) || !Number.isFinite(targetBase) || targetBase <= 0) {
      return { synced: false, appliedPitch: 0, withinRange: false };
    }

    const candidates = [targetBase, targetBase * 2, targetBase / 2];
    let effectiveTargetBase = targetBase;
    let bestDiff = Infinity;
    for (const c of candidates) {
      const diff = Math.abs(sourceBpm - c);
      if (diff < bestDiff) {
        bestDiff = diff;
        effectiveTargetBase = c;
      }
    }

    const rawPct = ((sourceBpm / effectiveTargetBase) - 1) * 100;
    const withinRange = Math.abs(rawPct) <= 8.0;
    const appliedPitch = this.setPitch(targetDeck, Math.round(rawPct * 10) / 10, { isAutoSync });
    return {
      synced: true,
      appliedPitch,
      sourceBpm,
      targetBaseBpm: targetBase,
      resultingBpm: effectiveTargetBase * (1 + appliedPitch / 100),
      withinRange
    };
  }

  toggleAutoDj() {
    this.autoDjEnabled = !this.autoDjEnabled;
    return this.autoDjEnabled;
  }

  triggerHotCue(deck, padIndex, forceSet = false) {
    const audio = deck === 'A' ? this.audioA : this.audioB;
    if (!audio) return null;

    const currentCue = this.hotCues[deck][padIndex];
    if (currentCue === null || forceSet) {
      this.hotCues[deck][padIndex] = audio.currentTime || 0;
      return { action: 'set', time: this.hotCues[deck][padIndex] };
    } else {
      audio.currentTime = currentCue;
      if (audio.paused) {
        audio.play().then(() => {
          this.deckStates[deck].isPlaying = true;
          this.isPlaying = true;
        }).catch(() => {});
      }
      return { action: 'jump', time: currentCue };
    }
  }

  toggleLoop(deck, beats) {
    const audio = deck === 'A' ? this.audioA : this.audioB;
    const state = this.deckStates[deck];

    if (state.loopActive && state.loopBeats === beats) {
      state.loopActive = false;
      state.loopBeats = 0;
      if (this.liveMixerState[deck]) this.liveMixerState[deck].loopBeats = 0;
      if (this.autoLoopEngagedFor === deck) this.autoLoopEngagedFor = null;
      return false;
    }

    state.loopActive = true;
    state.loopBeats = beats;
    state.loopStart = audio.currentTime;
    const beatDuration = 60 / (state.bpm || state.detectedBpm || 128);
    state.loopEnd = state.loopStart + (beats * beatDuration);
    if (this.liveMixerState[deck]) this.liveMixerState[deck].loopBeats = beats;
    return true;
  }

  getAuthHeaders() {
    const key = localStorage.getItem('jmf_dj_key') || (typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('dj_key') : null);
    const headers = { 'Content-Type': 'application/json' };
    if (key) headers['x-dj-key'] = key;
    return headers;
  }

  async triggerDJCrossfade(options = {}) {
    const { silentAuth = false } = options;
    if (this.isCrossfading) return;

    const incomingDeck = this.activeDeck === 'A' ? 'B' : 'A';

    if (!this.nextTrack && Array.isArray(this.queue) && this.queue.length > 0) {
      this.nextTrack = this.queue.find((t) => t && t.id !== this.currentTrack?.id) || this.queue[0];
    }

    if (!this.nextTrack) {
      if (!silentAuth || this.canControlBroadcast()) {
        try {
          const res = await this.safeFetch('/api/next', { method: 'POST', headers: this.getAuthHeaders() });
          if (res.status === 403) {
            if (!silentAuth && this.onAuthRequired) this.onAuthRequired();
            return;
          }
          const data = await res.json();
          if (data.track) {
            this.nextTrack = data.track;
            this.queue = data.queue || [];
            this.totalTracks = data.totalTracks || 0;
            this.applyStats(data);
          }
        } catch (err) {
          console.warn('Error fetching next track for crossfade:', err);
        }
      } else {
        await this.checkConnection().catch(() => {});
        this.nextTrack = (this.queue || []).find((t) => t && t.id !== this.currentTrack?.id) || this.queue[0] || null;
      }
    }

    if (!this.nextTrack) return;

    this.isCrossfading = true;
    this.crossfadeStartTime = performance.now();
    this.activeCrossfadeDuration = this.crossfadeDuration;

    // Load incoming standby deck (preserves pre-buffered audio if already loaded)
    this.loadDeck(incomingDeck, this.nextTrack, 0, false);
    this.analyzeTrackBpm(this.nextTrack, incomingDeck);

    // Tempo-match incoming deck automatically in DJ MIX mode only within a subtle ±4% window
    // (wider mismatches sound noticeably warped/chipmunked or sluggish)
    if (this.mixMode === 'dj') {
      const sourceBpm = this.getEffectiveBpm(this.activeDeck);
      const targetBase = this.deckStates[incomingDeck]?.bpm || 128;
      const bestBase = [targetBase, targetBase * 2, targetBase / 2]
        .sort((a, b) => Math.abs(sourceBpm - a) - Math.abs(sourceBpm - b))[0];
      const rawPct = bestBase > 0 ? ((sourceBpm / bestBase) - 1) * 100 : 999;
      if (Math.abs(rawPct) <= 4.0) {
        this.syncDeckTo(incomingDeck, this.activeDeck, { isAutoSync: true });
      } else {
        this.setPitch(incomingDeck, 0, { isAutoSync: false });
      }
      // Pre-cut incoming LOW EQ so two kick drums don't clash when the track enters
      this.applyRawEqLow(incomingDeck, -18, 0.01);
      this.pickNextMixStyle();
      this.autoLoopEngagedFor = null;
    } else {
      this.resetAutoSyncedPitch(incomingDeck);
    }

    this.loadDeck(incomingDeck, this.nextTrack, 0, true);

    if (this.onTransition && this.mixMode === 'dj') {
      this.onTransition(true, this.activeDeck, incomingDeck, this.nextTrack, this.getMixStyleLabel(this.currentMixStyle));
    }
  }

  async advanceOnTrackEnded() {
    if (this.isCrossfading) return;

    const candidate = this.nextTrack || (this.queue || []).find((t) => t && t.id !== this.currentTrack?.id) || null;
    if (candidate) {
      const previousDeck = this.activeDeck;
      const newActiveDeck = previousDeck === 'A' ? 'B' : 'A';
      const oldAudio = previousDeck === 'A' ? this.audioA : this.audioB;
      const playedTrack = this.currentTrack;

      oldAudio.pause();
      oldAudio.currentTime = 0;
      this.deckStates[previousDeck].isPlaying = false;

      this.activeDeck = newActiveDeck;
      this.currentTrack = candidate;
      this.isTransitionTriggered = false;
      this.beatIntervals = [];
      this.lastBeatTime = 0;
      this.resetAutoSyncedPitch();
      this.elapsedTime = 0;
      this.duration = candidate.duration || 180;
      this.setCrossfader(newActiveDeck === 'A' ? 0 : 1);
      this.setFilterSweep('A', 0.5);
      this.setFilterSweep('B', 0.5);

      this.loadDeck(newActiveDeck, candidate, 0, true);
      this.advanceLocalQueue(playedTrack);
      this.preloadStandbyTrack();

      if (this.onTrackChange) {
        this.onTrackChange(this.currentTrack, this.queue, this.totalTracks);
      }

      if (this.canControlBroadcast()) {
        this.syncServerNextSilently();
      } else if ((this.queue || []).length <= 2) {
        this.checkConnection().catch(() => {});
      }
      return;
    }

    // No queued track locally — pull fresh state without popping 403 modal
    await this.checkConnection().catch(() => {});
    if (this.nextTrack) {
      this.advanceOnTrackEnded();
    }
  }

  syncServerNextSilently() {
    this.safeFetch('/api/next', { method: 'POST', headers: this.getAuthHeaders() })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && d.track) {
          this.queue = d.queue || this.queue || [];
          this.totalTracks = d.totalTracks || this.totalTracks;
          this.applyStats(d);
          if (!this.nextTrack) {
            this.nextTrack = (this.queue || []).find((t) => t && t.id !== this.currentTrack?.id) || this.queue[0] || null;
          }
          this.preloadStandbyTrack();
          if (this.onTrackChange) {
            this.onTrackChange(this.currentTrack, this.queue, this.totalTracks);
          }
        }
      })
      .catch(() => {});
  }

  async crossfadeToDeck(targetDeck, duration = 5.0) {
    if (this.isCrossfading) return;
    if (this.activeDeck === targetDeck) return;

    const incomingDeck = targetDeck;
    const outgoingDeck = targetDeck === 'A' ? 'B' : 'A';

    const incomingAudio = incomingDeck === 'A' ? this.audioA : this.audioB;
    if (incomingAudio.paused || incomingAudio.currentTime === 0) {
      const trackToPlay = incomingDeck === 'A' ? this.currentTrack : (this.nextTrack || this.queue[0]);
      if (trackToPlay) {
        this.loadDeck(incomingDeck, trackToPlay, 0, true);
        this.analyzeTrackBpm(trackToPlay, incomingDeck);
      }
    }

    this.isCrossfading = true;
    this.crossfadeStartTime = performance.now();
    this.activeCrossfadeDuration = duration;

    if (this.onTransition) {
      const incomingTrack = incomingDeck === 'A' ? this.currentTrack : this.nextTrack;
      this.onTransition(true, outgoingDeck, incomingDeck, incomingTrack);
    }
  }

  setMixMode(mode) {
    this.mixMode = mode;
    this.crossfadeDuration = mode === 'dj' ? 8.0 : 3.0;
    if (!this.isCrossfading) {
      this.activeCrossfadeDuration = this.crossfadeDuration;
    }
    if (mode === 'radio') {
      this.resetAutoSyncedPitch();
      this.restoreDeckAfterAutoMix('A');
      this.restoreDeckAfterAutoMix('B');
    }
  }

  async setGenre(genreId) {
    this.activeGenre = genreId;
    try {
      const res = await this.safeFetch('/api/genre/select', {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ genre: genreId })
      });
      if (res.status === 403) {
        if (this.onAuthRequired) this.onAuthRequired();
        return;
      }
      const data = await res.json();
      this.applyStats(data);
      if (data.currentTrack) {
        this.nextTrack = data.currentTrack;
        this.isTransitionTriggered = false;
        if (this.mixMode === 'radio') {
          this.loadDeck(this.activeDeck, data.currentTrack, 0, true);
        } else {
          this.triggerDJCrossfade();
        }
      }
      await this.fetchStatus();
    } catch (err) {
      console.warn('Error setting genre:', err);
    }
  }

  async fetchStatus() {
    try {
      const res = await this.safeFetch(this.buildStatusUrl('/api/track'));
      const data = await res.json();
      this.applyStats(data);
      if (data && data.track) {
        this.currentTrack = data.track;
        this.queue = data.queue || [];
        this.totalTracks = data.totalTracks || 0;
        this.nextTrack = this.queue[0] || null;
        if (this.onTrackChange) {
          this.onTrackChange(this.currentTrack, this.queue, this.totalTracks);
        }
      }
    } catch (err) {
      console.warn('Error fetching status:', err);
    }
  }

  async fetchGenres() {
    try {
      const res = await this.safeFetch('/api/genres');
      return await res.json();
    } catch (e) {
      return { genres: [], activeGenre: 'all' };
    }
  }

  togglePlay() {
    const activeAudio = this.activeDeck === 'A' ? this.audioA : this.audioB;
    if (this.audioContext && this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }

    if (activeAudio.paused) {
      activeAudio.play().then(() => {
        this.isPlaying = true;
        this.deckStates[this.activeDeck].isPlaying = true;
        this.pushPresence(true);
      }).catch(err => {
        console.warn('Playback prevented:', err);
        this.isPlaying = false;
        this.deckStates[this.activeDeck].isPlaying = false;
      });
      this.isPlaying = true;
      this.deckStates[this.activeDeck].isPlaying = true;
    } else {
      activeAudio.pause();
      this.isPlaying = false;
      this.deckStates[this.activeDeck].isPlaying = false;
      this.pushPresence(true);
    }
    return this.isPlaying;
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.audioContext) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.audioContext.currentTime);
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    this.setVolume(this.volume);
    return this.isMuted;
  }

  async skipNext() {
    try {
      const res = await this.safeFetch('/api/next', { method: 'POST', headers: this.getAuthHeaders() });
      if (res.status === 403) {
        if (this.onAuthRequired) this.onAuthRequired();
        return;
      }
      const data = await res.json();
      this.applyStats(data);
      if (data.track) {
        this.currentTrack = data.track;
        this.queue = data.queue || [];
        this.totalTracks = data.totalTracks || 0;
        this.nextTrack = this.queue[0] || null;
        this.isTransitionTriggered = false;
        this.beatIntervals = [];
        this.lastBeatTime = 0;
        this.resetAutoSyncedPitch();

        this.loadDeck(this.activeDeck, this.currentTrack, 0, true);
        this.analyzeTrackBpm(this.currentTrack, this.activeDeck);

        const standbyDeck = this.activeDeck === 'A' ? 'B' : 'A';
        if (this.nextTrack) {
          this.loadDeck(standbyDeck, this.nextTrack, 0, false);
          this.analyzeTrackBpm(this.nextTrack, standbyDeck);
        }

        if (this.onTrackChange) {
          this.onTrackChange(this.currentTrack, this.queue, this.totalTracks);
        }
      }
    } catch (err) {
      console.error('Error skipping next track:', err);
    }
  }

  async skipPrev() {
    try {
      const res = await this.safeFetch('/api/prev', { method: 'POST', headers: this.getAuthHeaders() });
      if (res.status === 403) {
        if (this.onAuthRequired) this.onAuthRequired();
        return;
      }
      const data = await res.json();
      this.applyStats(data);
      if (data.track) {
        this.currentTrack = data.track;
        this.queue = data.queue || [];
        this.totalTracks = data.totalTracks || 0;
        this.nextTrack = this.queue[0] || null;
        this.isTransitionTriggered = false;
        this.beatIntervals = [];
        this.lastBeatTime = 0;
        this.resetAutoSyncedPitch();

        this.loadDeck(this.activeDeck, this.currentTrack, 0, true);
        this.analyzeTrackBpm(this.currentTrack, this.activeDeck);

        if (this.onTrackChange) {
          this.onTrackChange(this.currentTrack, this.queue, this.totalTracks);
        }
      }
    } catch (err) {
      console.error('Error skipping prev track:', err);
    }
  }

  getActiveAudio() {
    return this.activeDeck === 'A' ? this.audioA : this.audioB;
  }

  getAudioAnalysis() {
    if (!this.analyser || !this.isPlaying) return null;

    // In LIVE broadcast mode skip Auto-DJ crossfades, loops, and track-end transitions
    if (!this.isListeningLive) {
      // Check looping
      const activeState = this.deckStates[this.activeDeck];
      if (activeState.loopActive && activeState.loopEnd > activeState.loopStart) {
        const audio = this.getActiveAudio();
        if (audio.currentTime >= activeState.loopEnd) {
          audio.currentTime = activeState.loopStart;
        }
      }

      const activeAudio = this.activeDeck === 'A' ? this.audioA : this.audioB;
      if (activeAudio.currentTime) {
        this.elapsedTime = activeAudio.currentTime;
        if (activeAudio.duration && !isNaN(activeAudio.duration)) {
          this.duration = activeAudio.duration;
        }
      }

      const remaining = this.duration - this.elapsedTime;

      // Auto Crossfade Trigger in both DJ (8s + bass swap) and RADIO (3s clean overlap) modes
      const hasRealDuration = Number.isFinite(this.duration) && this.duration > 10;
      if (
        this.autoDjEnabled &&
        hasRealDuration &&
        remaining <= this.crossfadeDuration &&
        !this.isTransitionTriggered &&
        this.elapsedTime > 5
      ) {
        this.isTransitionTriggered = true;
        this.triggerDJCrossfade({ silentAuth: true });
      }
    }

    // Crossfade Curve: real club LOW-EQ bass swap in DJ mode, clean equal-power overlap in RADIO mode
    const frameNow = performance.now();
    const frameDt = Math.min(0.25, Math.max(0, (frameNow - (this.lastAnalysisFrameMs || frameNow)) / 1000));
    this.lastAnalysisFrameMs = frameNow;

    if (this.isCrossfading && this.audioContext) {
      const elapsedCrossfade = (frameNow - this.crossfadeStartTime) / 1000;
      const cfDur = this.activeCrossfadeDuration || this.crossfadeDuration || 3.0;
      const progress = Math.min(1.0, elapsedCrossfade / cfDur);
      const clamp01 = (v) => Math.max(0, Math.min(1, v));

      const outgoingDeck = this.activeDeck;
      const incomingDeck = outgoingDeck === 'A' ? 'B' : 'A';

      if (outgoingDeck === 'A') {
        this.setCrossfader(progress);
      } else {
        this.setCrossfader(1.0 - progress);
      }

      if (this.mixMode === 'dj') {
        const style = this.currentMixStyle || 'bass_swap';
        const outEq = this.userEq[outgoingDeck] || { low: 0, mid: 0, high: 0 };
        const inEq = this.userEq[incomingDeck] || { low: 0, mid: 0, high: 0 };
        const outGainBase = this.userChannelGain[outgoingDeck] ?? 1.0;
        const inGainBase = this.userChannelGain[incomingDeck] ?? 1.0;

        if (style === 'echo_out') {
          // ECHO OUT: swap bass cleanly, engage ECHO tail, sweep wet up & LPF down, pull fader
          const outLowCut = clamp01((progress - 0.18) / 0.30);
          const inLowBring = clamp01((progress - 0.40) / 0.28);
          this.applyRawEq(outgoingDeck, 'low', outEq.low + (-18 - outEq.low) * outLowCut, 0.04);
          this.applyRawEq(outgoingDeck, 'mid', outEq.mid + (-6 - outEq.mid) * clamp01((progress - 0.45) / 0.45), 0.04);
          this.applyRawEq(incomingDeck, 'low', -18 + (inEq.low - -18) * inLowBring, 0.04);
          this.applyRawFilterSweep(incomingDeck, 0.40 + 0.10 * clamp01(progress / 0.35), 0.04);
          this.applyRawChannelGain(incomingDeck, Math.min(inGainBase, inGainBase * (0.72 + 0.28 * clamp01(progress / 0.35))));
          this.applyRawChannelGain(outgoingDeck, outGainBase * (1 - 0.62 * clamp01((progress - 0.58) / 0.42)));

          if (progress >= 0.28) {
            const fxRamp = clamp01((progress - 0.28) / 0.62);
            this.applyAutomatedFx(outgoingDeck, {
              type: 'echo',
              enabled: true,
              drywet: 0.12 + 0.52 * fxRamp,
              lpf: 0.85 - 0.50 * fxRamp,
              res: 0.35 + 0.25 * fxRamp
            });
          }
        } else if (style === 'hpf_wash') {
          // HPF WASH: sweep outgoing COLOR high-pass upward to dissolve into airy highs
          const outLowCut = clamp01((progress - 0.15) / 0.28);
          const inLowBring = clamp01((progress - 0.38) / 0.28);
          this.applyRawEq(outgoingDeck, 'low', outEq.low + (-20 - outEq.low) * outLowCut, 0.04);
          this.applyRawEq(outgoingDeck, 'high', outEq.high + 3.0 * Math.sin(progress * Math.PI), 0.04);
          this.applyRawFilterSweep(outgoingDeck, 0.50 + 0.38 * clamp01((progress - 0.18) / 0.78), 0.04);
          this.applyRawChannelGain(outgoingDeck, outGainBase * (1 - 0.45 * clamp01((progress - 0.65) / 0.35)));

          this.applyRawEq(incomingDeck, 'low', -18 + (inEq.low - -18) * inLowBring, 0.04);
          this.applyRawEq(incomingDeck, 'mid', inEq.mid - 3.5 * (1 - clamp01(progress / 0.50)), 0.04);
          this.applyRawFilterSweep(incomingDeck, 0.50, 0.04);
          this.applyRawChannelGain(incomingDeck, Math.min(inGainBase, inGainBase * (0.78 + 0.22 * clamp01(progress / 0.40))));
        } else if (style === 'loop_out') {
          // LOOP + REVERB OUT: engage 4-beat loop on outgoing tail + reverb + LPF fade
          const outState = this.deckStates[outgoingDeck];
          if (progress >= 0.25 && this.autoLoopEngagedFor === null && outState && !outState.loopActive) {
            const outAudio = outgoingDeck === 'A' ? this.audioA : this.audioB;
            if (outAudio && Number.isFinite(outAudio.duration) && outAudio.currentTime < outAudio.duration - 1.5) {
              this.autoLoopEngagedFor = outgoingDeck;
              this.toggleLoop(outgoingDeck, 4);
            }
          }
          const outLowCut = clamp01((progress - 0.22) / 0.30);
          const inLowBring = clamp01((progress - 0.42) / 0.28);
          this.applyRawEq(outgoingDeck, 'low', outEq.low + (-18 - outEq.low) * outLowCut, 0.04);
          this.applyRawFilterSweep(outgoingDeck, 0.50 - 0.26 * clamp01((progress - 0.42) / 0.58), 0.04);
          this.applyRawChannelGain(outgoingDeck, outGainBase * (1 - 0.68 * clamp01((progress - 0.55) / 0.45)));

          this.applyRawEq(incomingDeck, 'low', -18 + (inEq.low - -18) * inLowBring, 0.04);
          this.applyRawFilterSweep(incomingDeck, 0.50, 0.04);
          this.applyRawChannelGain(incomingDeck, Math.min(inGainBase, inGainBase * (0.75 + 0.25 * clamp01(progress / 0.40))));

          if (progress >= 0.28) {
            const fxRamp = clamp01((progress - 0.28) / 0.65);
            this.applyAutomatedFx(outgoingDeck, {
              type: 'reverb',
              enabled: true,
              drywet: 0.10 + 0.45 * fxRamp,
              lpf: 0.78 - 0.38 * fxRamp,
              res: 0.45
            });
          }
        } else {
          // BASS SWAP: classic LOW-EQ exchange + gentle MID dip + subtle tail softening
          const outCut = clamp01((progress - 0.25) / 0.30);
          const inBring = clamp01((progress - 0.45) / 0.27);
          this.applyRawEq(outgoingDeck, 'low', outEq.low + (-18 - outEq.low) * outCut, 0.04);
          this.applyRawEq(outgoingDeck, 'mid', outEq.mid + (-5 - outEq.mid) * clamp01((progress - 0.35) / 0.50), 0.04);
          this.applyRawEq(incomingDeck, 'low', -18 + (inEq.low - -18) * inBring, 0.04);

          const tailCut = clamp01((progress - 0.62) / 0.38);
          this.applyRawFilterSweep(outgoingDeck, 0.50 - 0.22 * tailCut, 0.04);
          this.applyRawFilterSweep(incomingDeck, 0.50, 0.04);
          this.applyRawChannelGain(incomingDeck, Math.min(inGainBase, inGainBase * (0.68 + 0.32 * clamp01(progress / 0.40))));
          this.applyRawChannelGain(outgoingDeck, outGainBase * (1 - 0.30 * clamp01((progress - 0.68) / 0.32)));
        }
      }

      if (progress >= 1.0) {
        this.isCrossfading = false;
        this.activeCrossfadeDuration = this.crossfadeDuration;
        const previousDeck = this.activeDeck;
        const newActiveDeck = this.activeDeck === 'A' ? 'B' : 'A';
        const playedTrack = this.currentTrack;

        const oldAudio = previousDeck === 'A' ? this.audioA : this.audioB;
        oldAudio.pause();
        oldAudio.currentTime = 0;
        this.deckStates[previousDeck].isPlaying = false;
        if (this.deckStates[previousDeck].autoSynced) {
          this.setPitch(previousDeck, 0, { isAutoSync: false });
        }

        this.activeDeck = newActiveDeck;
        this.currentTrack = this.nextTrack;
        this.isTransitionTriggered = false;
        this.beatIntervals = [];
        this.lastBeatTime = 0;
        // Restore both decks' EQ, filters, faders, FX, and auto-loops back to user settings
        this.restoreDeckAfterAutoMix('A');
        this.restoreDeckAfterAutoMix('B');

        // Advance locally immediately and start preloading the next queued track
        this.advanceLocalQueue(playedTrack);
        this.preloadStandbyTrack();

        if (this.onTrackChange) {
          this.onTrackChange(this.currentTrack, this.queue, this.totalTracks);
        }
        if (this.onTransition) {
          this.onTransition(false, this.activeDeck, this.activeDeck, null);
        }

        // Only advance the shared broadcast on the server when this client is authorized as DJ
        if (this.canControlBroadcast()) {
          this.syncServerNextSilently();
        } else if ((this.queue || []).length <= 2) {
          this.checkConnection().catch(() => {});
        }
      }
    } else if (this.autoDjEnabled && this.deckStates[this.activeDeck]?.autoSynced) {
      // Gently glide an auto-synced active deck's pitch back toward 0% (~4 Hz updates to avoid playbackRate jitter)
      if (frameNow - (this.lastPitchDriftMs || 0) >= 250) {
        const driftDt = this.lastPitchDriftMs > 0 ? Math.min(0.5, (frameNow - this.lastPitchDriftMs) / 1000) : 0.25;
        this.lastPitchDriftMs = frameNow;
        const state = this.deckStates[this.activeDeck];
        const currentPct = (state.pitch - 1.0) * 100;
        if (Math.abs(currentPct) <= 0.15) {
          this.setPitch(this.activeDeck, 0, { isAutoSync: false });
        } else {
          const step = Math.min(Math.abs(currentPct), 0.6 * driftDt);
          const nextPct = currentPct > 0 ? currentPct - step : currentPct + step;
          this.setPitch(this.activeDeck, nextPct, { isAutoSync: true });
        }
      }
    }

    // Frequency Spectrum Analysis
    this.analyser.getByteFrequencyData(this.freqData);
    this.analyser.getByteTimeDomainData(this.dataArray);
    const binCount = this.freqData.length;

    let bassSum = 0;
    for (let i = 1; i <= 10; i++) bassSum += this.freqData[i];
    const currentBass = bassSum / (10 * 255);
    this.analysis.bass = currentBass;

    let midSum = 0;
    for (let i = 11; i <= 60; i++) midSum += this.freqData[i];
    this.analysis.mids = midSum / (50 * 255);

    let trebleSum = 0;
    for (let i = 61; i <= 180; i++) trebleSum += this.freqData[i];
    this.analysis.treble = trebleSum / (120 * 255);

    let totalSum = 0;
    for (let i = 0; i < binCount; i++) totalSum += this.freqData[i];
    this.analysis.volume = totalSum / (binCount * 255);

    // Real-Time Beat Onset Tracking
    const bassDelta = currentBass - this.prevBass;
    const nowSec = performance.now() / 1000;

    if (bassDelta > 0.16 && currentBass > 0.38) {
      this.analysis.beat = 1.0;

      if (this.lastBeatTime > 0) {
        const dt = nowSec - this.lastBeatTime;
        // Check valid beat intervals between 60 BPM (1.0s) and 180 BPM (0.33s)
        if (dt >= 0.33 && dt <= 1.05) {
          this.beatIntervals.push(dt);
          if (this.beatIntervals.length > 12) this.beatIntervals.shift();

          const sorted = [...this.beatIntervals].sort((a, b) => a - b);
          const medianDt = sorted[Math.floor(sorted.length / 2)];
          const measuredBpm = 60 / medianDt;

          const activeState = this.deckStates[this.activeDeck];
          const baseBpm = activeState.bpm || activeState.detectedBpm;
          const nextDetected = activeState.detectedBpm * 0.88 + measuredBpm * 0.12;
          // Keep live readout clamped near trusted server BPM so breaks/hi-hats don't drift wildly
          activeState.detectedBpm = baseBpm
            ? Math.max(baseBpm * 0.97, Math.min(baseBpm * 1.03, nextDetected))
            : nextDetected;
        }
      }
      this.lastBeatTime = nowSec;
    } else {
      this.analysis.beat *= 0.88;
    }
    this.prevBass = currentBass;

    this.analysis.rawArray = [];
    const step = Math.floor(binCount / 32);
    for (let i = 0; i < 32; i++) {
      this.analysis.rawArray.push(this.freqData[i * step] / 255);
    }

    this.analysis.activeDeck = this.activeDeck;
    this.analysis.crossfadeProgress = this.crossfadeProgress;
    this.analysis.isCrossfading = this.isCrossfading;
    this.analysis.deckALevel = this.activeDeck === 'A' ? this.analysis.volume * 1.4 : (this.isCrossfading ? (1 - this.crossfadeProgress) * this.analysis.volume : 0.02);
    this.analysis.deckBLevel = this.activeDeck === 'B' ? this.analysis.volume * 1.4 : (this.isCrossfading ? this.crossfadeProgress * this.analysis.volume : 0.02);

    // Live BPM reflecting Pitch Fader multiplier
    this.analysis.bpmA = (this.deckStates.A.detectedBpm || 128) * this.deckStates.A.pitch;
    this.analysis.bpmB = (this.deckStates.B.detectedBpm || 126) * this.deckStates.B.pitch;
    this.analysis.mixer = this.liveMixerState;
    this.analysis.mixStyle = this.isCrossfading ? this.getMixStyleLabel(this.currentMixStyle) : null;

    return this.analysis;
  }

  update() {
    return this.getAudioAnalysis();
  }
}
