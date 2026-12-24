---
name: deploy-termux
description: >-
  Builds the JMF Radio frontend and atomically deploys dist/ to the local Termux
  box via SSH, restarts the jmf-radio PM2 process, and verifies the served bundle.
  Use when the user asks to deploy, update the box/server/Termux, or ship UI/3D
  changes to production.
---

# Deploy JMF Radio to Termux Box

## When to Use
- The user asks to update or deploy code to the Termux box ("обнови на приставке", "задеплой", etc.).
- Frontend files (`src/`, `index.html`, `public/`) changed and should go live on `http://<box-ip>:3000/`.

## Steps

1. Check the current box IP and known services in [.agents/memory.md](../../memory.md) (default `192.168.0.103:8022`).
2. Run the deployment script from the repository root:
   ```powershell
   powershell -ExecutionPolicy Bypass -File ".agents/skills/deploy-termux/scripts/deploy.ps1"
   ```
   - Optional flags:
     - `-HostIp 192.168.0.103`
     - `-Port 8022`
     - `-SkipBuild` (if `npm run build` already ran for the current sources)
3. Verify the output:
   - `npm run build` exits with code `0`.
   - `pm2 restart jmf-radio` shows status `online`.
   - Remote `curl -sS http://localhost:3000/` returns the exact `index-*.js` filename built locally in `dist/assets/`.
4. If the IP changed or a new bundle was deployed, update [.agents/memory.md](../../memory.md) with the new active IP, date, commit hash, and bundle filename.
5. Remind the user to hard-refresh (`Ctrl+F5`) if their browser shows cached assets.
