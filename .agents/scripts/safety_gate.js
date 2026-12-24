import fs from 'node:fs';

let raw = '';
try {
  raw = fs.readFileSync(0, 'utf8');
} catch {
  process.stdout.write(JSON.stringify({ decision: 'allow' }));
  process.exit(0);
}

let payload = {};
try {
  payload = JSON.parse(raw || '{}');
} catch {
  process.stdout.write(JSON.stringify({ decision: 'allow' }));
  process.exit(0);
}

const cmd = String(payload?.toolCall?.args?.CommandLine || '');

const checks = [
  {
    pattern: /\bgit\s+add\b[^;\n]*(?:^|[\s"'\\/])\.env(?:\.(?!example(?=$|[\s"';]))[A-Za-z0-9_.-]+)?(?=$|[\s"';])/i,
    reason: 'Staging .env files is blocked by JMF Radio safety policy. Only .env.example may be committed.'
  },
  {
    pattern: /\brm\s+-(?=[a-z]*r)(?=[a-z]*f)[a-z]+\s+(?:~\/jmf-radio(?:\/\*?|\/)?(?=$|[\s;])|\/data\/data\/com\.termux\/files\/home\/jmf-radio(?:\/\*?|\/)?(?=$|[\s;])|\.(?:\/\*?)?(?=$|[\s;])|\/\*?(?=$|[\s;]))/i,
    reason: 'Destructive rm -rf targeting project root or home directory requires confirmation.'
  },
  {
    pattern: /\bgit\s+push\b[^;\n]*(?:--force(?:-with-lease)?(?=$|[\s;])|\s-f(?=$|[\s;]))/i,
    reason: 'Force push requires explicit confirmation.'
  }
];

for (const check of checks) {
  if (check.pattern.test(cmd)) {
    process.stdout.write(JSON.stringify({ decision: 'ask', reason: check.reason }));
    process.exit(0);
  }
}

process.stdout.write(JSON.stringify({ decision: 'allow' }));
