import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('..', import.meta.url));
const base = 'http://127.0.0.1:5190';
const dist = path.join(root, 'docs/dist/index.html');

if (!existsSync(dist)) throw new Error('docs/dist is missing. Run `npm run docs:build` first.');

const registry = JSON.parse(readFileSync(path.join(root, 'registry.json'), 'utf8')).items;
const props = JSON.parse(readFileSync(path.join(root, 'docs/generated/props.json'), 'utf8'));
const packageJson = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
const exportedNames = new Set(['index.ts', 'lib/ascii/ascii.ts'].flatMap((file) => {
  const text = readFileSync(path.join(root, file), 'utf8');
  return [
    ...[...text.matchAll(/export\s+(?:type\s+)?\{([^}]+)\}\s*from/g)]
      .flatMap((match) => match[1].split(',').map((part) => part.trim().split(/\s+as\s+/).pop())),
    ...[...text.matchAll(/export\s+(?:declare\s+)?(?:const|function|class|interface|type)\s+([A-Za-z_$][\w$]*)/g)]
      .map((match) => match[1]),
  ].filter((name) => name && /^[A-Za-z_$][\w$]*$/.test(name));
}));
const packageName = packageJson.name;
const packagePattern = packageName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const publicSpecifier = (specifier) => {
  if (specifier === packageName) return true;
  if (!specifier.startsWith(`${packageName}/`)) return false;
  const subpath = `./${specifier.slice(packageName.length + 1)}`;
  return Object.hasOwn(packageJson.exports, subpath)
    || Object.keys(packageJson.exports).some((key) => key.endsWith('/*') && subpath.startsWith(key.slice(0, -1)));
};
const pages = ['/', '/docs/introduction', '/docs/installation', '/docs/theming', '/components'];
const componentPaths = registry.map((item) => `/components/${item.name}`);
const knownPaths = new Set([...pages, ...componentPaths]);

const server = spawn(process.execPath, [
  'node_modules/vite/bin/vite.js', 'preview', '--config', 'docs/vite.config.ts',
  '--host', '127.0.0.1', '--port', '5190', '--strictPort', '--bypass-lock',
], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
let serverLog = '';
server.stdout.on('data', (chunk) => { serverLog += chunk; });
server.stderr.on('data', (chunk) => { serverLog += chunk; });

const failures = [];
const check = (ok, message) => { if (!ok) failures.push(message); };

async function waitForServer() {
  for (let attempt = 0; attempt < 100; attempt++) {
    try {
      if ((await fetch(base)).ok) return;
    } catch { /* server is still starting */ }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`Docs preview server did not start:\n${serverLog}`);
}

const titles = new Map(registry.map((item) => {
  const title = item.name.split('-').map((part) => part[0].toUpperCase() + part.slice(1)).join(' ');
  return [`/components/${item.name}`, title];
}));

let browser;
try {
  await waitForServer();
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const consoleIssues = [];
  const badResponses = [];
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning' || /warning:/i.test(message.text())) {
      consoleIssues.push(`${message.type()}: ${message.text()}`);
    }
  });
  page.on('pageerror', (error) => consoleIssues.push(`pageerror: ${error}`));
  page.on('response', (response) => {
    if (response.status() >= 400) badResponses.push(`${response.status()} ${response.url()}`);
  });

  for (const item of registry) {
    const example = path.join(root, `docs/examples/${item.name}/preview.tsx`);
    check(existsSync(example), `Missing example file: docs/examples/${item.name}/preview.tsx`);
    check((props[item.name] ?? []).length > 0, `Missing API rows for ${item.name}`);
    check(item.files.every((file) => existsSync(path.join(root, file))), `Missing registry files for ${item.name}`);
  }

  const links = new Set();
  for (const route of [...pages, ...componentPaths]) {
    await page.goto(`${base}${route}`, { waitUntil: 'domcontentloaded' });
    await page.locator('main h1').waitFor();
    const expected = titles.get(route);
    if (expected) {
      check((await page.locator('main h1').innerText()).trim() === expected, `Wrong title on ${route}`);
      for (const id of ['preview', 'installation', 'usage', 'examples', 'api-reference']) {
        check(await page.locator(`#${id}`).count() === 1, `Missing #${id} on ${route}`);
      }
      const rows = await page.locator('.docs-table tbody tr').count();
      check(rows === props[route.slice('/components/'.length)].length, `API table rows differ on ${route}: ${rows}`);
      check(await page.locator('.docs-preview-stage > *').count() > 0, `Empty preview on ${route}`);
      const installSection = page.locator('.docs-section:has(> #installation)');
      check((await installSection.textContent()).includes('add-component.mjs'), `Manual install missing on ${route}`);
    }
    for (const href of await page.locator('a[href]').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('href')))) {
      if (href.startsWith('/')) {
        links.add(href);
        const clean = href.split('#')[0] || '/';
        check(knownPaths.has(clean), `Broken internal link ${href} on ${route}`);
      } else if (href.startsWith('#') && href.length > 1) {
        const id = decodeURIComponent(href.slice(1));
        check(await page.evaluate((target) => Boolean(document.getElementById(target)), id),
          `Broken anchor ${href} on ${route}`);
      }
    }
    const currentNav = await page.locator('.docs-topnav [aria-current="page"]').count();
    check(route === '/' ? currentNav === 0 : currentNav === 1, `Top nav current mismatch on ${route}: ${currentNav}`);
    const snippets = await page.locator('pre code').evaluateAll((nodes) => nodes.map((node) => node.textContent ?? ''));
    for (const snippet of snippets) {
      const specifiers = new RegExp(`(?:import\\s+['"]|from\\s*['"])(${packagePattern}[^'"]*)['"]`, 'g');
      for (const statement of snippet.matchAll(specifiers)) {
        check(publicSpecifier(statement[1]), `Unknown package specifier ${statement[1]} on ${route}`);
      }
      const namedImports = new RegExp(`import\\s*\\{([^}]+)\\}\\s*from\\s*['"]${packagePattern}['"]`, 'g');
      for (const statement of snippet.matchAll(namedImports)) {
        for (const raw of statement[1].split(',')) {
          const name = raw.trim().replace(/^type\s+/, '').split(/\s+as\s+/)[0];
          if (name) check(exportedNames.has(name), `Unknown root export ${name} in code on ${route}`);
        }
      }
    }
    if (route === '/components/composer') {
      check(await page.locator('.docs-deprecated').count() > 0, 'Missing deprecation marker for composer.suggestions');
    }
  }

  await page.goto(`${base}/components/button`, { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Copy page' }).click();
  await page.locator('#toast-region').waitFor({ state: 'visible', timeout: 5000 });
  check(await page.locator('#toast-region').isVisible(), 'Copy page did not show a toast');

  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: () => Promise.reject(new Error('blocked')) },
    });
    document.execCommand = () => false;
  });
  await page.getByRole('button', { name: 'Copy page' }).click();
  await page.getByText('copy failed').waitFor({ timeout: 5000 });
  check(await page.getByText('copy failed').count() > 0, 'Failed copy did not warn');

  await page.keyboard.press('Control+k');
  check(await page.locator('dialog#docs-search[open]').count() === 1, 'Ctrl+K did not open search');
  await page.locator('dialog#docs-search .palette-input').fill('button');
  const searchMatches = await page.locator('dialog#docs-search .menu-item:visible').allTextContents();
  check(searchMatches.some((text) => text.includes('Button')), `Search did not find Button: ${searchMatches.join(', ')}`);
  await page.keyboard.press('Escape');

  await page.getByRole('tab', { name: 'Code' }).click();
  check(await page.locator('.docs-code-panel .docs-code').first().isVisible(), 'Code tab did not show source');
  await page.getByRole('tab', { name: 'Preview' }).click();
  check(await page.locator('.docs-preview-stage').first().isVisible(), 'Preview tab did not show the example');
  await page.getByRole('tab', { name: 'Manual' }).click();
  check(await page.locator('.docs-file-list li').first().isVisible(), 'Manual install tab did not show files');

  await page.getByRole('button', { name: 'Next: Button Group' }).click();
  check((await page.locator('main h1').innerText()).trim() === 'Button Group', 'Next arrow did not navigate');

  for (const width of [360, 768, 1024, 1280, 1536]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ['/', '/components', '/components/button', '/components/ascii-table', '/components/terminal-window']) {
      await page.goto(`${base}${route}`, { waitUntil: 'domcontentloaded' });
      await page.locator('main h1').waitFor();
      const metrics = await page.evaluate(() => {
        const visible = (node) => {
          const rect = node.getBoundingClientRect();
          const style = getComputedStyle(node);
          return rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden'
            && style.display !== 'none' && !node.closest('[hidden], dialog:not([open])');
        };
        const smallTargets = [...document.querySelectorAll('a, button')]
          .filter(visible)
          .filter((node) => !node.classList.contains('skip-link') && !node.closest('.menu'))
          .filter((node) => {
            const rect = node.getBoundingClientRect();
            return rect.height < 40 && rect.width < 40;
          })
          .map((node) => `${node.tagName}.${node.className} "${node.textContent.trim().slice(0, 24)}" ${Math.round(node.getBoundingClientRect().height)}px`);
        return {
          pageWidth: document.documentElement.scrollWidth,
          viewport: window.innerWidth,
          toc: getComputedStyle(document.querySelector('.docs-toc')).display,
          smallTargets,
          codeOverflow: [...document.querySelectorAll('.docs-code')].every((node) => ['auto', 'scroll'].includes(getComputedStyle(node).overflowX)),
          tableOverflow: [...document.querySelectorAll('.docs-table-scroll')].every((node) => ['auto', 'scroll'].includes(getComputedStyle(node).overflowX)),
        };
      });
      check(metrics.pageWidth <= metrics.viewport + 1,
        `Horizontal page scroll at ${width}px on ${route}: ${metrics.pageWidth}>${metrics.viewport}`);
      check(metrics.toc === (width < 1024 ? 'none' : 'block'), `TOC visibility wrong at ${width}px: ${metrics.toc}`);
      check(metrics.codeOverflow, `Code block cannot scroll at ${width}px on ${route}`);
      check(metrics.tableOverflow, `Props table cannot scroll at ${width}px on ${route}`);
      for (const target of metrics.smallTargets) failures.push(`Small tap target at ${width}px on ${route}: ${target}`);
    }
  }

  await page.setViewportSize({ width: 360, height: 900 });
  await page.goto(`${base}/components/button`, { waitUntil: 'domcontentloaded' });
  await page.locator('.docs-menu-button').click();
  check(await page.locator('dialog#docs-nav-sheet[open]').count() === 1, 'Mobile sheet did not open');
  check(await page.evaluate(() => Boolean(document.activeElement?.closest('dialog#docs-nav-sheet'))),
    'Mobile sheet did not trap initial focus');
  await page.keyboard.press('Escape');
  check(await page.locator('dialog#docs-nav-sheet[open]').count() === 0, 'Escape did not close the mobile sheet');
  await page.locator('.docs-menu-button').click();
  await page.mouse.click(355, 450);
  check(await page.locator('dialog#docs-nav-sheet[open]').count() === 0, 'Outside click did not close the mobile sheet');

  check(badResponses.length === 0, `Failed requests: ${badResponses.join(' | ')}`);
  check(consoleIssues.length === 0, `Console errors or React warnings: ${consoleIssues.join(' | ')}`);

  if (failures.length) {
    console.error(`Docs check failed (${failures.length}):\n- ${failures.join('\n- ')}`);
    process.exitCode = 1;
  } else {
    console.log(`Docs check passed: ${pages.length + componentPaths.length} routes, ${links.size} internal links, ${registry.length} API tables`);
  }
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await browser?.close();
  server.kill();
}
