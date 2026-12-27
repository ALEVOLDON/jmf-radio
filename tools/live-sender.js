import fs from 'fs';
import path from 'path';
import http from 'http';
import https from 'https';
import readline from 'readline';
import { spawn, spawnSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

// Minimal .env loader (no external deps)
function loadEnv() {
  const envPath = path.join(ROOT_DIR, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^["'](.*)["']$/, '$1');
    if (process.env[key] === undefined) process.env[key] = val;
  }
}

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--url' && argv[i + 1]) out.url = argv[++i];
    else if (a === '--device' && argv[i + 1]) out.device = argv[++i];
    else if (a === '--title' && argv[i + 1]) out.title = argv[++i];
    else if (a === '--artist' && argv[i + 1]) out.artist = argv[++i];
    else if (a === '--key' && argv[i + 1]) out.key = argv[++i];
    else if (a === '--bitrate' && argv[i + 1]) out.bitrate = argv[++i];
    else if (a === '--yes' || a === '-y') out.yes = true;
  }
  return out;
}

function listDshowAudioDevices() {
  const res = spawnSync('ffmpeg', ['-hide_banner', '-list_devices', 'true', '-f', 'dshow', '-i', 'dummy'], {
    encoding: 'utf8',
    timeout: 8000
  });
  const combined = `${res.stdout || ''}\n${res.stderr || ''}`;
  const devices = [];
  for (const line of combined.split(/\r?\n/)) {
    const m = /"([^"]+)"\s*\(audio\)/.exec(line);
    if (m && !devices.includes(m[1])) {
      devices.push(m[1]);
    }
  }
  // Prefer Voicemeeter Out B2 first, then CABLE Output, then other Voicemeeter Out B*
  return devices.sort((a, b) => {
    const score = (name) => {
      if (/Voicemeeter Out B2/i.test(name)) return 0;
      if (/CABLE Output/i.test(name)) return 1;
      if (/Voicemeeter Out B1/i.test(name)) return 2;
      if (/Voicemeeter Out B3/i.test(name)) return 3;
      if (/Voicemeeter Out/i.test(name)) return 4;
      if (/HD-II/i.test(name)) return 5;
      return 10;
    };
    return score(a) - score(b);
  });
}

function ask(rl, promptText) {
  return new Promise((resolve) => rl.question(promptText, (ans) => resolve(ans.trim())));
}

function sendStopRequest(serverUrl, djKey) {
  return new Promise((resolve) => {
    try {
      const target = new URL('/api/live/stop', serverUrl);
      const mod = target.protocol === 'https:' ? https : http;
      const headers = {};
      if (djKey) headers['x-dj-key'] = djKey;
      const req = mod.request(target, { method: 'POST', headers, timeout: 4000 }, (res) => {
        res.resume();
        res.on('end', resolve);
      });
      req.on('error', () => resolve());
      req.on('timeout', () => { req.destroy(); resolve(); });
      req.end();
    } catch (_) {
      resolve();
    }
  });
}

function formatDuration(sec) {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
    : `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

async function main() {
  loadEnv();
  const args = parseArgs(process.argv.slice(2));

  const serverUrl = (args.url || process.env.LIVE_SERVER_URL || 'http://192.168.0.103:3000').replace(/\/+$/, '');
  const bitrate = args.bitrate || process.env.LIVE_BITRATE || '160k';
  let djKey = args.key || process.env.DJ_PASSWORD || '';

  const devices = listDshowAudioDevices();
  if (devices.length === 0) {
    console.error('No DirectShow audio input devices found (is ffmpeg installed and in PATH?).');
    process.exit(1);
  }

  let device = args.device || process.env.LIVE_DEVICE || '';
  let title = args.title || process.env.LIVE_TITLE || 'Live PC / Spotify Set';
  let artist = args.artist || process.env.LIVE_ARTIST || 'JMF Live';

  if (!args.yes) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    console.log('\n======================================================');
    console.log('  JMF RADIO — LIVE PC BROADCAST SENDER');
    console.log(`  Target server: ${serverUrl}`);
    console.log('======================================================\n');
    console.log('Available audio inputs:');
    devices.forEach((d, idx) => {
      const hint = /Voicemeeter Out B2/i.test(d) ? '  [recommended for Spotify]' : '';
      console.log(`  [${idx + 1}] ${d}${hint}`);
    });
    const pickRaw = await ask(rl, `\nSelect input [1-${devices.length}] (Enter = 1): `);
    const pickIdx = pickRaw ? parseInt(pickRaw, 10) - 1 : 0;
    device = (Number.isFinite(pickIdx) && devices[pickIdx]) ? devices[pickIdx] : devices[0];

    const titleRaw = await ask(rl, `Broadcast title (Enter = "${title}"): `);
    if (titleRaw) title = titleRaw;

    const artistRaw = await ask(rl, `Artist / DJ name (Enter = "${artist}"): `);
    if (artistRaw) artist = artistRaw;

    if (!djKey) {
      const keyRaw = await ask(rl, 'DJ key / password (Enter if none): ');
      if (keyRaw) djKey = keyRaw;
    }
    rl.close();
  } else if (!device) {
    device = devices[0];
  }

  const target = new URL('/api/live/ingest', serverUrl);
  const mod = target.protocol === 'https:' ? https : http;

  console.log(`\nStarting LIVE stream...`);
  console.log(`  Input : ${device}`);
  console.log(`  Show  : ${artist} — ${title}`);
  console.log(`  Bitrate: ${bitrate} MP3 -> ${target.href}`);
  console.log('  Tip   : Route Spotify to Voicemeeter AUX and enable B2 only on AUX.');
  console.log('  Press Ctrl+C to stop and return radio to AutoDJ.\n');

  const ffmpegArgs = [
    '-hide_banner',
    '-loglevel', 'warning',
    '-f', 'dshow',
    '-audio_buffer_size', '80',
    '-i', `audio=${device}`,
    '-ac', '2',
    '-ar', '44100',
    '-c:a', 'libmp3lame',
    '-b:a', bitrate,
    '-flush_packets', '1',
    '-f', 'mp3',
    'pipe:1'
  ];

  const headers = {
    'Content-Type': 'audio/mpeg',
    'Transfer-Encoding': 'chunked',
    'x-live-title': encodeURIComponent(title),
    'x-live-artist': encodeURIComponent(artist)
  };
  if (djKey) headers['x-dj-key'] = djKey;

  let shuttingDown = false;
  let bytesSent = 0;
  const startedAt = Date.now();

  const req = mod.request(target, { method: 'POST', headers }, (res) => {
    let body = '';
    res.setEncoding('utf8');
    res.on('data', (c) => { body += c; });
    res.on('end', () => {
      if (!shuttingDown && res.statusCode && res.statusCode >= 400) {
        console.error(`\nServer rejected live stream (HTTP ${res.statusCode}): ${body}`);
        cleanup(1);
      }
    });
  });
  req.setTimeout(0);
  req.on('socket', (sock) => {
    sock.setTimeout(0);
    sock.setKeepAlive(true, 10000);
  });

  req.on('error', (err) => {
    if (!shuttingDown) {
      console.error('\nConnection error:', err.message);
      cleanup(1);
    }
  });

  const ff = spawn('ffmpeg', ffmpegArgs, { stdio: ['ignore', 'pipe', 'inherit'] });

  ff.stdout.on('data', (chunk) => {
    if (shuttingDown || req.destroyed) return;
    bytesSent += chunk.length;
    req.write(chunk);
  });

  ff.on('close', (code) => {
    if (!shuttingDown) {
      console.log(`\nffmpeg exited (code=${code}). Stopping broadcast.`);
      cleanup(code || 0);
    }
  });

  const statusInterval = setInterval(() => {
    const elapsed = (Date.now() - startedAt) / 1000;
    const mb = (bytesSent / (1024 * 1024)).toFixed(2);
    process.stdout.write(`\r  [ON AIR] ${formatDuration(elapsed)}  |  ${mb} MB sent  |  Ctrl+C to stop   `);
  }, 1000);

  async function cleanup(exitCode = 0) {
    if (shuttingDown) return;
    shuttingDown = true;
    clearInterval(statusInterval);
    console.log('\nStopping LIVE broadcast...');
    try { ff.kill('SIGTERM'); } catch (_) {}
    try { req.end(); } catch (_) {}
    await sendStopRequest(serverUrl, djKey);
    console.log('Done. Radio returned to AutoDJ.');
    process.exit(exitCode);
  }

  process.on('SIGINT', () => cleanup(0));
  process.on('SIGTERM', () => cleanup(0));
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
