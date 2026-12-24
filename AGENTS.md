# JMF Radio — Agent Rules & Project Context

## Overview
- **Stack**: Node.js + Express 4 (`server.js`), Vite 6, vanilla ES modules, Three.js (`^0.170.0`), Web Audio API.
- **Entrypoints & Layout**:
  - Backend: `server.js` (zero-dependency `.env` loader, API + static `dist/` + `/public`, default port `3000`).
  - Tunnel launcher: `broadcast.js` (spawns `server.js` + `ngrok`, env `NGROK_DOMAIN`/`PORT`).
  - Frontend: `index.html`, `src/main.js`, `src/audio/AudioEngine.js`, `src/scene/` (`DJScene`, `Room`, `DJCharacter`, `DanceFloor`, `BarArea`, `SoundSystem`, `Lighting`, `PBRTextures`), `src/ui/` (`UIController`, `JogWheelController`, `WaveformController`, `MobileMenuController`), `src/styles/_*.css`.
  - PWA: `public/sw.js` (`jmf-radio-shell-v2`, max 60 entries; excludes `/api/*` and `*.glb`).
  - Dev config: `vite.config.js` (port `5173`, proxies `/api` and `/public` to `http://localhost:3000`).
  - Build output: `dist/` (gitignored; produced by `npm run build`).
- **Project memory**: see [.agents/memory.md](./.agents/memory.md) for current deployment facts, active box IP, and gotchas.

## Deployment Rules (Termux Box)
- Production runs on a local Termux device (`~/jmf-radio`) managed by PM2 (`jmf-radio`).
- Known SSH port: `8022` with `~/.ssh/id_rsa` (`BatchMode=yes`). Active IP is recorded in `.agents/memory.md` (currently `192.168.0.103`; fallback candidates in `~/.ssh/known_hosts`: `192.168.0.100`, `192.168.0.101`).
- **Never overwrite** `.env`, `genre_library_cache.json`, `public/`, or `node_modules/` when deploying frontend-only changes.
- Use the `deploy-termux` skill (`.agents/skills/deploy-termux/SKILL.md`) for atomic `dist/` replacement, `pm2 restart jmf-radio`, and verification via `curl -sS http://localhost:3000/`.
- If `server.js` or `public/` changed, explicitly deploy those files too — `deploy.ps1` only replaces `dist/`.
- When frontend code is updated, remember to ask or verify whether it should also be deployed to the Termux box.

## Security & Backend Rules (`server.js`)
- Keep `requireDjAuth` on mutating endpoints (`/api/next`, `/api/skip`, `/api/prev`, `/api/genre/select`, `/api/rescan`). Use `crypto.timingSafeEqual` (`safeKeyEquals`) when comparing `DJ_PASSWORD`.
- Never expose filesystem paths in API payloads (`serializeTrack` strips `path`); stream strictly by numeric track `id`.
- Preserve HTTP Range (`206` / `416`, suffix ranges), security headers (`nosniff`, `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN`), `trust proxy = 1`, `x-powered-by` disabled, `100kb` JSON limit, and explicit `404`s for `/api/*` and `/public/*`.

## Verification Rules
- After editing frontend files (`src/`, `index.html`, `public/`), always run `npm run build`.
- After deploying to the box, verify the served bundle hash (`index-*.js`) from `http://localhost:3000/` on the box and confirm PM2 status is `online`.
- Never claim the box is updated unless deployment and remote verification actually succeeded.

## Git & Safety Rules
- Follow existing Conventional Commit style (`fix(dj): ...`, `feat(scene): ...`, `docs(readme): ...`, `chore(...): ...`).
- Never commit `.env*` (except `.env.example`), `dist/`, `genre_library_cache.json`, `*.exe`/`cloudflared.exe`, `.qodo/`, Blender backups (`*.blend1`/`*.blend@`/`*.blend2`), logs, secrets, or SSH keys.
- Avoid unrelated refactoring or formatting churn.

## 3D Scene & Audio Notes
- `DJScene.js`: 9 `CAMERA_PRESETS` (`pov`, `booth`, `dance`, `bar`, `lounge`, `decks`, `top`, `room`, `cinematic`), `RoomEnvironment` + half-res `UnrealBloomPass` with direct-render fallback, `pixelRatio` capped at `1.5`.
- `DJCharacter.js`: when modifying head/cap/headphone proportions, check vertical coordinates numerically before editing (`jaw` bottom `0.06`, `cranium` top `0.36`, `visor` frame top `0.3325`, `capDome` base `0.345` & `scale.y = 0.65`, `hpBand` base `0.295` & `scale.y = 1.02`).
- `AudioEngine.js`: dual HTML5 decks (`crossOrigin = "anonymous"`) routed through EQ/filter/crossfader/analyser; FX nodes default to bypassed (`enabled: false`).
