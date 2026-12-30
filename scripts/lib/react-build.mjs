import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { root } from './tokens.mjs';

const tsc = path.join(root, 'node_modules', 'typescript', 'bin', 'tsc');

// Each source folder and the tsconfig that compiles it into dist/<name> (ESM + .d.ts, one file per source file).
export const TARGETS = { react: 'tsconfig.build.json', ui: 'tsconfig.ui.json' };

export function buildReact(name = 'react', outDir = path.join(root, 'dist', name)) {
  fs.rmSync(outDir, { recursive: true, force: true });
  execFileSync(process.execPath, [tsc, '-p', path.join(root, TARGETS[name]), '--outDir', outDir], { cwd: root, stdio: 'pipe' });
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

// Builds into a temporary directory and compares it with the committed dist/<name>.
export function compareReactDist(name = 'react') {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fleet-react-'));
  try {
    const fresh = readTree(buildReact(name, tmp));
    const committed = readTree(path.join(root, 'dist', name));
    const names = new Set([...Object.keys(fresh), ...Object.keys(committed)]);
    const problems = [];
    for (const n of [...names].sort()) {
      if (!(n in committed)) problems.push(`dist/${name}/${n}: missing`);
      else if (!(n in fresh)) problems.push(`dist/${name}/${n}: not produced by the build any more`);
      else if (fresh[n] !== committed[n]) problems.push(`dist/${name}/${n}: stale`);
    }
    return { files: Object.keys(fresh).length, problems };
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}
