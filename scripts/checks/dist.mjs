import { compareUiDist } from '../lib/ui-build.mjs';

export default async function dist() {
  const built = compareUiDist();
  if (built.problems.length) return { ok: false, lines: [...built.problems, 'dist/ui is stale; run pnpm build and commit dist/'] };
  return { ok: true, lines: [`dist/ui: ${built.files} files equal a fresh build`] };
}
