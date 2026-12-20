import { createServer } from 'node:net';
import { existsSync, mkdtempSync, readFileSync, rmSync, mkdirSync, copyFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { resolvePython } from './python.mjs';

const root = process.cwd();
const distDir = resolve(root, 'dist');
const variants = JSON.parse(readFileSync(resolve(root, 'lib', 'pdf-variants.json'), 'utf8')).variants;
const chromiumCandidates = [
  process.env.CHROMIUM_BIN,
  '/usr/local/bin/chromium',
  '/usr/bin/chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].filter((candidate) => candidate && existsSync(candidate));

if (!existsSync(join(distDir, 'index.html'))) {
  throw new Error('dist/index.html is missing. Run `npm run build` before generating the PDF.');
}

if (chromiumCandidates.length === 0) {
  throw new Error('Chromium was not found. Set CHROMIUM_BIN or install a Chromium-based browser.');
}

function getFreePort() {
  return new Promise((resolvePort, reject) => {
    const server = createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      if (!address || typeof address === 'string') {
        server.close();
        reject(new Error('Could not determine an available local port.'));
        return;
      }
      const port = address.port;
      server.close((error) => error ? reject(error) : resolvePort(port));
    });
  });
}

function sleep(ms) {
  return new Promise((resolveSleep) => setTimeout(resolveSleep, ms));
}

async function waitFor(url) {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const response = await fetch(url, { method: 'HEAD' });
      if (response.ok) return;
    } catch {
      // The server may still be starting.
    }
    await sleep(250);
  }
  throw new Error(`Local preview did not become ready: ${url}`);
}

function run(command, args) {
  return new Promise((resolveRun, rejectRun) => {
    const child = spawn(command, args, { stdio: 'inherit', windowsHide: true });
    child.once('error', rejectRun);
    child.once('close', (code, signal) => {
      if (code === 0) {
        resolveRun();
      } else {
        rejectRun(new Error(`${command} exited with ${signal || `code ${code}`}`));
      }
    });
  });
}

const port = await getFreePort();
const server = spawn(process.env.PYTHON_BIN || resolvePython(), ['-m', 'http.server', String(port), '--bind', '127.0.0.1', '--directory', distDir], {
  stdio: 'ignore',
  windowsHide: true,
});
server.on('error', (error) => console.error(`Local preview failed: ${error.message}`));
const profileDir = mkdtempSync(join(tmpdir(), 'cv-chromium-'));
mkdirSync(resolve(root, 'public'), { recursive: true });

try {
  for (const variant of variants) {
    const cvUrl = `http://127.0.0.1:${port}/pdf/${variant.id}/`;
    const temporaryPdf = join(profileDir, `${variant.id}.pdf`);
    const outputPath = resolve(root, 'public', variant.fileName);
    await waitFor(cvUrl);
    await run(chromiumCandidates[0], [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--disable-background-networking',
      '--disable-sync',
      '--no-first-run',
      '--no-pdf-header-footer',
      '--run-all-compositor-stages-before-draw',
      '--virtual-time-budget=3000',
      `--user-data-dir=${profileDir}`,
      `--print-to-pdf=${temporaryPdf}`,
      cvUrl,
    ]);

    if (!existsSync(temporaryPdf) || readFileSync(temporaryPdf).length === 0) {
      throw new Error(`Chromium did not create a usable PDF for ${variant.id}.`);
    }

    copyFileSync(temporaryPdf, outputPath);
    copyFileSync(outputPath, join(distDir, variant.fileName));
    console.log(`Generated ${outputPath}`);
    if (variant.id === 'creator') {
      const aliasPath = resolve(root, 'public', 'Dan-Bennett-CV.pdf');
      copyFileSync(outputPath, aliasPath);
      copyFileSync(outputPath, join(distDir, 'Dan-Bennett-CV.pdf'));
      console.log(`Generated ${aliasPath}`);
    }
  }
} finally {
  server.kill('SIGTERM');
  if (dirname(resolve(profileDir)) === resolve(tmpdir())) {
    rmSync(profileDir, { recursive: true, force: true, maxRetries: 5 });
  }
}
