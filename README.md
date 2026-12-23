<div align="center">

# JMF Radio

Self-hosted 24/7 radio server and browser-based 3D DJ booth powered by Node.js, Web Audio API, and Three.js.

[![Release](https://img.shields.io/badge/release-v1.1.0-00f0ff.svg)](https://github.com/ALEVOLDON/jmf-radio/releases/tag/v1.1.0)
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

## Live preview

![JMF Radio 3D club full view](public/club-preview.png)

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
MUSIC_DIR=D:\Soundcloud
# Optional: require x-dj-key for remote skip/prev/genre/rescan requests
DJ_PASSWORD=change-me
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
| `/api/status`, `/api/track` | `GET` | Public | Current track, elapsed time, queue, and recent history. |
| `/api/genres` | `GET` | Public | Genre buckets with track counts and active filter. |
| `/api/stream` | `GET` | Public | Current track audio stream (supports HTTP `Range`). |
| `/api/stream/:id` | `GET` | Public | Specific track audio stream (supports HTTP `Range`). |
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

- **`server.js`**: Express backend, `.env` loader, recursive directory scanner, `music-metadata` parser with timeout and JSON genre cache (`genre_library_cache.json`), async `fs.promises` hot paths, LRU cover cache (cleared on rescan), range-validated streaming (`206` / `416`), and optional `DJ_PASSWORD` auth.
- **`src/audio/AudioEngine.js`**: Dual-deck HTML5 audio + Web Audio DSP graph (EQ, filter sweep, delay/feedback FX, analyser, live beat detection, `loadedmetadata` seek sync, auto-DJ crossfade, connection heartbeat).
- **`src/scene/`**: Three.js scene (`DJScene.js`, `PBRTextures.js`, `Room.js`, `DJCharacter.js`, `DanceFloor.js`, `BarArea.js`, `SoundSystem.js`, `Lighting.js`) featuring `RoomEnvironment`, half-res `UnrealBloomPass`, procedural epoxy/concrete PBR maps, planar floor `Reflector`, `RectAreaLight` screen washes, and volumetric laser shaders.
- **`src/ui/`**: `UIController.js`, `JogWheelController.js`, `WaveformController.js`, `MobileMenuController.js`.
- **`public/`**: `manifest.json`, `sw.js` (v2, bounded cache, excludes `/api/*` and `.glb`), icons (`icon-192.png`, `icon-512.png`, `jmf-radio.ico`), and cover art.
- **`dist/`**: Generated by `npm run build` (gitignored).

## Deployment

### PM2 (Linux / Termux)

```bash
npm install --omit=dev
pm2 start server.js --name jmf-radio
pm2 save
```

If placed behind Nginx or another reverse proxy, forward standard headers (`Host`, `X-Real-IP`, `X-Forwarded-For`, `Upgrade`, `Connection`).

### Tunnel

- Cloudflare Tunnel: `cloudflared tunnel --protocol http2 --url http://localhost:3000`
- ngrok: `NGROK_DOMAIN=your-domain.ngrok-free.dev node broadcast.js`

## Security notes

- If `DJ_PASSWORD` is set in `.env`, non-localhost clients (or requests with forwarding headers) must pass `x-dj-key`. Keys are compared using `crypto.timingSafeEqual`.
- Responses include `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `X-Frame-Options: SAMEORIGIN`, with `x-powered-by` disabled and `trust proxy` set to `1`.
- JSON bodies are limited to `100kb`.
- Dynamic track, queue, and genre strings are HTML-escaped before insertion into the DOM.
- Streaming endpoints look up tracks strictly by numeric playlist ID (no user-supplied file paths).

## Stack

- Node.js, Express 4, `music-metadata`
- Vite 6, vanilla ES modules, modular CSS (`src/styles/`)
- Three.js (`^0.170.0`), Web Audio API
- Blender assets in `blender/`

## License

[MIT](LICENSE)
