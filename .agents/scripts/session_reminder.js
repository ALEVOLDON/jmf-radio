import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const memoryPath = path.resolve(__dirname, '..', 'memory.md');

let summary = 'JMF Radio context loaded: check AGENTS.md and .agents/memory.md for Termux deploy rules and active box IP.';
try {
  const memory = fs.readFileSync(memoryPath, 'utf8');
  const ipMatch = memory.match(/\*\*Active SSH\*\*:\s*`([^`]+)`/);
  const bundleMatch = memory.match(/\*\*Last deployed bundle\*\*:\s*`([^`]+)`/);
  const parts = [];
  if (ipMatch) parts.push(`box=${ipMatch[1]}`);
  if (bundleMatch) parts.push(`lastBundle=${bundleMatch[1]}`);
  if (parts.length > 0) {
    summary = `JMF Radio memory (${parts.join(', ')}). Read .agents/memory.md for details; use the deploy-termux skill for box updates.`;
  }
} catch {
  // Fail open with default summary if memory file is missing.
}

const output = {
  injectSteps: [
    {
      systemMessage: {
        systemMessage: summary
      }
    }
  ]
};

process.stdout.write(JSON.stringify(output));
