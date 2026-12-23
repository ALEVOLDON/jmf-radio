import { spawn, execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const NGROK_DOMAIN = process.env.NGROK_DOMAIN || 'remake-landfall-riches.ngrok-free.dev';
const PORT = process.env.PORT || '3000';

console.log('========================================================');
console.log('       [ JMF RADIO - 24/7 DJ LIVE BROADCAST ]');
console.log('========================================================');
console.log(`📻 Permanent Stream: https://${NGROK_DOMAIN}`);
console.log(`💻 Local Interface:  http://localhost:${PORT}`);
console.log('========================================================\n');

console.log(`[1/2] Starting Local Audio Engine (port ${PORT})...`);
const server = spawn(process.execPath, ['server.js'], {
  cwd: __dirname,
  stdio: 'inherit'
});

let ngrok = null;
let isCleaningUp = false;

function killProcessTree(proc) {
  if (!proc || !proc.pid) return;
  try {
    if (process.platform === 'win32') {
      execSync(`taskkill /pid ${proc.pid} /T /F`, { stdio: 'ignore' });
    } else {
      proc.kill('SIGTERM');
    }
  } catch (err) {
    // Process may have already exited
  }
}

// Give local server a moment to initialize before launching tunnel
const ngrokStartTimer = setTimeout(() => {
  console.log('[2/2] Launching Permanent Ngrok Stream Tunnel...');
  ngrok = spawn('ngrok', ['http', PORT, `--url=${NGROK_DOMAIN}`, '--log=stdout'], {
    cwd: __dirname,
    stdio: 'inherit'
  });

  ngrok.on('error', (err) => {
    console.error('Ngrok error:', err.message);
  });

  ngrok.on('exit', (code) => {
    console.log(`Ngrok tunnel exited with code ${code}`);
  });
}, 1500);

server.on('error', (err) => {
  console.error('Audio server error:', err.message);
});

server.on('exit', (code) => {
  console.log(`Audio server exited with code ${code}`);
  cleanup();
  process.exit(code || 0);
});

function cleanup() {
  if (isCleaningUp) return;
  isCleaningUp = true;
  clearTimeout(ngrokStartTimer);
  console.log('\n🛑 Stopping JMF Radio broadcast and tunnels...');
  killProcessTree(server);
  killProcessTree(ngrok);
}

process.on('SIGINT', () => { cleanup(); process.exit(0); });
process.on('SIGTERM', () => { cleanup(); process.exit(0); });
process.on('exit', () => cleanup());
