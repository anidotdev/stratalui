import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const packed = spawnSync('npm', ['pack', '--dry-run', '--json'], { cwd: root, encoding: 'utf8' });
if (packed.status !== 0) throw new Error(`npm pack --dry-run failed:\n${packed.stderr || packed.stdout}`);

const result = Object.values(JSON.parse(packed.stdout))[0];
const files = result.files.map((file) => file.path.replace(/^\.\//, ''));
const shipped = new Set(files);
const problems = [];

const forbidden = [
  ['playground', (file) => file.startsWith('playground/')],
  ['scripts', (file) => file.startsWith('scripts/')],
  ['docs', (file) => file.startsWith('docs/')],
  ['baseline', (file) => file.startsWith('baseline/')],
  ['node_modules', (file) => file.split('/').includes('node_modules')],
  ['.env', (file) => file.split('/').some((part) => part === '.env' || part.startsWith('.env.'))],
  ['tests', (file) => file.split('/').some((part) => ['test', 'tests', '__tests__'].includes(part)
    || /\.(?:test|spec)\.[^.]+$/.test(part))],
  ['tmp', (file) => file.split('/').some((part) => part === 'tmp' || part.startsWith('tmp-')
    || part.endsWith('.tmp') || /^\..+\.swp$/.test(part))],
];
for (const file of files) {
  for (const [label, isForbidden] of forbidden) {
    if (isForbidden(file)) problems.push(`Unexpected ${label} file: ${file}`);
  }
}

const { exports: entries } = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
for (const [specifier, target] of Object.entries(entries)) {
  const file = String(target).replace(/^\.\//, '');
  if (!file.includes('*')) {
    if (!shipped.has(file)) problems.push(`Export ${specifier} points to missing file: ${file}`);
    continue;
  }
  const pattern = new RegExp(`^${escape(file).replace(/\\\*/g, '(.+)')}$`);
  if (!files.some((shippedFile) => pattern.test(shippedFile))) {
    problems.push(`Export ${specifier} has no matching file: ${target}`);
  }
}

const documented = [
  'index.ts',
  'components/ui/button/index.ts',
  'hooks/use-dialog.ts',
  'lib/cn.ts',
  'tokens/index.css',
  'tokens/animations.css',
  'fonts/DepartureMono-Regular.woff2',
  'tailwind-preset.mjs',
  'registry.json',
  'package.json',
];
for (const file of documented) {
  if (!shipped.has(file)) problems.push(`Documented path missing from tarball: ${file}`);
}

console.log(`Tarball: ${result.filename} — ${result.size} bytes, ${files.length} files`);
if (problems.length) {
  console.error(`check-exports failed (${problems.length} problems):`);
  for (const problem of problems) console.error(`- ${problem}`);
  process.exit(1);
}
console.log(`Exports verified: ${Object.keys(entries).length} entries resolve in the tarball`);
