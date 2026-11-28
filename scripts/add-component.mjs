import { copyFile, mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const name = process.argv[2];
if (!name) throw new Error('Usage: node src/design-system/scripts/add-component.mjs <component> [destination]');
const repo = fileURLToPath(new URL('..', import.meta.url));
const dest = path.resolve(process.argv[3] ?? '.');
const registry = JSON.parse(await readFile(path.join(repo, 'registry.json'), 'utf8'));
const byName = new Map(registry.items.map((item) => [item.name, item]));
const seen = new Set();

async function add(itemName) {
  if (seen.has(itemName)) return;
  const item = byName.get(itemName);
  if (!item) throw new Error(`Unknown component: ${itemName}`);
  seen.add(itemName);
  for (const dep of item.registryDependencies ?? []) await add(dep);
  for (const file of item.files) {
    const target = path.join(dest, 'src/design-system', file);
    await mkdir(path.dirname(target), { recursive: true });
    await copyFile(path.join(repo, file), target);
  }
}

await add(name);
console.log(`Copied ${[...seen].join(', ')}`);
