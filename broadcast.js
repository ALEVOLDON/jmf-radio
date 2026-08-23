import { spawn, execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('========================================================');
console.log('       [ JMF RADIO - 24/7 DJ LIVE BROADCAST ]');
console.log('========================================================');
console.log('📻 Permanent Stream: https://remake-landfall-riches.ngrok-free.dev');
console.log('💻 Local Interface:  http://localhost:3000');
console.log('========================================================\n');

// Optional cleanup of stale ngrok processes before binding
try {
  execSync('taskkill /F /IM ngrok.exe 2>nul', { stdio: 'ignore' });
} catch (e) {}

console.log('[1/2] Starting Local Audio Engine (port 3000)...');
const server = spawn('node', ['server.js'], {
  cwd: __dirname,
  stdio: 'inherit',
  shell: true
});

let ngrok = null;

// Give local server a moment to initialize before launching tunnel
setTimeout(() => {
  console.log('[2/2] Launching Permanent Ngrok Stream Tunnel...');
  ngrok = spawn('ngrok', ['http', '3000', '--url=remake-landfall-riches.ngrok-free.dev', '--log=stdout'], {
    cwd: __dirname,
    stdio: 'inherit',
    shell: true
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
  if (ngrok) {
    try {
      if (process.platform === 'win32' && ngrok.pid) {
        execSync(`taskkill /pid ${ngrok.pid} /T /F`, { stdio: 'ignore' });
      } else {
        ngrok.kill();
      }
    } catch (e) {}
  }
  process.exit(code || 0);
});

function cleanup() {
  console.log('\n🛑 Stopping JMF Radio broadcast and tunnels...');
  if (server && server.pid) {
    try {
      execSync(`taskkill /pid ${server.pid} /T /F`, { stdio: 'ignore' });
    } catch (e) {}
  }
  if (ngrok && ngrok.pid) {
    try {
      execSync(`taskkill /pid ${ngrok.pid} /T /F`, { stdio: 'ignore' });
    } catch (e) {}
  }
  try {
    execSync('taskkill /F /IM ngrok.exe 2>nul', { stdio: 'ignore' });
  } catch (e) {}
}

process.on('SIGINT', () => { cleanup(); process.exit(0); });
process.on('SIGTERM', () => { cleanup(); process.exit(0); });
process.on('exit', () => cleanup());
