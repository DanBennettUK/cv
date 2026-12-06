// Resolve a working Python interpreter, then run it.
//
// Usage:
//   node scripts/python.mjs <script.py> [args...]
//   node scripts/python.mjs -m <module> [args...]
//
// The WindowsApps python3 stub exits 9009 instead of running Python, so every
// candidate is probed with --version rather than only checked for existence.
// PYTHON_BIN is honoured by scripts/generate-pdf.mjs directly; this shim is
// what the npm scripts use.

import { spawn, spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const CANDIDATES = ['python3', 'python', 'py'];

export function resolvePython() {
  for (const candidate of CANDIDATES) {
    const probe = spawnSync(candidate, ['--version'], { encoding: 'utf8', windowsHide: true });
    if (probe.status === 0) return candidate;
  }
  throw new Error(`No working Python found (tried ${CANDIDATES.join(', ')}).`);
}

function main(argv) {
  if (argv.length === 0) {
    console.error('Usage: node scripts/python.mjs <script.py> [args...] or -m <module> [args...]');
    return 1;
  }
  let python;
  try {
    python = resolvePython();
  } catch (error) {
    console.error(error.message);
    return 1;
  }
  const child = spawnSync(python, argv, { stdio: 'inherit', windowsHide: true });
  if (child.error) {
    console.error(`Failed to run ${python}: ${child.error.message}`);
    return 1;
  }
  return child.status ?? 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  process.exit(main(process.argv.slice(2)));
}