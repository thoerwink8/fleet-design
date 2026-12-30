const CHECKS = [
  ['dist/ui is current', './checks/dist.mjs'],
  ['types', './checks/types.mjs'],
  ['fleet-ui-check catches a project leaving the kit', './checks/ui-check.mjs'],
  ['public-repo hygiene', './checks/hygiene.mjs'],
  ['format and lint (biome)', './checks/lint.mjs'],
];

const only = process.argv.slice(2);
const selected = CHECKS.filter(([, mod]) => !only.length || only.some((o) => mod.includes(o)));
if (!selected.length) {
  console.error(`no check matches ${only.join(' ')}`);
  process.exit(1);
}
let failed = 0;
for (const [title, mod] of selected) {
  const started = Date.now();
  let result;
  try {
    result = await (await import(mod)).default();
  } catch (err) {
    result = { ok: false, lines: [String(err?.stack || err)] };
  }
  const secs = ((Date.now() - started) / 1000).toFixed(1);
  console.log(`\n${result.ok ? 'PASS' : 'FAIL'}  ${title}  (${secs}s)`);
  for (const line of result.lines) console.log(`  ${line}`);
  if (!result.ok) failed++;
}
console.log(failed ? `\n${failed} check(s) failed` : `\nall ${selected.length} checks passed`);
process.exit(failed ? 1 : 0);
