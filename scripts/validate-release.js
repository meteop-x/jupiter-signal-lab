#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

const requiredFiles = [
  'package.json',
  'README.md',
  'LICENSE',
  'DX-REPORT.md',
  'COLOSSEUM_PROFILE.md',
  'REPO_PUBLISH_CHECKLIST.md',
  '.env.example',
  '.gitignore',
  'bin/jup-signal-lab.js',
  'src/jupiterClient.js',
  'src/scoring.js',
  'src/render.js',
  'examples/keyless-smoke-exact-mints.md',
  'examples/keyless-smoke-toptrending-5m.json',
  'test/client.test.js',
  'test/render.test.js',
  'test/scoring.test.js'
];

const secretPatterns = [
  /JUPITER_API_KEY\s*=\s*(?!$|<|your|paste-key-here)[A-Za-z0-9_\-]{12,}/i,
  /x-api-key["'\s:=]+(?!test-key)[A-Za-z0-9_\-]{12,}/i,
  /authorization["'\s:=]+bearer\s+[A-Za-z0-9._\-]{12,}/i
];

const failures = [];

for (const file of requiredFiles) {
  const fullPath = path.join(root, file);
  if (!fs.existsSync(fullPath)) {
    failures.push(`missing required file: ${file}`);
  }
}

for (const file of walk(root)) {
  const relative = path.relative(root, file).replaceAll('\\', '/');
  if (relative.startsWith('node_modules/') || relative.startsWith('.git/')) continue;
  if (fs.statSync(file).size > 1_000_000) continue;
  const text = fs.readFileSync(file, 'utf8');
  for (const pattern of secretPatterns) {
    if (pattern.test(text)) {
      failures.push(`possible secret pattern ${pattern} in ${relative}`);
    }
  }
}

const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
if (pkg.license !== 'MIT') failures.push('package.json license must be MIT');
if (!pkg.bin?.['jup-signal-lab']) failures.push('package.json bin.jup-signal-lab is required');

if (failures.length) {
  console.error('Release validation failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log('Release validation passed.');
}

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(fullPath);
    else yield fullPath;
  }
}
