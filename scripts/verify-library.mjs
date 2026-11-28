import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const files = JSON.parse(readFileSync(path.join(root, 'registry.json'), 'utf8')).items.flatMap((item) => item.files);
const required = [...files, 'index.ts', 'tokens/index.css', 'fonts/DepartureMono-Regular.woff2', 'tailwind-preset.mjs'];
const missing = required.filter((file) => !existsSync(path.join(root, file)));
if (missing.length) throw new Error(`Missing library files: ${missing.join(', ')}`);
console.log(`Library verified: ${required.length} files present`);
