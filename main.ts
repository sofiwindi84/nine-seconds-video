import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const source = join(root, 'POST.json');
if (!existsSync(source)) {
  throw new Error('POST.json is missing from the repo root');
}
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, 'POST.json'));
