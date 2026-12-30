#!/usr/bin/env node
/**
 * fleet-ui-check: the one check that keeps a project on this kit. Put it in front of the project's build, so a page
 * that hand-writes a control cannot ship.
 *
 *   import fleetUi from '@fleet/design/ui/vite';   // vite.config: plugins: [..., fleetUi()]
 *
 * As a Vite plugin it runs inside every build, however the build is started. `fleet-ui-check` runs it by hand.
 *
 * Every rule is a count. What a project had before it took the kit is recorded in `ui-debt.json` beside its
 * package.json (`fleet-ui-check --init`); a number may only go down. A project without that file is allowed nothing.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { join, posix, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = fileURLToPath(new URL('.', import.meta.url));
const SHARED = [...new Set([...readFileSync(join(HERE, 'theme.css'), 'utf8').matchAll(/^\s*(--[\w-]+)\s*:/gm)].map((m) => m[1]))].filter(
  (n) => n !== '--at',
);

const isCss = (f) => f.endsWith('.css');
const isPage = (f) => /\.[jt]sx$/.test(f);
const isCode = (f) => /\.[jt]sx?$/.test(f);
const isTest = (f) => /(?:^|\/)(?:test|tests|__tests__)\/|\.(?:test|spec)\.[jt]sx?$/.test(f);
const isEntry = (s) => /@import\s+["']@fleet\/design\/ui\/theme\.css["']/.test(s);

// Comments and url(...) are not the page; blank them but keep the line numbers.
const blank = (m) => m.replace(/[^\n]/g, ' ');
const strip = (s) =>
  s
    .replace(/\/\*[\s\S]*?\*\//g, blank)
    .replace(/url\([^)]*\)/g, blank)
    .replace(/^[ \t]*\/\/.*$/gm, blank);

const PALETTE =
  'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';
const PAINT = 'text|bg|border|ring|fill|stroke|from|via|to|outline|decoration';

/** `on(file, entry)` picks files; `re` counts matches, `file` counts files, `bytes` counts size. */
export const RULES = [
  {
    name: '项目里的公用控件副本',
    on: (f) => /(?:^|\/)ui\//.test(f) && isCode(f),
    file: true,
    fix: '删掉项目里的那份，从 @fleet/design/ui 拿；缺样子到 fleet-design 的 ui/ 里加',
  },
  {
    name: '手写按钮',
    on: isPage,
    re: /<button\b/g,
    fix: '用 Button、Segmented、Chips、Chip；整行整卡和页签用 Button variant="bare"；样子对不上就给组件加一档',
  },
  { name: '手写输入框', on: isPage, re: /<(?:input|textarea)\b/g, fix: '用 Input、SearchInput、Textarea、Checkbox、Switch' },
  { name: '手写表格', on: isPage, re: /<table\b/g, fix: '用 Table' },
  { name: '手写下拉和播放条', on: isPage, re: /<(?:select|audio)\b/g, fix: '用 Select、Sound' },
  {
    name: '拿普通块当按钮',
    on: isPage,
    re: /<(?:div|span|li|tr|td|p|section|article)\b(?:[^>]|=>)*?(?:\bonClick=|\brole="button")/g,
    fix: '能点的用 Button，键盘和读屏才用得了',
  },
  {
    name: '直接用底层库',
    on: isCode,
    re: /(?:\bfrom\s*|\bimport\s*\(\s*)["'](?:@base-ui\/|radix-ui|@radix-ui\/|@headlessui\/|vaul["']|cmdk["']|sonner["']|antd["'/]|@mui\/)/g,
    fix: '缺的控件加到 fleet-design 的 ui/，页面从 @fleet/design/ui 拿',
  },
  {
    name: '样式表里写死的颜色',
    on: (f, entry) => isCss(f) && !entry,
    re: /(?<=:[^;{}]*)#[0-9a-f]{3,8}\b|\b(?:rgb|hsl)a?\(/gi,
    fix: '用主题里的变量，如 var(--primary)',
  },
  { name: '代码里写死的颜色', on: isCode, re: /(?<=["'`])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?=["'`])/gi, fix: '读主题里的变量' },
  {
    name: '类名里写死的颜色字号',
    on: isCode,
    re: new RegExp(
      `(?<![\\w-])(?:(?:${PAINT})-(?:(?:${PALETTE})-\\d{2,3}\\b|\\[(?:#|rgb|hsl)[^\\]\\s]*)|text-\\[[\\d.]+(?:px|r?em)\\])`,
      'g',
    ),
    fix: '用 text-sm、bg-muted、text-primary 这类',
  },
  {
    name: '样式表里写死的字号圆角',
    on: (f, entry) => isCss(f) && !entry,
    re: /font-size:\s*[\d.]+(?:px|r?em)|border-radius:(?!\s*(?:50%|999px|0\b))\s*[\d.]+px/g,
    fix: '用 var(--text-…)、var(--radius…)',
  },
  {
    name: '用 rem 的长度',
    on: (f) => isCss(f) || isCode(f),
    re: /(?<![\w.])\d*\.?\d+rem\b/g,
    fix: '写 px 或间距类：浏览器默认字号调小时 rem 会跟着缩',
  },
  {
    name: '改写公用的颜色字号',
    on: isCss,
    re: new RegExp(`(?<![\\w-])(?:${SHARED.join('|')})\\s*:`, 'g'),
    fix: '公用的值到 fleet-design 的 ui/theme.css 改',
  },
  {
    name: '手写图片和视频',
    on: isPage,
    re: /<(?:img|video)\b/g,
    fix: '用 Img、Video（@fleet/design/ui/image）：读着的时候有占位，读不到有提示',
  },
  {
    name: '页面里引样式表',
    on: isCode,
    re: /^[ \t]*import\s+(?:[\w*{},\s]+\sfrom\s+)?["']\.{1,2}\/[^"'\n]+\.css["']/gm,
    keep: (f, hit, entries) => !entries.has(posix.join(posix.dirname(f), hit.match(/["']([^"']+)["']/)[1])),
    fix: '样式表只从样式入口引（layer(legacy)），页面里直接引会盖过公用组件',
  },
  { name: '旧样式字节', on: (f, entry) => isCss(f) && !entry, bytes: true, fix: '新版式直接写 Tailwind 类，别往旧样式表里加' },
];

/** files: { path relative to src: content }. Returns every hit per rule and the problems no debt can excuse. */
export function scan(files) {
  const all = Object.entries(files).filter(([f]) => !isTest(f));
  const entries = new Set(all.filter(([f, s]) => isCss(f) && isEntry(s)).map(([f]) => f));
  const problems = [];
  if (!entries.size) problems.push("没接公用主题：样式入口要有 @import '@fleet/design/ui/theme.css'");
  // Old stylesheets sit in a layer below the components, or they win over them.
  for (const [f] of all) {
    if (!isCss(f) || entries.has(f)) continue;
    const layered = [...entries].some((e) => files[e].includes(`@import './${posix.relative(posix.dirname(e), f)}' layer(legacy);`));
    if (!layered) problems.push(`${f} 没从样式入口引进 legacy 层：@import './…' layer(legacy);`);
  }
  const hits = {};
  const count = {};
  for (const rule of RULES) {
    const found = [];
    let n = 0;
    for (const [f, s] of all) {
      if (!rule.on(f, entries.has(f))) continue;
      if (rule.bytes) n += s.length;
      else if (rule.file) found.push(f);
      else
        for (const m of strip(s).matchAll(rule.re)) {
          if (rule.keep && !rule.keep(f, m[0], entries)) continue;
          found.push(
            `${f}:${s.slice(0, m.index).split('\n').length} 「${s
              .slice(m.index, m.index + m[0].length)
              .split('\n')[0]
              .slice(0, 40)}」`,
          );
        }
    }
    hits[rule.name] = found;
    count[rule.name] = rule.bytes ? n : found.length;
  }
  return { count, hits, problems };
}

/** debt: counts allowed. changed: files touched on this branch, listed first. */
export function check(files, debt, changed = []) {
  const { count, hits, problems } = scan(files);
  const out = [...problems];
  for (const rule of RULES) {
    const n = count[rule.name];
    const allowed = debt[rule.name] ?? 0;
    if (n <= allowed) continue;
    const touched = (h) => changed.some((c) => c.endsWith(h.split(':')[0]));
    const where = [...hits[rule.name]].sort((a, b) => Number(touched(b)) - Number(touched(a))).slice(0, 8);
    out.push(`${rule.name} ${n}，只许 ${allowed} → ${rule.fix}${where.length ? `\n     ${where.join('\n     ')}` : ''}`);
  }
  return { out, count };
}

export const read = (src) =>
  Object.fromEntries(
    readdirSync(src, { recursive: true })
      .map((f) => f.replaceAll('\\', '/'))
      .filter((f) => /\.(?:[jt]sx?|css)$/.test(f) && !f.endsWith('.d.ts') && !f.includes('node_modules'))
      .sort()
      .map((f) => [f, readFileSync(join(src, f), 'utf8').replaceAll('\r\n', '\n')]),
  );

/** Every rule by name, zeros included. */
const record = (file, count) =>
  writeFileSync(file, `${JSON.stringify(Object.fromEntries(RULES.map((r) => [r.name, count[r.name] ?? 0])), null, 1)}\n`);

export function run(root = process.cwd(), argv = []) {
  const at = argv.indexOf('--src');
  const src = resolve(root, at >= 0 ? argv[at + 1] : 'src');
  if (!existsSync(src)) throw new Error(`没有这个源码目录：${src}`);
  const file = join(root, 'ui-debt.json');
  const git = (...a) => {
    try {
      return execFileSync('git', a, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], windowsHide: true }).trim();
    } catch {
      return '';
    }
  };
  const files = read(src);
  if (argv.includes('--init')) {
    const had = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
    const fresh = RULES.filter((r) => !(r.name in had));
    if (!fresh.length) throw new Error('ui-debt.json 已经有了：旧账只记一次');
    const { count } = scan(files);
    record(file, { ...count, ...had });
    console.log(`界面检查：记进了 ui-debt.json：${fresh.map((r) => `${r.name} ${count[r.name]}`).join('，')}`);
    return 0;
  }
  const debt = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
  const base = ['origin/HEAD', 'origin/main', 'origin/master'].map((r) => git('merge-base', 'HEAD', r)).find(Boolean);
  const changed = base ? git('diff', '--name-only', base).split('\n').filter(Boolean) : [];
  const { out, count } = check(files, debt, changed);
  // The record itself may not grow: compare with where the branch left the main line, the last commit and this one.
  const old = [base, 'HEAD^', 'HEAD']
    .map((r) => r && git('show', `${r}:./ui-debt.json`))
    .filter(Boolean)
    .map((t) => JSON.parse(t));
  // A depth-1 checkout has nothing older than what is being checked, so a raised record would pass unseen.
  const shallow = git('rev-parse', '--is-shallow-repository') === 'true' && !git('rev-parse', '--verify', '-q', 'HEAD^');
  if (process.env.CI && shallow && Object.keys(debt).length) out.push('读不到上一笔提交的旧账：CI 检出时写 fetch-depth: 2');
  if (old.length)
    for (const [k, n] of Object.entries(debt)) {
      // A rule no older record has heard of is new: what was already there may be written down once.
      const was = Math.min(...old.filter((o) => k in o).map((o) => o[k]));
      if (n > was) out.push(`ui-debt.json 的「${k}」从 ${was} 改成了 ${n}：只许减`);
    }
  else if (Object.keys(debt).length) console.log('界面检查：读不到以前的旧账，这次没比「数有没有被改大」');
  if (out.length) {
    console.error(`界面检查没过：\n${out.map((x) => ` - ${x}`).join('\n')}`);
    return 1;
  }
  const less = Object.entries(debt).filter(([k, n]) => (count[k] ?? 0) < n);
  const unnamed = existsSync(file) && RULES.some((r) => !(r.name in debt));
  if ((less.length || unnamed) && !process.env.CI) {
    record(file, count);
    console.log(
      `界面检查：ui-debt.json 已跟着改了，一起提交：${less.map(([k, n]) => `${k} ${n}→${count[k] ?? 0}`).join('，') || '补上新规则'}`,
    );
  } else
    console.log(
      `界面检查过了${
        Object.entries(count).some(([, n]) => n)
          ? `，还剩旧账：${Object.entries(count)
              .filter(([, n]) => n)
              .map(([k, n]) => `${k} ${n}`)
              .join('，')}`
          : ''
      }`,
    );
  return 0;
}

// The bin is run through a link in node_modules/.bin, so compare the real paths.
if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  try {
    process.exit(run(process.cwd(), process.argv.slice(2)));
  } catch (e) {
    console.error(`界面检查没跑成：${e.message}`);
    process.exit(1);
  }
}
