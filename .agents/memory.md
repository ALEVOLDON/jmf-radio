# JMF Radio — Persistent Project Memory

Last updated: 2026-12-27

## Production Device (Termux Box)
- **Active SSH**: `192.168.0.103:8022` (user `u0_a140`, key `~/.ssh/id_rsa`, `BatchMode=yes`).
- **Fallback IPs seen in `~/.ssh/known_hosts`**: `192.168.0.100:8022`, `192.168.0.101:8022`.
- **App directory**: `/data/data/com.termux/files/home/jmf-radio` (`~/jmf-radio`, no `.git` repo inside).
- **Files on device**: `.env`, `server.js`, `public/`, `dist/`, `node_modules/`, `package.json`, `package-lock.json`, `genre_library_cache.json`.
- **Backup on device**: `~/jmf-radio-backup-20261223.tar.gz`.
- **PM2 services**:
  - `jmf-radio` (id `3`) — main app serving port `3000`.
  - `jmf-tunnel` (id `4`) — `online` (`cloudflared` quick tunnel → `http://127.0.0.1:3000`; URL changes on restart, current: `https://binding-python-dawn-lab.trycloudflare.com`).
  - Other unrelated services on the box: `Bot-Manager-Dashboard`, `ups-monitor`, `h96-monitor`, `pm2-logrotate`.
- **Cloudflare Pages (public frontend)**: `https://jmf-radio.pages.dev` (free plan, auto-deploy from `ALEVOLDON/jmf-radio` `main`, build `npm run build` → `dist`, env `VITE_API_BASE_URL=https://binding-python-dawn-lab.trycloudflare.com`, commit `d8e9f0b`, entry `index-C7nOKz1M.js`). Note: Google Cloud Starter Tier was unavailable for `alevoldon@gmail.com` and disallowed root `Dockerfile`, so Cloudflare Pages was chosen ($0, no card, unlimited bandwidth).
- **Last deployed bundle**: `index-C5H43D0y.js` + `three-COrobF72.js` (2026-12-27, commit `089bce9`).

## Architecture Facts Verified from Source
- `server.js`: zero-dependency `.env` loader, `COVER_CACHE_MAX = 200` LRU cover cache (with negative caching and `1000ms` parse timeout), 5 genre buckets (`techno`, `house`, `bass`, `lofi`, `electro`), `requireDjAuth` with `crypto.timingSafeEqual`, HTTP `206`/`416` range streaming (including suffix ranges).
- `public/sw.js`: cache name `jmf-radio-shell-v3` (max `60` entries), skips `/api/*`, `/config.js`, and `*.glb`, network-first for navigation, stale-while-revalidate for static assets.
- `vite.config.js`: dev server port `5173`, proxies `/api` and `/public` to `http://localhost:3000`.
- `src/scene/DJScene.js`: `ACESFilmicToneMapping` (`exposure: 0.95`), `RoomEnvironment`, half-res `UnrealBloomPass` (`0.28 / 0.40 / 0.92`) with fallback to direct render.

## Recent Changes & Decisions
- `089bce9` (`2026-12-27`): Prepared static frontend for Google Cloud Run / Antigravity Apps (`jmf-radio.cloud.run`) with separate audio backend support: added `getApiBase()`/`apiUrl()` in `src/audio/AudioEngine.js` (`window.__JMF_API_BASE_URL__` or `VITE_API_BASE_URL`), `public/config.js` stub, `Dockerfile` + `docker-entrypoint.sh` + `nginx.conf.template` + `.dockerignore` + `.env.production.example`, split `three` vendor chunk in `vite.config.js`, fixed `/public/cover.jpg` -> `/cover.jpg` in `index.html`, set `manifest.json` orientation to `any`, and bumped `sw.js` to `jmf-radio-shell-v3` (excluding `/config.js`). Note: free ngrok (`*.ngrok-free.dev`) returns an HTML interstitial page to browser requests without custom headers; use Cloudflare Tunnel or reverse proxy for clean cross-origin `<audio>` streaming.
- `2bbb793` (`2026-12-24`): Performance pass across `BarArea.js`, `Room.js`, `DJCharacter.js`, and `Lighting.js`: removed all 4 `transmission` materials (eliminates full-scene `transmissionRenderTarget` pass every frame), lowered `djSpotlight` shadow map from `2048×2048` to `1024×1024`, removed `castShadow` from ~22 small/detail meshes, and throttled `updateStageScreen()` (`1024×512`) to ~24 FPS (`42ms`) and `drawLaptopScreen()` (`512×256`) to ~15 FPS (`66ms`).
- `3981185` (`2026-12-24`): De-overlapped and polished walls/ceiling/stage in `src/scene/Room.js`: separated each wall into 3 clear bays between columns (acoustic `3×3` panel with backplate at `z = -7.6`, posters at `z = -4.2` and `z = +9.0` with restored neon borders and upgraded graphics, generative LED screens centered at `z = +2.5, y = 4.9` with neon perimeter frame, banners raised above at `y = 7.35`, mirrored EQ bars below at `y = 2.0`), grounded overhead trusses (8 hanger rods) + PAR clamps + main stage screen (4 columns to riser + full neon frame at `z = -0.16` + riser LED trim), fixed `JMF RADIO` sign z-fighting + full border, added steel column plinths/caps/brass bands, and added rear-pillar sconce uplighters/downlighters.
- `6dabde2` (`2026-12-24`): Upgraded VIP Lounge in `src/scene/Room.js`: added plush area rug (`createVipRugTexture`), diamond-tufted leather sofas (`createVipLeatherTexture`) with brass feet/under-glow/arms/pillows, grounded coffee table + brass risers + designer lamp + ice bucket/champagne/flutes, grounded backdrop wall with brass slats holding the framed `VIP LOUNGE` neon sign (`z = -0.655`), and brass velvet-rope stanchions along `x = +2.35`.
- `a548b75` (`2026-12-24`): Fixed and upgraded `src/scene/BarArea.js`: grounded bar face (`y = 0..1.09`) and back-bar wall (`y = 0..3.8`), added footrest rail brackets/posts, shelf uprights/brackets, stool foot-ring spokes + curved backrests, bartender neck + downward-draped watch chain + shaker cap, coasters/cocktails/limes/menu cards/bar mat/jigger/dual tap tower, tapered bottle necks + merged metallic caps, cantilevered 3-lamp warm pendant gantry, and procedural `CanvasTexture`s (`createBarFacadeTexture`, `createBarCountertopTexture`, `createBackBarTexture`, `createMenuCardTexture`).
- `0ca5f94` (`2026-12-24`): Grounded the stage `haloGroup` arch (2 uprights at `x = ±1.35` to ring `y = 1.063`) and the 6 floating `stageBlinders` (3 uprights at `x = -0.65/0/+0.65, z = -0.38`, 2 crossbars at `y = 1.8/2.45`, 6 mounting brackets, and 3 rear tie-bars connecting directly to `trussRing` lower arc at `y = 0.615/0.50`). Note: `synthRackTower` `oscScreen` (`y = 1.35`) slightly overlaps the top synth unit's VU bars/dials (known visual quirk, untouched).
- `71448ac` (`2026-12-24`): Fixed 6 geometry/animation bugs in `src/scene/SoundSystem.js`: linear cone excursion (removed `1.84x` surround inflation), `DoubleSide` + backing plates on open woofer cones and horn, proper cone-to-surround seating, sub-bass bin driver spacing (`r = 0.26` at `x = ±0.47`) & recessed port ring (`r = 0.075`), moved recessed LED EQ bars proud of cabinet (`z = 0.568`, mirrored inner edge), added horn lip, flipped tweeter phase plug taper outward, and placed side badges on both faces.
- `8800980` (`2026-12-24`): Rotated turntables and DJM-A9 mixer `180°` (`rotation.y = Math.PI`) to face the DJ at `-Z` while keeping Deck A (Cyan, world `-X`) and Deck B (Magenta, world `+X`) aligned across faceplate labels, `CUE` buttons, crossfader direction (`0.5 - crossfadeProgress`), and VU meter columns. Rebuilt laptop stand cleanly on the right edge (`x = 1.66, y = 1.11, z = 0.04`) angled toward the DJ with backlit keyboard and audience-facing `JMF` lid crest.
- `c8d72e8` (`2026-12-24`): Upgraded DJ booth, direct-drive turntables, and DJM-A9-style mixer in `src/scene/DJCharacter.js` with procedural `CanvasTexture`s (`createBoothFacadeTexture`, `createVinylTexture`, `createStrobeTexture`, `createMixerFaceplateTexture`, `createBeatFxScreenTexture`), S-shaped `TubeGeometry` tonearms, and live 32-segment `InstancedMesh` VU meters (`this.vuInstanced`, replacing dead `this.vuLeds` loop). Shifted laptop stand to `x = 1.56, z = -0.32` to clear the right turntable.
- `ef3f2d9` (`2026-12-24`): Fixed DJ "egg-head" silhouette in `src/scene/DJCharacter.js`:
  - `cranium`: `BoxGeometry(0.34, 0.26, 0.32)` at `y = 0.23` (top `0.36`, was `0.42`).
  - `capDome`: radius `0.205`, `y = 0.345`, `scale.set(1.0, 0.65, 1.0)` (top `0.478`, was `0.605`).
  - `capBrim`: `y = 0.35`, `z = -0.21`.
  - `hpBand`: radius `0.21`, `y = 0.295`, `scale.set(1.0, 1.02, 1.0)` (was `scale.y = 1.56`, top `~0.675` -> `~0.531`).

## Gotchas
- `ANALYSIS.md` and `docs/*AUDIT*.md` (dated August 2026) are outdated relative to `v1.1.0` (they predate `server.js` auth/cover cache/deduped `/api/skip`, `.gitignore` of `genre_library_cache.json`, and modular `src/styles/_*.css`). Verify against current code before acting on them.
- Browser Service Worker (`public/sw.js`) or HTTP cache may serve an old bundle after deploy; remind the user to hard-refresh (`Ctrl+F5`) or bump `CACHE_NAME` when shipping breaking asset changes.
- `deploy-termux` script (`deploy.ps1`) replaces **only** `dist/` — if `server.js` or `public/` changed, deploy them separately. Verification polls `http://localhost:3000/` up to 10× (1s interval) because Termux `pm2 restart` needs a moment before Express starts listening.
- Windows PowerShell 5.1 does not support `&&` or `||`; chain commands with `;` and check `$LASTEXITCODE`.
- In PowerShell 5.1 with `$ErrorActionPreference = "Stop"`, redirecting a native command's stderr (`2>$null`) still turns it into a terminating `NativeCommandError`. Suppress stderr inside the remote command (`curl -fsS ... 2>/dev/null`) rather than in PowerShell.
