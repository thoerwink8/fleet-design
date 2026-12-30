import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('../../', import.meta.url));
const tsc = path.join(root, 'node_modules', 'typescript', 'bin', 'tsc');

// Compiles ui/ into dist/ui (ESM + .d.ts, one file per source file).
export function buildUi(outDir = path.join(root, 'dist', 'ui')) {
  fs.rmSync(outDir, { recursive: true, force: true });
  execFileSync(process.execPath, [tsc, '-p', path.join(root, 'tsconfig.ui.json'), '--outDir', outDir], { cwd: root, stdio: 'pipe' });
  return outDir;
}

// Relative path -> content for every file under dir.
export function readTree(dir) {
  const out = {};
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else out[path.relative(dir, p).split(path.sep).join('/')] = fs.readFileSync(p, 'utf8');
    }
  };
  if (fs.existsSync(dir)) walk(dir);
  return out;
}

// Builds into a temporary directory and compares it with the committed dist/ui.
export function compareUiDist() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fleet-ui-'));
  try {
    const fresh = readTree(buildUi(tmp));
    const committed = readTree(path.join(root, 'dist', 'ui'));
    const names = new Set([...Object.keys(fresh), ...Object.keys(committed)]);
    const problems = [];
    for (const n of [...names].sort()) {
      if (!(n in committed)) problems.push(`dist/ui/${n}: missing`);
      else if (!(n in fresh)) problems.push(`dist/ui/${n}: not produced by the build any more`);
      else if (fresh[n] !== committed[n]) problems.push(`dist/ui/${n}: stale`);
    }
    return { files: Object.keys(fresh).length, problems };
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}
