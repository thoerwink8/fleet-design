// Installs the packed package into an empty project, type-checks a page that imports every ui/ module and builds it
// with Vite, the theme and the check plugin included. Run after pnpm build. The temporary directory is removed at the end.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { root } from './lib/ui-build.mjs';

const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const dev = pkg.devDependencies;
const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8' });
const pick = (...names) => Object.fromEntries(names.map((n) => [n, dev[n]]));
const modules = fs
  .readdirSync(path.join(root, 'ui'))
  .filter((f) => /\.tsx?$/.test(f) && !f.endsWith('.d.ts'))
  .map((f) => f.replace(/\.tsx?$/, ''));

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fleet-smoke-'));
try {
  run(`pnpm pack --pack-destination "${tmp}"`, root);
  const tgz = fs.readdirSync(tmp).find((f) => f.endsWith('.tgz'));
  if (!tgz) throw new Error('pnpm pack produced no tarball');
  const app = path.join(tmp, 'app');
  const write = (rel, text) => {
    fs.mkdirSync(path.dirname(path.join(app, rel)), { recursive: true });
    fs.writeFileSync(path.join(app, rel), text);
  };
  write(
    'package.json',
    JSON.stringify(
      {
        name: 'smoke-app',
        private: true,
        type: 'module',
        dependencies: { '@fleet/design': `file:../${tgz}`, ...pick('@base-ui/react', 'lucide-react', 'react', 'react-dom') },
        devDependencies: pick(
          '@tailwindcss/vite',
          '@types/react',
          '@types/react-dom',
          '@vitejs/plugin-react',
          'tailwindcss',
          'typescript',
          'vite',
        ),
      },
      null,
      2,
    ),
  );
  write(
    'tsconfig.json',
    JSON.stringify({
      compilerOptions: {
        target: 'es2022',
        lib: ['es2022', 'dom'],
        module: 'esnext',
        moduleResolution: 'bundler',
        jsx: 'react-jsx',
        strict: true,
        noEmit: true,
        skipLibCheck: true,
      },
      include: ['src'],
    }),
  );
  write(
    'vite.config.js',
    `import fleetUi from '@fleet/design/ui/vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({ plugins: [react(), tailwindcss(), fleetUi()] });
`,
  );
  write('index.html', '<div id="root"></div><script type="module" src="/src/main.tsx"></script>\n');
  write('src/app.css', "@import 'tailwindcss';\n@import '@fleet/design/ui/theme.css';\n");
  write('src/env.d.ts', "declare module '*.css';\n");
  write(
    'src/main.tsx',
    `import { Button } from '@fleet/design/ui/button';
${modules.map((m, i) => `import * as m${i} from '@fleet/design/ui/${m}';`).join('\n')}
import { createRoot } from 'react-dom/client';
import './app.css';

console.log(${modules.map((_, i) => `m${i}`).join(', ')});
createRoot(document.getElementById('root')!).render(<Button>OK</Button>);
`,
  );

  run('pnpm install --prefer-offline --reporter=silent', app);
  run(`node "${path.join(app, 'node_modules', 'typescript', 'bin', 'tsc')}" -p tsconfig.json`, app);
  console.log(`types: tsc passes with all ${modules.length} ui modules imported`);
  run(`node "${path.join(app, 'node_modules', 'vite', 'bin', 'vite.js')}" build`, app);
  const assets = path.join(app, 'dist', 'assets');
  const css = fs.readdirSync(assets).find((f) => f.endsWith('.css'));
  // bg-primary is written only inside the package, so it is here only if the theme's @source found dist/ui.
  if (!css || !fs.readFileSync(path.join(assets, css), 'utf8').includes('.bg-primary'))
    throw new Error("the built stylesheet has none of the kit's classes");
  console.log(`vite build: passes, ${fs.readdirSync(assets).join(', ')}`);
} catch (err) {
  console.error(String(err.stdout || '') + String(err.stderr || '') || err);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
