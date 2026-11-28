import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const skipDirs = new Set(['docs', 'node_modules', '.git']);

async function* files(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (skipDirs.has(entry.name)) continue;
      yield* files(full);
    } else if (entry.name.endsWith('.astro')) yield full;
  }
}

const found = [];
for await (const file of files(root)) found.push(path.relative(root, file));
if (found.length) throw new Error(`Design system still has Astro files: ${found.join(', ')}`);
console.log('No Astro files in design system');
