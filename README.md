<div align="center">

# JMF Radio

Self-hosted 24/7 radio server and browser-based 3D DJ booth powered by Node.js, Web Audio API, and Three.js.

[![Release](https://img.shields.io/badge/release-v1.2.0-00f0ff.svg)](https://github.com/ALEVOLDON/jmf-radio/releases/tag/v1.2.0)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18-339933.svg)](https://nodejs.org/)
[![Vite](https://img.shields.io/badge/vite-6.x-646CFF.svg)](https://vitejs.dev/)
[![Three.js](https://img.shields.io/badge/three.js-0.170-black.svg)](https://threejs.org/)

<br/>

![JMF Radio](public/cover.jpg)

</div>

---

## What it does

JMF Radio scans a local music directory, serves audio over HTTP range requests (`206 Partial Content`), and provides two frontend modes in the same app:

- **DJ Mode**: dual decks (A/B), crossfader, 3-band EQ, per-deck FX chain (`filter`, `echo`, `flanger`, `reverb`), cue/hot-cue pads, loops, pitch control, jog-wheel scratching, and live waveform/level meters.
- **Radio Mode**: compact player with genre filter, upcoming queue, EQ presets (`flat`, `bass`, `club`, `vocal`, `electronic`), and volume controls.

The background is a real-time Three.js scene (DJ booth, animated crowd, bar area, lighting rig, and audio-reactive screens) with 9 camera presets, 4 color palettes, lighting controls, and a `High Graphics (Bloom & Reflections)` quality toggle (persisted in `localStorage`, defaults to `low` on screens `<= 820px`).

## Quick start

Requirements: Node.js 18+ and npm 9+.

```bash
git clone https://github.com/ALEVOLDON/jmf-radio.git
cd jmf-radio
npm install
cp .env.example .env
```

Edit `.env`:

```env
PORT=3000
MUSIC_DIR=/path/to/music
# Optional: require x-dj-key for remote skip/prev/genre/rescan requests
# DJ_PASSWORD=your-password
# Optional: override ephemeral HMAC secret / TTL (seconds) for /api/stream/:id tokens
# STREAM_TOKEN_SECRET=random-long-secret
# STREAM_TOKEN_TTL_SEC=1800
```

Build and run:

```bash
npm run build
npm start
```

Open `http://localhost:3000`.

For development with Vite hot reload (proxies `/api` and `/public` to port `3000`):

```bash
npm run server
npm run dev
```

## Scripts

| Command / File | Purpose |
| :--- | :--- |
| `npm start` / `npm run server` | Run `server.js` (API + static `dist/`). |
| `npm run dev` | Run Vite dev server on port `5173`. |
| `npm run build` | Build frontend into `dist/`. |
| `start-radio.bat` | Launch local server and open browser on Windows. |
| `node broadcast.js` | Run server alongside an ngrok tunnel (`PORT`, `NGROK_DOMAIN`). |

## API

| Endpoint | Method | Auth | Description |
| :--- | :--- | :--- | :--- |
| `/api/status`, `/api/track` | `GET` | Public | Current track, elapsed time, queue, recent history, `streamToken`s, and live `stats` (`online`, `listening`, `totalVisits`). Accepts optional `?cid=&playing=&visit=`. |
| `/api/stats` | `GET` | Public | Live online/listening counts and persistent total visits (`stats.json`). |
| `/api/genres` | `GET` | Public | Genre buckets with track counts and active filter. |
| `/api/stream` | `GET` | Public | Current track audio stream (supports HTTP `Range`). |
| `/api/stream/:id`, `/api/track/:id/audio` | `GET` | Signed token | Specific track audio stream (requires short-lived HMAC `?token=`, supports HTTP `Range`). |
| `/api/cover/:id` | `GET` | Public | Embedded cover art (LRU-cached in memory, max 200). |
| `/api/next`, `/api/skip` | `POST` | `DJ_PASSWORD` | Advance to the next track; returns updated status payload. |
| `/api/prev` | `POST` | `DJ_PASSWORD` | Go to the previous track; returns updated status payload. |
| `/api/genre/select` | `POST` | `DJ_PASSWORD` | Switch active genre filter and advance track. |
| `/api/rescan` | `POST` | `DJ_PASSWORD` | Rescan `MUSIC_DIR`, clear cover cache and history. |

Unmatched `/api/*` routes return `404` JSON, and unmatched `/public/*` routes return `404`. Track payloads never include server filesystem paths.

## Controls

| Action | Control |
| :--- | :--- |
| Play / pause | `Space` or deck play button |
| Close modal / drawer | `Escape` |
| Cue | `CUE` (sets cue when paused, pauses and rewinds when playing) |
| Hot cues (1-4) | Click to jump, `Shift + Click` to set |
| Scratch / nudge | Drag jog wheel / scroll wheel |
| Crossfade | Drag crossfader or click `CH 1` / `CH 2` |
| Camera presets | `DJ Focus`, `DJ POV`, `Dance Floor`, `Bar Lounge`, `VIP Lounge`, `Decks`, `Top 360°`, `Full Club`, `Cinema Cam` |
| Free camera | Left-drag to orbit, scroll/pinch to zoom |

## Architecture

- **`server.js`**: Express backend, `.env` loader, recursive directory scanner, `music-metadata` parser with accurate duration parsing (`1500ms` timeout) and JSON genre cache (`genre_library_cache.json`), async `fs.promises` hot paths, LRU cover cache (cleared on rescan), range-validated streaming (`206` / `416`) with short-lived HMAC tokens (`?token=`), in-memory presence tracking (`40s` TTL) with atomic persistent `stats.json` visitor counter, and optional `DJ_PASSWORD` auth.
- **`src/audio/AudioEngine.js`**: Dual-deck HTML5 audio (`preload="auto"`) + Web Audio DSP graph (EQ, filter sweep, delay/feedback FX, analyser, live beat detection, buffer-preserving standby deck, gapless auto-crossfade in both DJ `8s` and Radio `3s` modes, queue-based auto-advance without `403`, auto-retry with token refresh, connection heartbeat + presence reporting, and optional external `VITE_API_BASE_URL` / `window.__JMF_API_BASE_URL__`).
- **`src/scene/`**: Three.js scene (`DJScene.js`, `PBRTextures.js`, `Room.js`, `DJCharacter.js`, `DanceFloor.js`, `BarArea.js`, `SoundSystem.js`, `Lighting.js`) featuring `RoomEnvironment`, half-res `UnrealBloomPass`, procedural PBR textures across the DJ booth, DJM-A9-style mixer with live `InstancedMesh` VU meters, bar lounge, VIP lounge, grounded trusses/screens, speaker rigs, and performance optimizations (no `transmission` render passes, throttled screen canvases).
- **`src/ui/`**: `UIController.js`, `JogWheelController.js`, `WaveformController.js`, `MobileMenuController.js` (including live listeners / visits pill, mobile drawer, and About modal stats).
- **`public/`**: `manifest.json`, `sw.js` (v3, bounded cache, excludes `/api/*`, `/config.js`, and `.glb`), `config.js` (runtime API base override stub), `_headers` (Cloudflare Pages cache/security headers), icons (`icon-192.png`, `icon-512.png`, `jmf-radio.ico`), and cover art.
- **`dist/`**: Generated by `npm run build` (gitignored).

## Deployment

### PM2 (Linux / Termux)

```bash
npm install --omit=dev
pm2 start server.js --name jmf-radio
pm2 save
```

If placed behind Nginx or another reverse proxy, forward standard headers (`Host`, `X-Real-IP`, `X-Forwarded-For`, `Upgrade`, `Connection`).

### Separated Frontend (Cloudflare Pages / Cloud Run)

You can host the static frontend separately while streaming audio from your home server or Termux box:

- **Cloudflare Pages**: build command `npm run build`, output `dist`, set `VITE_API_BASE_URL` to your HTTPS tunnel URL. Security and cache headers are configured in `public/_headers`.
- **Docker / Cloud Run**: included `Dockerfile`, `docker-entrypoint.sh`, and `nginx.conf.template` serve `dist/` and inject `window.__JMF_API_BASE_URL__` into `/config.js` at startup via `API_BASE_URL`.

### Tunnel

- Cloudflare Tunnel: `cloudflared tunnel --protocol http2 --url http://localhost:3000`
  *(Note: quick tunnels on `trycloudflare.com` rotate URLs on restart and can be blocked by some ISP/local port-53 DNS resolvers. Use a Named Tunnel on your own domain for a permanent URL.)*
- ngrok: `NGROK_DOMAIN=your-domain.ngrok-free.dev node broadcast.js`

## Security notes

- If `DJ_PASSWORD` is set in `.env`, non-localhost clients (or requests with forwarding headers) must pass `x-dj-key`. Keys are compared using `crypto.timingSafeEqual`.
- Responses include `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `X-Frame-Options: SAMEORIGIN`, with `x-powered-by` disabled and `trust proxy` set to `1`.
- JSON bodies are limited to `100kb`.
- Dynamic track, queue, and genre strings are HTML-escaped before insertion into the DOM.
- Streaming endpoints look up tracks strictly by numeric playlist ID (`/^\d+$/`, no user-supplied file paths).
- `/api/stream/:id` and `/api/track/:id/audio` require a short-lived HMAC-SHA256 `?token=` issued by `/api/track` / `/api/status` (prevents open track enumeration and link scraping). Audio responses send `X-Robots-Tag: noindex, nofollow`, `Cache-Control: private, max-age=60`, and `Content-Disposition: inline`.

## Stack

- Node.js, Express 4, `music-metadata`
- Vite 6, vanilla ES modules, modular CSS (`src/styles/`)
- Three.js (`^0.170.0`), Web Audio API
- Blender assets in `blender/`

## License

[MIT](LICENSE)
