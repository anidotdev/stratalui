import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const forbidden = /from ['"][^'"]*(?:src\/(?:components|layouts|pages|scripts|styles)|lib\/nav-links)/;

async function* files(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* files(full);
    else if (/\.(astro|css|ts|tsx|mjs)$/.test(entry.name)) yield full;
  }
}

const bad = [];
for await (const file of files(root)) {
  const text = await readFile(file, 'utf8');
  if (forbidden.test(text)) bad.push(path.relative(root, file));
}
if (bad.length) throw new Error(`Design system imports app code: ${bad.join(', ')}`);
console.log('Boundary check passed');
