import express from 'express';
import cors from 'cors';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import * as musicMetadata from 'music-metadata';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Zero-dependency .env loader
const envFile = path.join(__dirname, '.env');
if (fs.existsSync(envFile)) {
  const envContent = fs.readFileSync(envFile, 'utf-8');
  for (const line of envContent.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx !== -1) {
      const key = trimmed.slice(0, eqIdx).trim();
      const val = trimmed.slice(eqIdx + 1).trim().replace(/^["'](.*)["']$/, '$1');
      if (process.env[key] === undefined) {
        process.env[key] = val;
      }
    }
  }
}

const app = express();
app.set('trust proxy', 1);
const PORT = process.env.PORT || 3000;
const MUSIC_DIR = process.env.MUSIC_DIR || 'D:\\Soundcloud';

app.disable('x-powered-by');
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

app.use(cors());
app.use(express.json({ limit: '100kb' }));

// Serve static frontend
app.use(express.static(path.join(__dirname, 'dist')));
app.use('/public', express.static(path.join(__dirname, 'public')));

// In-memory cover art cache — avoids re-parsing audio files on every request
// Key: track.id, Value: { data: Buffer, format: string } | null (cache miss)
const COVER_CACHE_MAX = 200;
const coverCache = new Map();


// Supported audio formats
const AUDIO_EXTENSIONS = new Set(['.mp3', '.wav', '.ogg', '.flac', '.m4a', '.aac', '.wma', '.opus']);
const CACHE_FILE = path.join(__dirname, 'genre_library_cache.json');
const STATS_FILE = path.join(__dirname, 'stats.json');

// Live presence & visitor stats configuration
const LISTENER_TTL_MS = 40000;
const MAX_ACTIVE_LISTENERS = 5000;
const MAX_COUNTED_SESSIONS = 10000;
const CLIENT_ID_RE = /^[a-zA-Z0-9_-]{8,64}$/;

// Genre Knowledge Base & Smart Categorization
const GENRE_RULES = [
  {
    id: 'techno',
    name: 'TECHNO & ACID',
    icon: '⚡',
    color: '#00f0ff',
    defaultBpm: 128,
    keywords: [
      'techno', 'acid', 'tolkachev', 'mork', 'mörk', 'tresor', 'berghain', 'semantica',
      'token', 'killekill', 'blawan', 'surgeon', 'detach', 'cravo', 'dvs1', 'rodhad', 'rødhåd',
      'ostgut', 'modular', 'industrial', 'dark', 'pole', 'recondite', 'avalon', 'shift',
      'matrix', 'hardwax', 'krz', 'phase', 'clique', 'stomp', 'dystopia', 'concrete',
      'scifi', 'pessimist', 'die orakel', 'crf007', 'antigone'
    ]
  },
  {
    id: 'house',
    name: 'HOUSE & DEEP',
    icon: '🌴',
    color: '#ff6b35',
    defaultBpm: 124,
    keywords: [
      'house', 'deep', 'lehult', 'lobster theremin', 'giegling', 'smallville', 'disco',
      'funk', 'groove', 'garage', 'afro', 'chicago', 'detroit', 'kerri', 'moodymann',
      'parrish', 'mall grab', 'peggy', 'ross from friends', 'boring', 'four tet', 'floating points',
      'bicep', 'dusky', 'keinemusik', 'soul', 'vocal', 'summer', 'beach', 'sunset', 'filter',
      'qc records', 'qnete', 'carmel', 'fur coat', 'parallel'
    ]
  },
  {
    id: 'bass',
    name: 'UK BASS & BREAKS',
    icon: '🛸',
    color: '#a855f7',
    defaultBpm: 168,
    keywords: [
      'overmono', 'jungle', 'dnb', 'drum & bass', 'drum and bass', 'breakbeat', 'breaks',
      'dubstep', 'ukg', '2-step', 'laksa', 'bastakiya', 'boddika', 'joy orbison', 'skee mask',
      'djrum', 'special request', 'calibre', 'goldie', 'bukem', 'sherelle', 'sulley', 'rave',
      'bass', 'sub', 'grime', 'dubplate', 'tapes', 'amen', 'roller', 'human pitch', 'bjika'
    ]
  },
  {
    id: 'lofi',
    name: 'LO-FI & CHILL',
    icon: '☕',
    color: '#ffd000',
    defaultBpm: 84,
    keywords: [
      'lo-fi', 'lofi', 'ambient', 'chill', 'downtempo', 'trip-hop', 'beats', 'relax',
      'drone', 'tape', 'sleep', 'snow', 'forest', 'space', 'calm', 'dream', 'piano',
      'acoustic', 'nostalgia', 'meditation', 'morning', 'night', 'rain', 'slow', 'htrk'
    ]
  },
  {
    id: 'electro',
    name: 'ELECTRO & SYNTH',
    icon: '🔮',
    color: '#00ff88',
    defaultBpm: 132,
    keywords: [
      'electro', 'synth', 'synthwave', 'retrowave', 'cyberpunk', '214', 'helios',
      'drexciya', 'aux 88', 'dopplereffekt', 'gesloten cirkel', 'vocoder', '808', 'analog',
      'robotic', 'sci-fi', 'future', 'neon', 'wave', 'cyber', 'uncanny valley'
    ]
  }
];

let playlist = [];
let genreCache = {};
let activeGenreFilter = 'all';
let currentIndex = 0;
let trackStartTime = Date.now();
let trackDuration = 180;
let isRadioRunning = false;
let isAdvancing = false;
let isRescanning = false;
let advancementTimer = null;
let saveCacheDebounce = null;
let saveStatsDebounce = null;
let history = [];

// Live listeners & persistent visitor counter
let siteStats = { totalVisits: 0 };
const activeListeners = new Map(); // cid -> { lastSeen, playing }
const countedSessions = new Set(); // session cids already counted toward totalVisits

// Isolated LIVE broadcast relay (PC sender -> /api/live/ingest -> GET /api/live)
const MAX_LIVE_CLIENTS = 100;
const LIVE_IDLE_TIMEOUT_MS = 15000;
const LIVE_RING_MAX_BYTES = 128 * 1024;
const liveState = {
  active: false,
  title: 'Live DJ Set',
  artist: 'JMF Live',
  startedAt: null,
  lastChunkAt: 0,
  ingestReq: null,
  clients: new Set(),
  ringChunks: [],
  ringBytes: 0,
  bytesIn: 0
};

function sanitizeLiveText(raw, fallback, maxLen = 100) {
  if (typeof raw !== 'string') return fallback;
  let decoded = raw;
  try { decoded = decodeURIComponent(raw); } catch (_) {}
  const cleaned = decoded.replace(/[\r\n\t]+/g, ' ').trim();
  return cleaned ? cleaned.slice(0, maxLen) : fallback;
}

function getLivePayload() {
  if (liveState.active && liveState.lastChunkAt > 0 && Date.now() - liveState.lastChunkAt > LIVE_IDLE_TIMEOUT_MS) {
    endLiveBroadcast(true);
  }
  return {
    active: liveState.active,
    title: liveState.title,
    artist: liveState.artist,
    startedAt: liveState.startedAt,
    listeners: liveState.clients.size
  };
}

function endLiveBroadcast(closeClients = true) {
  if (liveState.ingestReq) {
    const req = liveState.ingestReq;
    liveState.ingestReq = null;
    try { req.destroy(); } catch (_) {}
  }
  liveState.active = false;
  liveState.startedAt = null;
  liveState.lastChunkAt = 0;
  liveState.ringChunks = [];
  liveState.ringBytes = 0;
  liveState.bytesIn = 0;
  if (closeClients && liveState.clients.size > 0) {
    for (const clientRes of liveState.clients) {
      try { clientRes.end(); } catch (_) {}
    }
    liveState.clients.clear();
  }
}

// Ephemeral HMAC secret & TTL for signed per-track stream URLs (prevents open ID scraping)
const STREAM_TOKEN_SECRET = process.env.STREAM_TOKEN_SECRET || crypto.randomBytes(32).toString('hex');
const STREAM_TOKEN_TTL_SEC = Math.max(300, Math.min(86400, Number(process.env.STREAM_TOKEN_TTL_SEC) || 1800));

function signStreamToken(trackId) {
  const exp = Math.floor(Date.now() / 1000) + STREAM_TOKEN_TTL_SEC;
  const payload = `${trackId}.${exp}`;
  const sig = crypto.createHmac('sha256', STREAM_TOKEN_SECRET).update(payload).digest('base64url').slice(0, 24);
  return `${exp}.${sig}`;
}

function verifyStreamToken(trackId, token) {
  if (typeof token !== 'string') return false;
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0 || dotIdx === token.length - 1) return false;
  const expStr = token.slice(0, dotIdx);
  const providedSig = token.slice(dotIdx + 1);
  if (!/^\d+$/.test(expStr)) return false;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false;
  const expectedSig = crypto
    .createHmac('sha256', STREAM_TOKEN_SECRET)
    .update(`${trackId}.${exp}`)
    .digest('base64url')
    .slice(0, 24);
  return safeKeyEquals(providedSig, expectedSig);
}

// Helper: Format fallback title/artist from filename
function parseFilename(filename) {
  const nameWithoutExt = path.parse(filename).name;
  let cleanName = nameWithoutExt.replace(/^[0-9\s._\-()]+/, '').trim();
  if (cleanName.includes(' - ')) {
    const parts = cleanName.split(' - ');
    return {
      artist: parts[0].trim(),
      title: parts.slice(1).join(' - ').trim()
    };
  }
  return {
    artist: 'JMF Radio',
    title: cleanName || nameWithoutExt
  };
}

// Smart Genre Classifier
function classifyGenre(title, artist, filename, album) {
  const combinedText = `${title} ${artist} ${filename} ${album}`.toLowerCase();
  
  for (const genre of GENRE_RULES) {
    for (const kw of genre.keywords) {
      if (combinedText.includes(kw)) {
        return {
          id: genre.id,
          name: genre.name,
          icon: genre.icon,
          color: genre.color,
          bpm: genre.defaultBpm + Math.floor((Math.random() - 0.5) * 6)
        };
      }
    }
  }

  // Fallback deterministic distribution based on string hash
  let hash = 0;
  for (let i = 0; i < combinedText.length; i++) {
    hash = ((hash << 5) - hash) + combinedText.charCodeAt(i);
    hash |= 0;
  }
  const fallbackGenres = ['techno', 'house', 'bass', 'lofi', 'electro'];
  const chosenId = fallbackGenres[Math.abs(hash) % fallbackGenres.length];
  const g = GENRE_RULES.find(x => x.id === chosenId);
  return {
    id: g.id,
    name: g.name,
    icon: g.icon,
    color: g.color,
    bpm: g.defaultBpm + Math.floor((Math.random() - 0.5) * 6)
  };
}

// Recursive file scanner
async function scanDirectory(dir) {
  const results = [];
  try {
    const entries = await fs.promises.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        const subFiles = await scanDirectory(fullPath);
        results.push(...subFiles);
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        if (AUDIO_EXTENSIONS.has(ext)) {
          results.push(fullPath);
        }
      }
    }
  } catch (err) {
    console.error(`Error reading directory ${dir}:`, err.message);
  }
  return results;
}

// Fisher-Yates Shuffle
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function serializeTrack(track) {
  if (!track) return null;
  return {
    id: track.id,
    title: track.title,
    artist: track.artist,
    album: track.album || 'SoundCloud Collection',
    duration: track.duration || 180,
    bpm: track.bpm || 128,
    year: track.year ?? null,
    bitrate: track.bitrate || 192,
    hasCover: !!track.hasCover,
    genre: track.genre || null,
    streamToken: signStreamToken(track.id)
  };
}

function bpmDistance(a, b) {
  const bpmA = Number(a) || 128;
  const bpmB = Number(b) || 128;
  return Math.min(
    Math.abs(bpmA - bpmB),
    Math.abs(bpmA * 2 - bpmB),
    Math.abs(bpmA / 2 - bpmB)
  );
}

function getRecentHistoryIds(limit = 8) {
  const ids = new Set();
  for (let i = 0; i < Math.min(limit, history.length); i++) {
    if (history[i]?.id !== undefined && history[i]?.id !== null) {
      ids.add(history[i].id);
    }
  }
  return ids;
}

function buildStatusPayload() {
  if (playlist.length === 0) {
    return { isPlaying: false, totalTracks: 0, activeGenre: activeGenreFilter, track: null, currentTrack: null, queue: [], history };
  }

  const current = playlist[currentIndex];
  const elapsed = Math.min(trackDuration, (Date.now() - trackStartTime) / 1000);

  const filtered = getFilteredIndices(activeGenreFilter);
  const recentIds = getRecentHistoryIds(8);
  const used = new Set([currentIndex]);
  const queue = [];
  const queueCount = Math.min(6, Math.max(0, filtered.length - 1));
  let anchorBpm = current?.bpm || 128;

  for (let step = 0; step < queueCount; step++) {
    let bestIdx = -1;
    let bestDist = Infinity;
    for (const idx of filtered) {
      if (used.has(idx)) continue;
      if (recentIds.has(playlist[idx]?.id)) continue;
      const d = bpmDistance(playlist[idx]?.bpm, anchorBpm);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = idx;
      }
    }
    // Fallback if genre bucket is smaller than queue + history window
    if (bestIdx === -1) {
      for (const idx of filtered) {
        if (used.has(idx)) continue;
        const d = bpmDistance(playlist[idx]?.bpm, anchorBpm);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = idx;
        }
      }
    }
    if (bestIdx === -1 || !playlist[bestIdx]) break;
    used.add(bestIdx);
    anchorBpm = playlist[bestIdx].bpm || anchorBpm;
    queue.push({
      id: playlist[bestIdx].id,
      title: playlist[bestIdx].title,
      artist: playlist[bestIdx].artist,
      duration: playlist[bestIdx].duration || 180,
      bpm: playlist[bestIdx].bpm || 128,
      genre: playlist[bestIdx].genre || null,
      streamToken: signStreamToken(playlist[bestIdx].id)
    });
  }

  const trackObj = serializeTrack(current);

  return {
    isPlaying: true,
    currentIndex,
    totalTracks: playlist.length,
    activeGenre: activeGenreFilter,
    elapsedTime: elapsed,
    serverProgress: elapsed,
    serverTime: Date.now(),
    track: trackObj,
    currentTrack: trackObj,
    queue,
    history,
    stats: getStatsSnapshot(),
    live: getLivePayload()
  };
}

// Load / Save Persistent Visitor Stats
function loadStats() {
  try {
    if (fs.existsSync(STATS_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(STATS_FILE, 'utf8'));
      const visits = Number(parsed?.totalVisits);
      siteStats = {
        totalVisits: Number.isFinite(visits) && visits >= 0 ? Math.floor(visits) : 0
      };
    }
  } catch (err) {
    console.warn('Could not load stats file, starting fresh:', err.message);
    siteStats = { totalVisits: 0 };
  }
}

async function saveStats() {
  try {
    const tmpFile = `${STATS_FILE}.tmp`;
    const payload = JSON.stringify({
      totalVisits: siteStats.totalVisits,
      updatedAt: new Date().toISOString()
    }, null, 2);
    await fs.promises.writeFile(tmpFile, payload, 'utf8');
    await fs.promises.rename(tmpFile, STATS_FILE);
  } catch (e) {
    console.error('Error saving stats:', e.message);
  }
}

function requestStatsSave() {
  if (saveStatsDebounce) clearTimeout(saveStatsDebounce);
  saveStatsDebounce = setTimeout(saveStats, 2000);
}

function pruneListeners(now = Date.now()) {
  for (const [cid, entry] of activeListeners) {
    if (now - entry.lastSeen > LISTENER_TTL_MS) {
      activeListeners.delete(cid);
    }
  }
}

function recordPresence(req) {
  const now = Date.now();
  pruneListeners(now);

  const rawCid = typeof req.query?.cid === 'string' ? req.query.cid.trim() : '';
  if (!rawCid || !CLIENT_ID_RE.test(rawCid)) return;

  const playing = req.query.playing === '1' || req.query.playing === 'true';
  if (!activeListeners.has(rawCid) && activeListeners.size >= MAX_ACTIVE_LISTENERS) {
    const oldestKey = activeListeners.keys().next().value;
    if (oldestKey !== undefined) activeListeners.delete(oldestKey);
  }
  activeListeners.delete(rawCid);
  activeListeners.set(rawCid, { lastSeen: now, playing });

  if (req.query.visit === '1' && !countedSessions.has(rawCid)) {
    if (countedSessions.size >= MAX_COUNTED_SESSIONS) {
      const oldestSession = countedSessions.values().next().value;
      if (oldestSession !== undefined) countedSessions.delete(oldestSession);
    }
    countedSessions.add(rawCid);
    siteStats.totalVisits += 1;
    requestStatsSave();
  }
}

function getStatsSnapshot() {
  const now = Date.now();
  pruneListeners(now);
  let listening = 0;
  for (const entry of activeListeners.values()) {
    if (entry.playing) listening += 1;
  }
  return {
    online: activeListeners.size,
    listening,
    totalVisits: siteStats.totalVisits
  };
}

// Load / Save Genre Cache
function loadGenreCache() {
  try {
    if (fs.existsSync(CACHE_FILE)) {
      const raw = fs.readFileSync(CACHE_FILE, 'utf8');
      genreCache = JSON.parse(raw);
    }
  } catch (err) {
    console.warn('Could not load genre cache, starting fresh:', err.message);
    genreCache = {};
  }
}

async function saveGenreCache() {
  try {
    const tmpFile = `${CACHE_FILE}.tmp`;
    await fs.promises.writeFile(tmpFile, JSON.stringify(genreCache, null, 2), 'utf8');
    await fs.promises.rename(tmpFile, CACHE_FILE);
  } catch (e) {
    console.error('Error saving genre cache:', e.message);
  }
}

// ========================================================
// 🥁 BACKGROUND FFMPEG BPM ANALYZER (zero temp files, low CPU)
// ========================================================
const BPM_SAMPLE_RATE = 11025;
const BPM_WINDOW_SEC = 40;
const BPM_WORKER_DELAY_MS = 1800;
const BPM_FFMPEG_TIMEOUT_MS = 15000;
const BPM_MAX_PCM_BYTES = BPM_SAMPLE_RATE * BPM_WINDOW_SEC * 2 + 65536;
const BPM_GENRE_RANGES = {
  lofi: [70, 114],
  house: [108, 138],
  techno: [116, 152],
  electro: [108, 148],
  bass: [118, 178]
};

let ffmpegAvailable = null; // null = unchecked, true/false
let bpmWorkerTimer = null;
let bpmWorkerBusy = false;
let bpmAnalyzedSessionCount = 0;

function checkFfmpegAvailable() {
  if (ffmpegAvailable !== null) return Promise.resolve(ffmpegAvailable);
  return new Promise((resolve) => {
    const proc = spawn('ffmpeg', ['-version'], { stdio: 'ignore' });
    const timer = setTimeout(() => {
      try { proc.kill('SIGKILL'); } catch (_) {}
      ffmpegAvailable = false;
      resolve(false);
    }, 3000);
    proc.on('error', () => {
      clearTimeout(timer);
      ffmpegAvailable = false;
      resolve(false);
    });
    proc.on('close', (code) => {
      clearTimeout(timer);
      ffmpegAvailable = code === 0;
      resolve(ffmpegAvailable);
    });
  });
}

function decodeBassPcm(filePath, startSec, lengthSec) {
  return new Promise((resolve, reject) => {
    const args = [
      '-v', 'error',
      '-ss', String(Math.max(0, Math.floor(startSec))),
      '-t', String(lengthSec),
      '-i', filePath,
      '-vn',
      '-ac', '1',
      '-ar', String(BPM_SAMPLE_RATE),
      '-af', 'lowpass=f=220',
      '-f', 's16le',
      'pipe:1'
    ];
    const proc = spawn('ffmpeg', args, { stdio: ['ignore', 'pipe', 'ignore'] });
    const chunks = [];
    let totalBytes = 0;
    let settled = false;

    const finish = (err, buf) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (err) reject(err);
      else resolve(buf);
    };

    const timer = setTimeout(() => {
      try { proc.kill('SIGKILL'); } catch (_) {}
      finish(new Error('ffmpeg timeout'));
    }, BPM_FFMPEG_TIMEOUT_MS);

    proc.stdout.on('data', (chunk) => {
      totalBytes += chunk.length;
      if (totalBytes <= BPM_MAX_PCM_BYTES) {
        chunks.push(chunk);
      } else {
        try { proc.kill('SIGKILL'); } catch (_) {}
      }
    });

    proc.on('error', (err) => finish(err));
    proc.on('close', (code) => {
      if (code === 0 && totalBytes > BPM_SAMPLE_RATE * 8) {
        finish(null, Buffer.concat(chunks));
      } else {
        finish(new Error(`ffmpeg exited ${code} (bytes=${totalBytes})`));
      }
    });
  });
}

function estimateBpmFromPcm(pcmBuffer, sampleRate = BPM_SAMPLE_RATE, genreId = null) {
  const sampleCount = Math.floor(pcmBuffer.length / 2);
  const frameSize = 256;
  const hopSize = 128;
  const numFrames = Math.floor((sampleCount - frameSize) / hopSize);
  if (numFrames < 400) return null; // Too short for reliable tempo estimate

  // 1. Compute bass RMS energy per frame
  const energy = new Float32Array(numFrames);
  let maxEnergy = 0;
  for (let f = 0; f < numFrames; f++) {
    const start = f * hopSize;
    let sumSq = 0;
    for (let i = 0; i < frameSize; i++) {
      const s = pcmBuffer.readInt16LE((start + i) * 2) / 32768;
      sumSq += s * s;
    }
    const rms = Math.sqrt(sumSq / frameSize);
    energy[f] = rms;
    if (rms > maxEnergy) maxEnergy = rms;
  }
  if (maxEnergy < 0.01) return null; // Near-silent section

  // 2. Half-wave rectified onset novelty envelope (zero-mean, normalized)
  const onset = new Float32Array(numFrames);
  let sumOnset = 0;
  for (let f = 1; f < numFrames; f++) {
    const diff = energy[f] - energy[f - 1];
    if (diff > 0) {
      onset[f] = diff;
      sumOnset += diff;
    }
  }
  const meanOnset = sumOnset / numFrames;
  let variance = 0;
  for (let f = 0; f < numFrames; f++) {
    const centered = onset[f] - meanOnset;
    onset[f] = centered;
    variance += centered * centered;
  }
  const denomBase = Math.sqrt(variance / numFrames);
  if (denomBase < 1e-5) return null;

  // 3. Normalized autocorrelation across 68..182 BPM (0.5 BPM resolution)
  const envRate = sampleRate / hopSize;
  const scores = [];
  let bestBpm = 0;
  let bestScore = -Infinity;

  const evalAcf = (bpm) => {
    const lag = (60 * envRate) / bpm;
    const lagInt = Math.floor(lag);
    const frac = lag - lagInt;
    const limit = numFrames - lagInt - 2;
    if (limit <= 100) return 0;

    let dot = 0;
    let normA = 0;
    let normB = 0;
    for (let i = 0; i < limit; i++) {
      const a = onset[i];
      const b = onset[i + lagInt] * (1 - frac) + onset[i + lagInt + 1] * frac;
      dot += a * b;
      normA += a * a;
      normB += b * b;
    }
    const d = Math.sqrt(normA * normB);
    return d > 0 ? dot / d : 0;
  };

  const scoreMap = new Map();
  for (let bpm = 68; bpm <= 182; bpm += 0.5) {
    const sc = evalAcf(bpm);
    scoreMap.set(bpm, sc);
    scores.push(sc);
    if (sc > bestScore) {
      bestScore = sc;
      bestBpm = bpm;
    }
  }

  // Reject beatless / ambient tracks with flat autocorrelation
  const sorted = [...scores].sort((a, b) => a - b);
  const medianScore = Math.max(0.001, sorted[Math.floor(sorted.length / 2)]);
  if (bestScore < 0.08 || bestScore < medianScore * 2.2) {
    return null;
  }

  // 4. Resolve half-time / double-time ambiguity using genre natural tempo range
  const [rangeMin, rangeMax] = BPM_GENRE_RANGES[genreId] || [85, 168];
  let chosenBpm = bestBpm;
  if (chosenBpm < rangeMin && chosenBpm * 2 <= 182) {
    const dbl = Math.round(chosenBpm * 2 * 2) / 2;
    const dblScore = scoreMap.get(dbl) ?? evalAcf(dbl);
    if (dblScore >= bestScore * 0.65) chosenBpm = dbl;
  } else if (chosenBpm > rangeMax && chosenBpm / 2 >= 68) {
    const half = Math.round((chosenBpm / 2) * 2) / 2;
    const halfScore = scoreMap.get(half) ?? evalAcf(half);
    if (halfScore >= bestScore * 0.65) chosenBpm = half;
  }

  return Math.round(chosenBpm);
}

function pickNextBpmCandidate() {
  if (playlist.length === 0) return null;
  // Prioritize currently playing track first
  const cur = playlist[currentIndex];
  if (cur && !cur.bpmChecked && cur.bpmSource !== 'tag') return cur;

  // Then upcoming tracks near current BPM
  const filtered = getFilteredIndices(activeGenreFilter);
  const currentBpm = cur?.bpm || 128;
  const nearUnchecked = filtered
    .filter((idx) => playlist[idx] && !playlist[idx].bpmChecked && playlist[idx].bpmSource !== 'tag')
    .sort((a, b) => bpmDistance(playlist[a].bpm, currentBpm) - bpmDistance(playlist[b].bpm, currentBpm));
  if (nearUnchecked.length > 0) return playlist[nearUnchecked[0]];

  // Finally any remaining track in the playlist
  return playlist.find((t) => !t.bpmChecked && t.bpmSource !== 'tag') || null;
}

function scheduleBpmWorker(delayMs = BPM_WORKER_DELAY_MS) {
  if (bpmWorkerTimer) clearTimeout(bpmWorkerTimer);
  bpmWorkerTimer = setTimeout(runBpmWorkerStep, delayMs);
}

async function runBpmWorkerStep() {
  bpmWorkerTimer = null;
  if (!isRadioRunning || isRescanning || bpmWorkerBusy || playlist.length === 0) {
    scheduleBpmWorker(BPM_WORKER_DELAY_MS * 2);
    return;
  }
  const available = await checkFfmpegAvailable();
  if (!available) {
    console.log('ℹ️ [BPM] ffmpeg not found — skipping background audio BPM analysis.');
    return;
  }

  const track = pickNextBpmCandidate();
  if (!track) {
    console.log(`✅ [BPM] Background analysis complete (${bpmAnalyzedSessionCount} analyzed this session).`);
    return;
  }

  bpmWorkerBusy = true;
  try {
    const dur = Number(track.duration) || 180;
    const startSec = dur > 60 ? Math.max(10, Math.min(dur * 0.35, 90)) : 0;
    const pcm = await decodeBassPcm(track.path, startSec, Math.min(BPM_WINDOW_SEC, Math.max(20, Math.floor(dur - startSec))));
    const detected = estimateBpmFromPcm(pcm, BPM_SAMPLE_RATE, track.genre?.id || null);

    track.bpmChecked = true;
    if (detected) {
      const prevBpm = track.bpm;
      track.bpm = detected;
      track.bpmSource = 'audio';
      if (bpmAnalyzedSessionCount < 3) {
        console.log(`🥁 [BPM] ${track.artist} - ${track.title}: ${prevBpm} -> ${detected} BPM`);
      }
    } else {
      track.bpmSource = track.bpmSource || 'fallback';
    }

    const existing = genreCache[track.path] || {};
    genreCache[track.path] = {
      ...existing,
      title: existing.title || track.title,
      artist: existing.artist || track.artist,
      album: existing.album || track.album,
      duration: existing.duration || track.duration,
      genre: existing.genre || track.genre,
      bpm: track.bpm,
      bpmSource: track.bpmSource,
      bpmChecked: true
    };
    requestCacheSave();
    bpmAnalyzedSessionCount += 1;

    if (bpmAnalyzedSessionCount % 25 === 0) {
      const doneCount = playlist.filter((t) => t.bpmChecked || t.bpmSource === 'tag').length;
      console.log(`🥁 [BPM] Progress: ${doneCount}/${playlist.length} tracks checked.`);
    }
  } catch (err) {
    // Mark checked so unreadable/corrupt files aren't retried endlessly
    track.bpmChecked = true;
    const existing = genreCache[track.path] || {};
    genreCache[track.path] = { ...existing, bpmChecked: true, bpm: track.bpm };
    requestCacheSave();
  } finally {
    bpmWorkerBusy = false;
    scheduleBpmWorker(BPM_WORKER_DELAY_MS);
  }
}

function requestCacheSave() {
  if (saveCacheDebounce) clearTimeout(saveCacheDebounce);
  saveCacheDebounce = setTimeout(saveGenreCache, 1500);
}

// Extract metadata with strict timeout and fallback
async function getTrackMetadata(filePath, id) {
  const fallback = parseFilename(path.basename(filePath));
  let statSize = 0;
  try {
    const st = await fs.promises.stat(filePath);
    statSize = st.size;
  } catch (err) {
    if (err.code !== 'ENOENT') console.warn(`stat failed for ${filePath}:`, err.message);
  }

  const estimatedDuration = statSize > 0 ? Math.round(statSize / (24 * 1024)) : 180;

  let meta = {
    id,
    path: filePath,
    filename: path.basename(filePath),
    title: fallback.title,
    artist: fallback.artist,
    album: 'SoundCloud Collection',
    duration: Math.max(60, Math.min(3600, estimatedDuration)),
    year: null,
    bitrate: 192,
    bpm: null,
    hasCover: false,
    genre: null
  };

  // Check cache first for instant load (re-parse once if older entry lacked real duration check)
  if (genreCache[filePath] && genreCache[filePath].durationChecked) {
    Object.assign(meta, genreCache[filePath]);
    return meta;
  }

  let durationAccurate = false;
  let bpmSource = 'fallback';
  const parsePromise = musicMetadata.parseFile(filePath, { duration: true, skipCovers: true });
  const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 1500));

  try {
    const mm = await Promise.race([parsePromise, timeoutPromise]);
    if (mm.common.title) meta.title = mm.common.title;
    if (mm.common.artist) meta.artist = mm.common.artist;
    if (mm.common.album) meta.album = mm.common.album;
    if (mm.common.year) meta.year = mm.common.year;
    if (mm.common.bpm) {
      meta.bpm = Math.round(mm.common.bpm * 10) / 10;
      bpmSource = 'tag';
    }
    if (mm.format.duration) {
      meta.duration = Math.round(mm.format.duration * 10) / 10;
      durationAccurate = true;
    }
    if (mm.format.bitrate) meta.bitrate = Math.round(mm.format.bitrate / 1000);
  } catch (err) {
    if (err.message !== 'timeout') {
      console.warn(`Metadata parse warning for ${meta.filename}:`, err.message);
    }
  }

  // Smart Genre Assignment
  const g = classifyGenre(meta.title, meta.artist, meta.filename, meta.album);
  meta.genre = g;
  const existingCache = genreCache[filePath];
  if (bpmSource === 'tag') {
    meta.bpmSource = 'tag';
    meta.bpmChecked = true;
  } else if (existingCache?.bpmChecked && existingCache?.bpm) {
    meta.bpm = existingCache.bpm;
    meta.bpmSource = existingCache.bpmSource || 'audio';
    meta.bpmChecked = true;
  } else {
    if (!meta.bpm) meta.bpm = g.bpm;
    meta.bpmSource = 'fallback';
    meta.bpmChecked = false;
  }

  genreCache[filePath] = {
    title: meta.title,
    artist: meta.artist,
    album: meta.album,
    duration: meta.duration,
    durationAccurate,
    durationChecked: true,
    bpm: meta.bpm,
    bpmSource: meta.bpmSource,
    bpmChecked: meta.bpmChecked,
    genre: meta.genre
  };

  meta.durationAccurate = durationAccurate;
  meta.durationChecked = true;
  return meta;
}

// Initialize playlist & analyze library
async function initRadio() {
  if (isRescanning) return;
  isRescanning = true;
  try {
    console.log(`\n🎧 [JMF Radio] Scanning music library at: ${MUSIC_DIR}`);
    loadGenreCache();
    loadStats();
    const files = await scanDirectory(MUSIC_DIR);
    console.log(`📁 Found ${files.length} audio tracks in directory.`);

    if (files.length === 0) {
      console.warn('⚠️ No audio files found in the specified folder.');
      return;
    }

    const shuffledPaths = shuffleArray(files);
    const nextPlaylist = [];

    for (let i = 0; i < shuffledPaths.length; i++) {
      const fn = path.basename(shuffledPaths[i]);
      const parsed = parseFilename(fn);
      const cached = genreCache[shuffledPaths[i]];
      const g = cached?.genre || classifyGenre(parsed.title, parsed.artist, fn, '');

      nextPlaylist.push({
        id: i,
        path: shuffledPaths[i],
        filename: fn,
        title: cached?.title || parsed.title,
        artist: cached?.artist || parsed.artist,
        album: cached?.album || 'SoundCloud Collection',
        duration: cached?.duration || 180,
        bpm: cached?.bpm || g.bpm,
        bpmSource: cached?.bpmSource || 'fallback',
        bpmChecked: !!cached?.bpmChecked,
        genre: g,
        loaded: !!cached,
        durationChecked: !!cached?.durationChecked
      });
    }

    // Swap atomically and invalidate ID-keyed cover cache & stale history
    playlist = nextPlaylist;
    coverCache.clear();
    history = [];

    // Save cache asynchronously
    requestCacheSave();

    currentIndex = 0;
    await playTrack(currentIndex);
    isRadioRunning = true;

    // Single advancement timer lifecycle
    if (advancementTimer) clearInterval(advancementTimer);
    advancementTimer = setInterval(checkTrackAdvancement, 1000);

    // Kick off gentle background BPM analysis (1 track at a time via ffmpeg)
    bpmAnalyzedSessionCount = 0;
    scheduleBpmWorker(5000);
  } finally {
    isRescanning = false;
  }
}

// Filter playlist by active genre
function getFilteredIndices(genreId = activeGenreFilter) {
  if (genreId === 'all') {
    return playlist.map((_, idx) => idx);
  }
  const indices = [];
  for (let i = 0; i < playlist.length; i++) {
    if (playlist[i].genre && playlist[i].genre.id === genreId) {
      indices.push(i);
    }
  }
  return indices.length > 0 ? indices : playlist.map((_, idx) => idx);
}

function getNextFilteredIndex() {
  const filtered = getFilteredIndices(activeGenreFilter);
  if (filtered.length <= 1) return filtered[0] ?? 0;

  const currentBpm = playlist[currentIndex]?.bpm || 128;
  const recentIds = getRecentHistoryIds(8);
  let candidates = filtered.filter((idx) => idx !== currentIndex && !recentIds.has(playlist[idx]?.id));
  if (candidates.length === 0) {
    candidates = filtered.filter((idx) => idx !== currentIndex);
  }
  if (candidates.length === 0) return filtered[0];

  // Rank candidates by BPM closeness (including half/double-time) and pick randomly from top 5
  const ranked = candidates
    .map((idx) => ({ idx, dist: bpmDistance(playlist[idx]?.bpm, currentBpm) }))
    .sort((a, b) => a.dist - b.dist);
  const poolSize = Math.min(5, ranked.length);
  return ranked[Math.floor(Math.random() * poolSize)].idx;
}

async function playTrack(index) {
  if (playlist.length === 0) return;
  if (index >= playlist.length || index < 0) {
    index = getNextFilteredIndex();
  }

  currentIndex = index;
  const current = playlist[currentIndex];

  if (!current.loaded || !current.durationChecked) {
    const fullMeta = await getTrackMetadata(current.path, current.id);
    Object.assign(current, fullMeta, { loaded: true, durationChecked: true });
    requestCacheSave();
  }

  trackDuration = current.duration || 180;
  trackStartTime = Date.now();

  console.log(`\n▶️ [NOW PLAYING ON JMF RADIO] (#${currentIndex + 1}/${playlist.length})`);
  console.log(`   🎵 ${current.artist} - ${current.title} [${current.genre?.name || 'MUSIC'}]`);
  console.log(`   ⏱️ Duration: ${Math.floor(trackDuration / 60)}:${Math.floor(trackDuration % 60).toString().padStart(2, '0')} | ${current.bpm || 128} BPM`);

  history.unshift({
    id: current.id,
    title: current.title,
    artist: current.artist,
    genre: current.genre,
    bpm: current.bpm,
    time: new Date().toLocaleTimeString()
  });
  if (history.length > 10) history.pop();
}

async function checkTrackAdvancement() {
  if (liveState.active && liveState.lastChunkAt > 0 && Date.now() - liveState.lastChunkAt > LIVE_IDLE_TIMEOUT_MS) {
    console.log('⏹️ [LIVE] Stream idle timeout — returning listeners to AutoDJ.');
    endLiveBroadcast(true);
  }
  if (!isRadioRunning || isAdvancing || isRescanning || playlist.length === 0) return;
  const elapsed = (Date.now() - trackStartTime) / 1000;
  if (elapsed >= trackDuration) {
    isAdvancing = true;
    try {
      await playTrack(getNextFilteredIndex());
    } finally {
      isAdvancing = false;
    }
  }
}

// Optional DJ Authentication middleware (cached from startup env, constant-time compare)
function safeKeyEquals(provided, expected) {
  if (typeof provided !== 'string' || typeof expected !== 'string') return false;
  const a = Buffer.from(provided, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function requireDjAuth(req, res, next) {
  const djPass = process.env.DJ_PASSWORD || null;
  if (!djPass) return next(); // Open mode if not configured

  // Detect if request came through public tunnel (Cloudflare, ngrok, reverse proxy)
  const forwarded = req.headers['x-forwarded-for'] || req.headers['cf-connecting-ip'] || req.headers['x-real-ip'];
  const rawIp = req.socket?.remoteAddress || req.connection?.remoteAddress || '';
  const isDirectLocalhost = !forwarded && (rawIp === '127.0.0.1' || rawIp === '::1' || rawIp === '::ffff:127.0.0.1');

  // Direct localhost browser on host PC is authorized
  if (isDirectLocalhost) return next();

  // Remote / Tunnel clients must provide correct DJ key
  const clientKey = req.headers['x-dj-key'] || req.query.dj_key || req.body?.dj_key;
  if (safeKeyEquals(clientKey, djPass)) {
    return next();
  }

  return res.status(403).json({
    error: 'Broadcast is locked: DJ Password required to change tracks or genres for other listeners.'
  });
}

// 1. Get available genre filters with track counts
app.get('/api/genres', (req, res) => {
  const counts = { all: playlist.length, techno: 0, house: 0, bass: 0, lofi: 0, electro: 0 };
  for (const track of playlist) {
    if (track.genre?.id && counts[track.genre.id] !== undefined) {
      counts[track.genre.id]++;
    }
  }

  const list = [
    { id: 'all', name: 'ALL STYLES', icon: '🔥', count: counts.all, color: '#00f0ff' },
    ...GENRE_RULES.map(g => ({
      id: g.id,
      name: g.name,
      icon: g.icon,
      count: counts[g.id] || 0,
      color: g.color
    }))
  ];

  res.json({ genres: list, activeGenre: activeGenreFilter });
});

// 2. Select active radio stream genre filter
app.post('/api/genre/select', requireDjAuth, async (req, res) => {
  const { genre } = req.body || {};
  if (genre && (genre === 'all' || GENRE_RULES.some(g => g.id === genre))) {
    activeGenreFilter = genre;
    // Advance to a track from this genre
    const nextIdx = getNextFilteredIndex();
    await playTrack(nextIdx);
    return res.json({ success: true, ...buildStatusPayload() });
  }
  res.status(400).json({ error: 'Invalid genre' });
});

app.get(['/api/status', '/api/track'], (req, res) => {
  recordPresence(req);
  res.json(buildStatusPayload());
});

app.get('/api/stats', (req, res) => {
  recordPresence(req);
  res.json(getStatsSnapshot());
});

app.post(['/api/skip', '/api/next'], requireDjAuth, async (req, res) => {
  if (playlist.length === 0) return res.json({ success: false });
  await playTrack(getNextFilteredIndex());
  res.json({ success: true, ...buildStatusPayload() });
});

// Audio streaming helper (async stat to avoid blocking the event loop)
async function streamAudioFile(filePath, req, res) {
  if (!filePath) {
    return res.status(404).send('Audio file not found');
  }

  let stat;
  try {
    stat = await fs.promises.stat(filePath);
  } catch (err) {
    return res.status(404).send('Audio file not found');
  }
  const fileSize = stat.size;
  const range = req.headers.range;

  const ext = path.extname(filePath).toLowerCase();
  const contentTypeMap = {
    '.mp3': 'audio/mpeg',
    '.ogg': 'audio/ogg',
    '.wav': 'audio/wav',
    '.flac': 'audio/flac',
    '.m4a': 'audio/mp4',
    '.aac': 'audio/aac',
    '.wma': 'audio/x-ms-wma',
    '.opus': 'audio/opus'
  };
  const contentType = contentTypeMap[ext] || 'audio/mpeg';

  const attachStream = (stream) => {
    stream.on('error', (err) => {
      console.warn(`Audio stream error (${path.basename(filePath)}):`, err.message);
      if (!res.headersSent) {
        res.status(500).send('Stream error');
      } else {
        res.end();
      }
    });
    res.on('close', () => {
      if (!stream.destroyed) stream.destroy();
    });
    stream.pipe(res);
  };

  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (!match || fileSize === 0) {
      res.setHeader('Content-Range', `bytes */${fileSize}`);
      return res.status(416).send('Range Not Satisfiable');
    }

    let start;
    let end;
    if (match[1] === '' && match[2] !== '') {
      // Suffix range: bytes=-N
      const suffix = parseInt(match[2], 10);
      if (!Number.isFinite(suffix) || suffix <= 0) {
        res.setHeader('Content-Range', `bytes */${fileSize}`);
        return res.status(416).send('Range Not Satisfiable');
      }
      start = Math.max(0, fileSize - suffix);
      end = fileSize - 1;
    } else {
      start = parseInt(match[1], 10);
      end = match[2] !== '' ? parseInt(match[2], 10) : fileSize - 1;
    }

    if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start >= fileSize || end < start) {
      res.setHeader('Content-Range', `bytes */${fileSize}`);
      return res.status(416).send('Range Not Satisfiable');
    }
    end = Math.min(end, fileSize - 1);

    const chunksize = (end - start) + 1;
    const file = fs.createReadStream(filePath, { start, end });
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${fileSize}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunksize,
      'Content-Type': contentType
    });
    attachStream(file);
  } else {
    res.writeHead(200, {
      'Content-Length': fileSize,
      'Content-Type': contentType,
      'Accept-Ranges': 'bytes'
    });
    attachStream(fs.createReadStream(filePath));
  }
}

// Set anti-indexing & private cache headers on audio responses
function setStreamPrivacyHeaders(res) {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Cache-Control', 'private, max-age=60');
  res.setHeader('Content-Disposition', 'inline');
}

// Stream specific track by ID (requires valid short-lived HMAC token from status/queue payload)
app.get(['/api/stream/:id', '/api/track/:id/audio'], async (req, res) => {
  const rawId = req.params.id;
  if (!/^\d+$/.test(rawId)) {
    return res.status(400).send('Invalid track ID');
  }
  const id = parseInt(rawId, 10);
  const token = typeof req.query?.token === 'string' ? req.query.token : '';
  if (!verifyStreamToken(id, token)) {
    return res.status(403).send('Valid stream token required');
  }
  const track = playlist.find(t => t.id === id);
  if (!track) {
    return res.status(404).send('Track ID not found');
  }
  setStreamPrivacyHeaders(res);
  await streamAudioFile(track.path, req, res);
});

// Stream current live radio track
app.get('/api/stream', async (req, res) => {
  if (playlist.length === 0) {
    return res.status(404).send('No tracks in playlist');
  }
  const current = playlist[currentIndex];
  setStreamPrivacyHeaders(res);
  await streamAudioFile(current.path, req, res);
});

// ========================================================
// 🔴 ISOLATED LIVE BROADCAST RELAY (Voicemeeter / PC Sender)
// ========================================================
app.post('/api/live/ingest', requireDjAuth, (req, res) => {
  // Disable idle/request timeouts so multi-hour live sets never abort at 5 minutes
  req.setTimeout(0);
  res.setTimeout(0);
  if (req.socket) {
    req.socket.setTimeout(0);
    req.socket.setKeepAlive(true, 10000);
  }
  // Replace any prior ingest stream cleanly without dropping connected listeners
  if (liveState.ingestReq) {
    const oldReq = liveState.ingestReq;
    liveState.ingestReq = null;
    try { oldReq.destroy(); } catch (_) {}
  }

  liveState.active = true;
  liveState.ingestReq = req;
  liveState.title = sanitizeLiveText(req.headers['x-live-title'] || req.query?.title, 'Live DJ Set');
  liveState.artist = sanitizeLiveText(req.headers['x-live-artist'] || req.query?.artist, 'JMF Live');
  liveState.startedAt = Date.now();
  liveState.lastChunkAt = Date.now();
  liveState.ringChunks = [];
  liveState.ringBytes = 0;
  liveState.bytesIn = 0;

  console.log(`\n🔴 [LIVE] Broadcast started: ${liveState.artist} - ${liveState.title}`);

  req.on('data', (chunk) => {
    if (liveState.ingestReq !== req) return;
    liveState.lastChunkAt = Date.now();
    liveState.bytesIn += chunk.length;

    // Small rolling ring buffer so newly joining listeners start immediately
    liveState.ringChunks.push(chunk);
    liveState.ringBytes += chunk.length;
    while (liveState.ringBytes > LIVE_RING_MAX_BYTES && liveState.ringChunks.length > 1) {
      const removed = liveState.ringChunks.shift();
      liveState.ringBytes -= removed.length;
    }

    for (const clientRes of liveState.clients) {
      if (clientRes.destroyed || clientRes.writableEnded) {
        liveState.clients.delete(clientRes);
        continue;
      }
      // Drop severely lagging listeners to protect Termux RAM
      if (clientRes.writableLength > 512 * 1024) {
        liveState.clients.delete(clientRes);
        try { clientRes.end(); } catch (_) {}
        continue;
      }
      try {
        clientRes.write(chunk);
      } catch (_) {
        liveState.clients.delete(clientRes);
      }
    }
  });

  const handleIngestDone = () => {
    if (liveState.ingestReq !== req) return;
    console.log(`⏹️ [LIVE] Broadcast ended (${Math.round(liveState.bytesIn / 1024)} KB received).`);
    endLiveBroadcast(true);
    if (!res.headersSent) {
      res.status(200).json({ ok: true, ended: true });
    }
  };

  req.on('end', handleIngestDone);
  req.on('close', handleIngestDone);
  req.on('error', (err) => {
    console.warn('[LIVE] Ingest error:', err.message);
    handleIngestDone();
  });
});

app.post('/api/live/meta', requireDjAuth, (req, res) => {
  if (req.body?.title !== undefined) {
    liveState.title = sanitizeLiveText(String(req.body.title), liveState.title);
  }
  if (req.body?.artist !== undefined) {
    liveState.artist = sanitizeLiveText(String(req.body.artist), liveState.artist);
  }
  res.json({ ok: true, live: getLivePayload() });
});

app.post('/api/live/stop', requireDjAuth, (req, res) => {
  if (liveState.active) {
    console.log('⏹️ [LIVE] Broadcast stopped via /api/live/stop.');
  }
  endLiveBroadcast(true);
  res.json({ ok: true, live: getLivePayload() });
});

app.get('/api/live', (req, res) => {
  const payload = getLivePayload();
  if (!payload.active) {
    return res.status(404).send('Live broadcast is offline');
  }
  if (liveState.clients.size >= MAX_LIVE_CLIENTS) {
    return res.status(503).send('Live stream is full');
  }

  res.writeHead(200, {
    'Content-Type': 'audio/mpeg',
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    'Connection': 'keep-alive',
    'X-Accel-Buffering': 'no',
    'X-Robots-Tag': 'noindex, nofollow',
    'Content-Disposition': 'inline'
  });

  // Immediately prime the browser buffer with recent chunks
  for (const chunk of liveState.ringChunks) {
    try { res.write(chunk); } catch (_) { return; }
  }

  liveState.clients.add(res);
  const cleanup = () => liveState.clients.delete(res);
  req.on('close', cleanup);
  res.on('close', cleanup);
  res.on('error', cleanup);
});

app.get('/api/cover/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const track = playlist.find(t => t.id === id);
  if (!track) {
    return res.status(404).send('Not found');
  }

  // Serve from cache if available
  if (coverCache.has(id)) {
    const cached = coverCache.get(id);
    if (!cached) return res.status(404).send('No cover art found');
    res.set('Content-Type', cached.format);
    res.set('Cache-Control', 'public, max-age=86400'); // 24h browser cache
    return res.send(cached.data);
  }

  try {
    await fs.promises.access(track.path, fs.constants.R_OK);
  } catch (err) {
    return res.status(404).send('Not found');
  }

  try {
    const parsePromise = musicMetadata.parseFile(track.path);
    const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 1000));
    const mm = await Promise.race([parsePromise, timeoutPromise]);
    
    if (mm.common.picture && mm.common.picture.length > 0) {
      const picture = mm.common.picture[0];
      // Store in cache with LRU eviction
      if (coverCache.size >= COVER_CACHE_MAX) {
        coverCache.delete(coverCache.keys().next().value);
      }
      coverCache.set(id, { data: picture.data, format: picture.format });
      res.set('Content-Type', picture.format);
      res.set('Cache-Control', 'public, max-age=86400');
      return res.send(picture.data);
    }
  } catch (err) {
    if (err.message !== 'timeout') {
      console.warn(`Cover parse warning for track #${id}:`, err.message);
    }
  }

  // Cache negative result to avoid repeated parsing of tracks without cover art
  if (coverCache.size >= COVER_CACHE_MAX) {
    coverCache.delete(coverCache.keys().next().value);
  }
  coverCache.set(id, null);
  res.status(404).send('No cover art found');
});



app.post('/api/prev', requireDjAuth, async (req, res) => {
  if (playlist.length === 0) return res.json({ success: false });
  const prevIdx = (currentIndex - 1 + playlist.length) % playlist.length;
  await playTrack(prevIdx);
  res.json({ success: true, ...buildStatusPayload() });
});

app.post('/api/rescan', requireDjAuth, async (req, res) => {
  if (isRescanning) {
    return res.status(409).json({ success: false, error: 'Rescan already in progress' });
  }
  await initRadio();
  res.json({ success: true, totalTracks: playlist.length });
});

// Explicit 404s for unmatched API and static asset routes (avoid returning SPA HTML)
app.all('/api/*', (req, res) => {
  res.status(404).json({ error: 'API endpoint not found' });
});

app.use('/public', (req, res) => {
  res.status(404).send('Not found');
});

// Fallback SPA routing
app.get('*', (req, res) => {
  const distIndex = path.join(__dirname, 'dist', 'index.html');
  if (fs.existsSync(distIndex)) {
    res.sendFile(distIndex);
  } else {
    res.sendFile(path.join(__dirname, 'index.html'));
  }
});

process.on('uncaughtException', (err) => {
  console.error('⚠️ [Server Uncaught Exception]:', err.message);
});

process.on('unhandledRejection', (reason) => {
  console.error('⚠️ [Server Unhandled Rejection]:', reason);
});

const server = app.listen(PORT, async () => {
  console.log(`\n======================================================`);
  console.log(`🚀 [JMF Radio Server] running on http://localhost:${PORT}`);
  console.log(`🎧 Web 3D Interface: http://localhost:${PORT}`);
  console.log(`📡 Stream URL:       http://localhost:${PORT}/api/stream`);
  console.log(`======================================================\n`);
  await initRadio();
});
// Allow continuous long-running live broadcast ingest streams (Node default is 300s)
server.requestTimeout = 0;

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.warn(`⚠️ Port ${PORT} is already in use by another process. If your launcher or another instance is running, that instance is active.`);
  } else {
    console.error('Server error:', err);
  }
});

