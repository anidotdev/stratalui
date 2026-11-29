import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const docsRoot = path.join(root, 'docs');
const forbidden = /from ['"][^'"]*(?:src\/(?:components|layouts|pages|scripts|styles)|lib\/nav-links)/;
const skipDirs = new Set(['docs', 'node_modules', '.git']);

async function* files(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (skipDirs.has(entry.name) || (dir === docsRoot && entry.name === 'dist')) continue;
      yield* files(full);
    } else if (/\.(astro|css|ts|tsx|mjs)$/.test(entry.name)) yield full;
  }
}

const bad = [];
for await (const file of files(root)) {
  const text = await readFile(file, 'utf8');
  if (forbidden.test(text)) bad.push(path.relative(root, file));
}
if (bad.length) throw new Error(`Design system imports app code: ${bad.join(', ')}`);

const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
const exportsMap = pkg.exports;
const allowed = Object.keys(exportsMap).map((key) => {
  const pattern = key === '.' ? pkg.name : `${pkg.name}/${key.slice(2)}`;
  return new RegExp(`^${pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\\\*/g, '.+')}$`);
});
const docProblems = [];
for await (const file of walkDocs(docsRoot)) {
  const text = await readFile(file, 'utf8');
  for (const match of text.matchAll(/(?:from\s+|import\s*)['"]([^'"]+)['"]/g)) {
    const specifier = match[1];
    if (specifier === pkg.name || specifier.startsWith(`${pkg.name}/`)) {
      if (!allowed.some((pattern) => pattern.test(specifier))) {
        docProblems.push(`${path.relative(root, file)}: ${specifier}`);
      }
      continue;
    }
    if (specifier.startsWith('.')) {
      const resolved = path.resolve(path.dirname(file), specifier);
      if (resolved !== docsRoot && !resolved.startsWith(`${docsRoot}${path.sep}`)) {
        docProblems.push(`${path.relative(root, file)}: ${specifier} leaves docs/`);
      }
      continue;
    }
    if (/(^|\/)(components|hooks|lib|tokens)(\/|$)/.test(specifier)) {
      docProblems.push(`${path.relative(root, file)}: ${specifier} is not a public export`);
    }
  }
}
if (docProblems.length) throw new Error(`Docs may import only public exports:\n${docProblems.join('\n')}`);
console.log('Boundary check passed');

async function* walkDocs(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'dist' || entry.name === 'node_modules') continue;
      yield* walkDocs(full);
    } else if (/\.(css|ts|tsx|mjs)$/.test(entry.name)) yield full;
  }
}
