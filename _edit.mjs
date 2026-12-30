import { readFileSync, writeFileSync } from 'node:fs';
const sub = (file, from, to) => {
  const s = readFileSync(file, 'utf8').replaceAll('\r\n', '\n');
  if (!s.includes(from)) throw new Error(`${file}: 没找到：${from.slice(0, 60)}`);
  writeFileSync(
    file,
    s.replace(from, () => to),
  );
};
sub(
  'ui/check.mjs',
  "  { name: '改写公用的颜色字号',",
  "  { name: '用 rem 的长度', on: (f) => isCss(f) || isCode(f), re: /(?<![\\w.])\\d*\\.?\\d+rem\\b/g, fix: '写 px 或间距类：浏览器默认字号调小时 rem 会跟着缩' },\n  { name: '改写公用的颜色字号',",
);
sub('ui/check.mjs', 'function main(argv) {\n  const root = process.cwd();\n', 'export function run(root = process.cwd(), argv = []) {\n');
sub('ui/check.mjs', '    process.exit(main(process.argv.slice(2)));', '    process.exit(run(process.cwd(), process.argv.slice(2)));');
sub(
  'ui/check.mjs',
  ' *   "build": "fleet-ui-check && vite build"\n',
  " *   import fleetUi from '@fleet/design/ui/vite';   // vite.config: plugins: [..., fleetUi()]\n *\n * As a Vite plugin it runs inside every build, however the build is started. `fleet-ui-check` runs it by hand.\n",
);
sub(
  'package.json',
  '    "./ui/*": {',
  '    "./ui/vite": {\n      "types": "./ui/vite.d.mts",\n      "default": "./ui/vite.mjs"\n    },\n    "./ui/*": {',
);
sub('package.json', '    "ui/check.mjs",\n', '    "ui/check.mjs",\n    "ui/vite.mjs",\n    "ui/vite.d.mts",\n');
sub(
  'scripts/checks/ui-check.mjs',
  "  ['a palette class',",
  "  ['a rem length', { 'p.tsx': '<i className=\"w-[8rem]\" />' }, '用 rem 的长度'],\n  ['a palette class',",
);
sub(
  'README.md',
  '```json\n{ "scripts": { "build": "fleet-ui-check && vite build" } }\n```\n',
  "```ts\n// vite.config.ts: the check runs inside every build, however it is started\nimport fleetUi from '@fleet/design/ui/vite';\n\nexport default defineConfig({ plugins: [react(), tailwindcss(), fleetUi()] });\n```\n",
);
sub(
  'README.md',
  'A project that already has pages runs `fleet-ui-check --init`',
  'A project that already has pages runs `pnpm exec fleet-ui-check --init`',
);
sub(
  'AGENTS.md',
  '- `ui/check.mjs` (`fleet-ui-check`) is the only interface check: a project runs it in its build.',
  '- `ui/check.mjs` (`fleet-ui-check`) is the only interface check: a project runs it inside its build through `ui/vite.mjs`.',
);
