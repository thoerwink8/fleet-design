import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { check, run as gate, scan } from '../../ui/check.mjs';

const app = "@import 'tailwindcss';\n@import '@fleet/design/ui/theme.css';\n";
const clean = {
  'app.css': app,
  'page.tsx': "import { Button } from '@fleet/design/ui/button';\nexport const P = () => <Button>ok</Button>;\n",
};

const CASES = [
  ['a page that hand-writes a button', { 'p.tsx': '<button onClick={x}>a</button>' }, '手写按钮'],
  ['a hand-written box', { 'p.tsx': '<input value={v} />' }, '手写输入框'],
  ['a bare picture', { 'p.tsx': '<img src={u} />' }, '手写图片和视频'],
  ['a clickable div', { 'p.tsx': '<div onClick={() => go()}>a</div>' }, '拿普通块当按钮'],
  ['a local copy of a control', { 'components/ui/button.tsx': 'export const Button = 1;' }, '项目里的公用控件副本'],
  ['the library underneath used directly', { 'p.tsx': "import { Dialog } from 'radix-ui';" }, '直接用底层库'],
  ['a rem length', { 'p.tsx': '<i className="w-[8rem]" />' }, '用 rem 的长度'],
  ['a palette class', { 'p.tsx': '<i className="text-red-500" />' }, '类名里写死的颜色字号'],
  ['a colour in a string', { 'p.tsx': "const c = '#ff0000';" }, '代码里写死的颜色'],
  ['a shared value redefined', { 'app.css': `${app}:root { --primary: red; }\n` }, '改写公用的颜色字号'],
  [
    'a new token is fine but a redefinition of a type size is not',
    { 'app.css': `${app}@theme { --text-sm: 13px; }\n` },
    '改写公用的颜色字号',
  ],
];

export default async function uiCheck() {
  const lines = [];
  let ok = true;
  const run = (title, fn) => {
    try {
      fn();
      lines.push(`ok   ${title}`);
    } catch (e) {
      ok = false;
      lines.push(`FAIL ${title}: ${e.message}`);
    }
  };
  run('a clean project passes with no record', () => assert.deepEqual(check(clean, {}).out, []));
  run('a project without the theme fails', () => assert.match(check({ 'p.tsx': 'x' }, {}).out.join(), /没接公用主题/));
  run('a stylesheet outside the legacy layer fails', () => assert.match(check({ ...clean, 'old.css': 'a{}' }, {}).out.join(), /legacy/));
  run('tests and comments are not pages', () =>
    assert.deepEqual(check({ ...clean, 'p.test.tsx': '<button />', 'q.tsx': '// <button>\n/* <input> */' }, {}).out, []),
  );
  run("a project's own colour in the entry is allowed", () =>
    assert.deepEqual(check({ 'app.css': `${app}@theme { --color-viz-1: #2962ff; }\n` }, {}).out, []),
  );
  for (const [title, files, rule] of CASES)
    run(title, () => {
      const got = check({ ...clean, ...files }, {}).out.join('\n');
      assert.match(got, new RegExp(rule));
    });
  run('the record excuses what was there and nothing more', () => {
    const files = { ...clean, 'p.tsx': '<button />' };
    assert.deepEqual(check(files, scan(files).count).out, []);
    assert.match(check({ ...files, 'q.tsx': '<button />' }, scan(files).count).out.join(), /手写按钮 2，只许 1/);
  });
  run('CI cannot skip the ratchet with a depth-1 checkout', () => {
    const tmp = mkdtempSync(join(tmpdir(), 'ui-check-'));
    const git = (cwd, ...a) =>
      execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t', ...a], { cwd, stdio: 'ignore', windowsHide: true });
    const ci = process.env.CI;
    const [log, error] = [console.log, console.error];
    try {
      const full = join(tmp, 'full');
      mkdirSync(join(full, 'src'), { recursive: true });
      writeFileSync(join(full, 'src', 'app.css'), app);
      writeFileSync(join(full, 'src', 'p.tsx'), '<button />');
      writeFileSync(join(full, 'ui-debt.json'), '{"手写按钮":1}');
      git(full, 'init', '-q');
      git(full, 'add', '-A');
      git(full, 'commit', '-qm', 'a');
      git(full, 'commit', '-qm', 'b', '--allow-empty');
      const url = pathToFileURL(full).href;
      git(tmp, 'clone', '-q', '--depth', '1', url, 'one');
      git(tmp, 'clone', '-q', '--depth', '2', url, 'two');
      process.env.CI = '1';
      console.log = console.error = () => {};
      assert.equal(gate(join(tmp, 'one')), 1);
      assert.equal(gate(join(tmp, 'two')), 0);
    } finally {
      [console.log, console.error] = [log, error];
      if (ci === undefined) delete process.env.CI;
      else process.env.CI = ci;
      rmSync(tmp, { recursive: true, force: true });
    }
  });
  run('a page may import only the entry stylesheet', () => {
    const files = { ...clean, 'old.css': 'a{}', 'app.css': `${app}@import './old.css' layer(legacy);\n` };
    assert.deepEqual(check({ ...files, 'main.tsx': "import './app.css';\n" }, scan(files).count).out, []);
    assert.match(check({ ...files, 'w/p.tsx': 'import "../old.css";\n' }, {}).out.join(), /页面里引样式表/);
  });
  run('a new rule can be written down once; a zero cannot be raised', () => {
    const tmp = mkdtempSync(join(tmpdir(), 'ui-debt-'));
    const git = (...a) =>
      execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t', ...a], { cwd: tmp, stdio: 'ignore', windowsHide: true });
    const [log, error] = [console.log, console.error];
    const put = (name, text) => writeFileSync(join(tmp, name), text);
    try {
      mkdirSync(join(tmp, 'src'));
      put('src/app.css', app);
      put('src/p.tsx', '<button />\n<input />');
      put('ui-debt.json', '{"手写按钮":1}');
      git('init', '-q');
      git('add', '-A');
      git('commit', '-qm', 'an older kit');
      console.log = console.error = () => {};
      assert.equal(gate(tmp), 1);
      assert.equal(gate(tmp, ['--init']), 0);
      assert.equal(gate(tmp), 0);
      git('add', '-A');
      git('commit', '-qm', 'every rule named');
      const debt = JSON.parse(readFileSync(join(tmp, 'ui-debt.json'), 'utf8'));
      assert.equal(debt.手写输入框, 1);
      assert.equal(debt.手写表格, 0);
      put('src/q.tsx', '<table />');
      put('ui-debt.json', JSON.stringify({ ...debt, 手写表格: 1 }));
      assert.equal(gate(tmp), 1);
    } finally {
      [console.log, console.error] = [log, error];
      rmSync(tmp, { recursive: true, force: true });
    }
  });
  run('the theme sets its lengths in px', () => {
    const theme = readFileSync(new URL('../../ui/theme.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    assert.doesNotMatch(theme, /\drem\b/);
    for (const [name, px] of Object.entries({ sm: 640, md: 768, lg: 1024, xl: 1280, '2xl': 1536 }))
      assert.match(theme, new RegExp(`--breakpoint-${name}: ${px}px;`));
  });
  return { ok, lines };
}
