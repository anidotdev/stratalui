import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = process.env.DS_ROOT ? path.resolve(process.env.DS_ROOT) : fileURLToPath(new URL('..', import.meta.url));
const registry = JSON.parse(await readFile(path.join(root, 'registry.json'), 'utf8'));
const cssFiles = new Map();
const sourceClasses = new Map();
const firstClasses = new Map();
for (const item of registry.items) {
  const css = item.files.filter((f) => f.endsWith('.css'));
  const src = item.files.filter((f) => !f.endsWith('.css'));
  for (const f of css) cssFiles.set(f, item.name);
  const cssTexts = await Promise.all(css.map(async (f) => { try { return await readFile(path.join(root, f), 'utf8'); } catch { return ''; } }));
  const selectors = cssTexts.join('\n').match(/[^{}]+(?=\{)/g)?.map((s) => s.replace(/\/\*[\s\S]*?\*\//g, '').trim().split('\n').pop().trim()) ?? [];
  const first = new Set();
  for (const s of selectors) {
    if (!s || s.startsWith('@') || s.startsWith('from')) continue;
    const c = s.split(/[\s>+~:\[(]/).find((x) => x.startsWith('.'));
    if (c) first.add(c.slice(1));
  }
  firstClasses.set(item.name, first);
  const set = new Set([item.name]);
  for (const f of src) {
    let text = '';
    try { text = await readFile(path.join(root, f), 'utf8'); } catch { continue; }
    for (const m of text.matchAll(/['"`]([a-z][\w-]*)['"`]/g)) {
      const token = m[1];
      if (selectors.some((s) => s.includes(`.${token}`)) || first.has(token)) set.add(token);
    }
  }
  sourceClasses.set(item.name, set);
}
const variantsByOwner = new Map();
for (const item of registry.items) {
  const set = new Set();
  for (const file of item.files.filter((f) => f.includes('.variants.'))) {
    let text = '';
    try { text = await readFile(path.join(root, file), 'utf8'); } catch { continue; }
    for (const m of text.matchAll(/['"]([a-z][\w-]*)['"]/g)) {
      if (sourceClasses.get(item.name)?.has(m[1])) set.add(m[1]);
    }
  }
  variantsByOwner.set(item.name, set);
}
const candidates = new Map();
for (const [component, classes] of sourceClasses) {
  for (const cls of classes) {
    if (!candidates.has(cls)) candidates.set(cls, new Set());
    candidates.get(cls).add(component);
  }
}
const owners = new Map();
for (const [cls, set] of candidates) {
  const exact = [...set].filter((c) => c === cls || cls.startsWith(`${c}-`) || c.startsWith(`${cls}-`));
  const anchored = [...set].filter((c) => firstClasses.get(c)?.has(cls));
  const pool = exact.length ? exact : anchored.length ? anchored : [...set];
  owners.set(cls, pool.sort((a, b) => a.length - b.length)[0]);
}
function splitSelectors(selector) {
  const out = []; let depth = 0; let start = 0;
  for (let i = 0; i < selector.length; i += 1) {
    const ch = selector[i];
    if (ch === '(' || ch === '[') depth += 1;
    if (ch === ')' || ch === ']') depth -= 1;
    if (ch === ',' && depth === 0) { out.push(selector.slice(start, i).trim()); start = i + 1; }
  }
  out.push(selector.slice(start).trim());
  return out.filter(Boolean);
}
function parseRules(css) {
  const rules = [];
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@keyframes[^{]*\{(?:[^{}]|\{[^{}]*\})*\}/g, '');
  let i = 0;
  while (i < clean.length) {
    const open = clean.indexOf('{', i); if (open < 0) break;
    let depth = 1; let close = open + 1;
    while (close < clean.length && depth) { if (clean[close] === '{') depth += 1; if (clean[close] === '}') depth -= 1; close += 1; }
    const selector = clean.slice(i, open).trim(); const body = clean.slice(open + 1, close - 1); i = close;
    if (!selector) continue;
    if (selector.startsWith('@')) { rules.push(...parseRules(body)); continue; }
    if (/[{}]/.test(body)) continue;
    const declarations = new Map();
    for (const decl of body.split(';')) { const colon = decl.indexOf(':'); if (colon < 0) continue; const prop = decl.slice(0, colon).trim(); if (prop) declarations.set(prop, decl.slice(colon + 1).trim()); }
    for (const sel of splitSelectors(selector)) rules.push({ selector: sel, declarations });
  }
  return rules;
}
function specificity(selector) {
  let clean = selector.replace(/::[\w-]+(?:\([^)]*\))?/g, '').replace(/:where\([^)]*\)/g, '');
  clean = clean.replace(/:(?:is|not)\(([^)]*)\)/g, '$1');
  const ids = (clean.match(/#[\w-]+/g) ?? []).length;
  const classes = (clean.match(/\.[\w-]+|\[[^\]]+\]|:(?:hover|focus|focus-visible|active|disabled|checked|selected|first-child|last-child)\b/g) ?? []).length;
  const elements = (clean.match(/(?:^|[\s>+~])([a-z][\w-]*)/gi) ?? []).length;
  return [ids, classes, elements];
}
function states(selector) {
  const out = new Set();
  for (const m of selector.matchAll(/:(hover|focus|focus-visible|active|disabled|checked|selected)\b|\[(aria-[^\]=]+)[^\]]*\]|\.(is-[\w-]+)/g)) out.add(m[1] ?? m[2] ?? m[3]);
  return [...out].sort();
}
function lastCompound(selector) {
  return selector.split(/[\s>+~]+/).filter(Boolean).pop() ?? '';
}
const shorthand = {
  margin: ['margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'margin-block', 'margin-inline'],
  padding: ['padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'padding-block', 'padding-inline'],
  border: ['border-color', 'border-width', 'border-style', 'border-radius', 'border-top-color', 'border-bottom-color', 'border-top-left-radius'],
  'border-color': ['border-top-color', 'border-right-color', 'border-bottom-color', 'border-left-color'],
  'border-radius': ['border-top-left-radius', 'border-top-right-radius', 'border-bottom-left-radius', 'border-bottom-right-radius'],
  background: ['background-color', 'background-image'],
  font: ['font-family', 'font-size', 'font-weight', 'line-height'],
};
function overlaps(a, b) {
  for (const p of a) for (const q of b) {
    if (p === q || shorthand[p]?.includes(q) || shorthand[q]?.includes(p)) return true;
  }
  return false;
}
const cmp = (a, b) => { for (let i = 0; i < 3; i += 1) if (a[i] !== b[i]) return a[i] > b[i] ? 1 : -1; return 0; };
const rules = [];
for (const [file, component] of cssFiles) {
  for (const r of parseRules(await readFile(path.join(root, file), 'utf8'))) {
    const classes = [...r.selector.matchAll(/\.([A-Za-z][\w-]*)/g)].map((m) => m[1]);
    rules.push({ ...r, file, component, classes, spec: specificity(r.selector), state: states(r.selector), last: [...lastCompound(r.selector).matchAll(/\.([A-Za-z][\w-]*)/g)].map((m) => m[1]) });
  }
}
function targetsClass(rule, cls, owner) {
  return rule.last.some((candidate) =>
    candidate === cls
    || (variantsByOwner.get(owner)?.has(candidate)
      && (candidate.startsWith(`${cls}-`) || cls.startsWith(`${candidate}-`))),
  );
}
const violations = [];
for (const rule of rules) {
  const anchors = rule.classes.filter((c) => owners.get(c) === rule.component);
  const foreignClasses = [...new Set(rule.classes.filter((c) => owners.has(c) && owners.get(c) !== rule.component))];
  if (!anchors.length || !foreignClasses.length) continue;
  for (const foreignClass of foreignClasses) {
    const foreignOwner = owners.get(foreignClass);
    const children = rules.filter((r) => r.component === foreignOwner && targetsClass(r, foreignClass, foreignOwner) && overlaps([...rule.declarations.keys()], [...r.declarations.keys()]));
    for (const child of children) {
      const candidates = rules.filter((r) =>
        r.component === rule.component
        && r.classes.includes(foreignClass)
        && r.classes.some((c) => owners.get(c) === rule.component)
        && r.state.every((state) => child.state.includes(state))
        && overlaps([...r.declarations.keys()], [...rule.declarations.keys()]),
      );
      if (!candidates.length) continue;
      const best = candidates.reduce((winner, candidate) => cmp(candidate.spec, winner.spec) > 0 ? candidate : winner);
      if (cmp(best.spec, child.spec) <= 0) {
        violations.push({ component: rule.component, selector: best.selector, foreignClass, child: child.selector, childComponent: child.component, ruleSpec: best.spec.join(','), childSpec: child.spec.join(',') });
      }
    }
  }
}
const unique = [...new Map(violations.map((v) => [JSON.stringify(v), v])).values()];
if (unique.length) {
  console.log(JSON.stringify({ count: unique.length, violations: unique }, null, 2));
  process.exitCode = 1;
} else {
  console.log('CSS order check passed');
}
