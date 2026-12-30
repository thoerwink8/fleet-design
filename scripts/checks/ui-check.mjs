import assert from 'node:assert/strict';
import { check, scan } from '../../ui/check.mjs';

const app = "@import 'tailwindcss';\n@import '@fleet/design/ui/theme.css';\n";
const clean = {
  'app.css': app,
  'page.tsx': "import { Button } from '@fleet/design/ui/button';\nexport const P = () => <Button>ok</Button>;\n",
};

const CASES = [
  ['a page that hand-writes a button', { 'p.tsx': '<button onClick={x}>a</button>' }, '手写按钮'],
  ['a hand-written box', { 'p.tsx': '<input value={v} />' }, '手写输入框'],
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
  return { ok, lines };
}
