import { buildUi, readTree } from './lib/ui-build.mjs';

const files = readTree(buildUi());
const bytes = Object.values(files).reduce((n, t) => n + Buffer.byteLength(t), 0);
console.log(`wrote dist/ui/ (${Object.keys(files).length} files, ${bytes} bytes)`);
