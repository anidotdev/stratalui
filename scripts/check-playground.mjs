import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('..', import.meta.url));
const port = 5188;
const url = `http://127.0.0.1:${port}/`;
const server = spawn(process.execPath, [
  'node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', String(port), '--strictPort', '--bypass-lock',
], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
let serverLog = '';
server.stdout.on('data', (chunk) => { serverLog += chunk; });
server.stderr.on('data', (chunk) => { serverLog += chunk; });

const failures = [];
const check = (ok, message) => { if (!ok) failures.push(message); };

async function waitForServer() {
  for (let attempt = 0; attempt < 100; attempt++) {
    try {
      if ((await fetch(url)).ok) return;
    } catch { /* server is still starting */ }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`Playground server did not start:\n${serverLog}`);
}

let browser;
try {
  await waitForServer();
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const consoleIssues = [];
  page.on('console', (message) => {
    if (message.type() === 'error' || /warning:/i.test(message.text())) consoleIssues.push(message.text());
  });
  page.on('pageerror', (error) => consoleIssues.push(String(error)));
  await page.goto(url, { waitUntil: 'networkidle' });

  const sections = await page.locator('main section h2').allTextContents();
  check(sections.length >= 7, `Expected every playground section, found ${sections.length}`);

  const countButton = page.locator('.btn', { hasText: 'with count' }).first();
  const badge = countButton.locator('.count-badge');
  const before = (await badge.innerText()).trim();
  await countButton.click();
  const after = (await badge.innerText()).trim();
  check(before !== after && Number(after) === Number(before) + 1, `Count badge did not increment: ${before} -> ${after}`);

  const popovers = page.locator('.composer .popover');
  check(await popovers.count() === 2, `Expected two composer selectors, found ${await popovers.count()}`);
  for (const [index, expected] of [[0, 'paper'], [1, 'papers only']]) {
    const popover = popovers.nth(index);
    const chip = popover.locator('.dropdown-chip');
    const panel = popover.locator('.popover-panel');
    await chip.click();
    check(await panel.evaluate((el) => !el.hidden), `Composer selector ${index} did not open`);
    await popover.locator('button.menu-item').last().click();
    check((await chip.innerText()).trim() === expected, `Composer selector ${index} label stayed "${await chip.innerText()}"`);
    check(await popover.locator('button.menu-item.is-active[aria-current="true"]').count() === 1,
      `Composer selector ${index} did not mark its selected item`);
    check(await panel.evaluate((el) => el.hidden), `Composer selector ${index} did not close`);
    check(await page.evaluate(() => document.activeElement?.classList.contains('dropdown-chip')),
      `Composer selector ${index} did not return focus to its trigger`);
  }

  const requestChip = popovers.first().locator('.dropdown-chip');
  await requestChip.focus();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  check((await requestChip.innerText()).trim() === 'lesson', 'Keyboard selection did not change the chip label');
  await requestChip.click();
  await page.keyboard.press('Escape');
  check(await popovers.first().locator('.popover-panel').evaluate((el) => el.hidden), 'Escape did not close the menu');
  check(await page.evaluate(() => document.activeElement?.classList.contains('dropdown-chip')), 'Escape did not restore trigger focus');

  const composerOutline = await page.locator('.composer-input').evaluate((el) => {
    el.focus();
    const style = getComputedStyle(el);
    return { style: style.outlineStyle, width: style.outlineWidth };
  });
  check(composerOutline.style === 'none' || composerOutline.width === '0px',
    `Focused composer input has a visible outline: ${JSON.stringify(composerOutline)}`);

  await page.getByRole('button', { name: 'open command palette' }).click();
  const paletteInput = page.locator('dialog[open] .palette-input');
  check(await paletteInput.count() === 1, 'Command palette did not open');
  const paletteOutline = await paletteInput.evaluate((el) => {
    el.focus();
    const style = getComputedStyle(el);
    return { style: style.outlineStyle, width: style.outlineWidth };
  });
  check(paletteOutline.style === 'none' || paletteOutline.width === '0px',
    `Focused palette input has a visible outline: ${JSON.stringify(paletteOutline)}`);

  await page.evaluate(() => { location.hash = ''; });
  await paletteInput.fill('jump');
  const filtered = await page.evaluate(() => ({
    items: [...document.querySelectorAll('dialog[open] .palette-results .menu-item')]
      .filter((item) => !item.closest('[hidden]'))
      .map((item) => item.textContent.trim()),
    groups: [...document.querySelectorAll('dialog[open] .palette-results .palette-group:not([data-empty])')]
      .filter((group) => !group.hidden)
      .map((group) => group.querySelector('.menu-label')?.textContent.trim()),
    active: document.querySelector('dialog[open] .palette-results .menu-item.is-active')?.textContent.trim(),
  }));
  check(filtered.items.join('|') === 'go to buttons|go to cards', `Filter returned: ${filtered.items.join(', ')}`);
  check(filtered.groups.join(',') === 'navigation', `Filter left groups: ${filtered.groups.join(', ')}`);
  check(filtered.active === 'go to buttons', `First match was not active: ${filtered.active}`);
  await paletteInput.press('Enter');
  check(await page.evaluate(() => location.hash) === '#cmd-buttons', 'Enter did not run the first match');

  await paletteInput.focus();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Home');
  await page.keyboard.press('End');
  const keyboardActive = await page.evaluate(() => document.activeElement?.textContent.trim());
  check(keyboardActive === 'go to cards', `Arrow/Home/End left the wrong item active: ${keyboardActive}`);

  await paletteInput.fill('no-such-command');
  const empty = await page.evaluate(() => ({
    items: [...document.querySelectorAll('dialog[open] .palette-results .menu-item')]
      .filter((item) => !item.closest('[hidden]')).length,
    groups: [...document.querySelectorAll('dialog[open] .palette-results .palette-group:not([data-empty])')]
      .filter((group) => !group.hidden).length,
    text: document.querySelector('dialog[open] .palette-results [data-empty]:not([hidden])')?.textContent.trim(),
  }));
  check(empty.items === 0 && empty.groups === 0, 'Empty query left items or groups visible');
  check(empty.text === 'no results', `Empty state missing: ${empty.text}`);
  await page.keyboard.press('Escape');

  await page.getByRole('button', { name: 'open command palette' }).click();
  await page.waitForFunction(() => document.querySelector('dialog[open] .palette-input')?.value === '', null, { timeout: 1000 })
    .catch(() => {});
  check(await page.locator('dialog[open] .palette-input').inputValue() === '', 'Palette query did not reset on open');
  await page.keyboard.press('Escape');

  await page.getByRole('button', { name: 'open modal' }).click();
  check(await page.locator('dialog#pg-modal[open]').count() === 1, 'Modal stopped opening after palette filtering');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'fire toast' }).click();
  check(await page.locator('#toast-region').isVisible(), 'Toast stopped working after palette filtering');
  await page.locator('.composer-input').fill('still works');
  check(await page.locator('.composer-input').inputValue() === 'still works', 'Composer stopped accepting input');

  const dom = await page.evaluate(() => {
    const visible = (el) => {
      const rect = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      return rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden'
        && style.display !== 'none' && !el.closest('[hidden], dialog:not([open])');
    };
    const clipped = [...document.querySelectorAll('button, .chip, .menu-item, .stat-label, .count-badge')]
      .filter(visible)
      .filter((el) => el.scrollWidth > el.clientWidth)
      .map((el) => `${el.className || el.tagName} "${el.textContent.trim().slice(0, 30)}" ${el.scrollWidth}>${el.clientWidth}`);
    const overlaps = [...document.querySelectorAll('.btn-group, .composer-bar, .row')].flatMap((group) => {
      const children = [...group.children].filter(visible);
      const found = [];
      for (let i = 1; i < children.length; i++) {
        const a = children[i - 1].getBoundingClientRect();
        const b = children[i].getBoundingClientRect();
        const x = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (x > 2 && y > Math.min(a.height, b.height) / 2) {
          found.push(`${group.className}: "${children[i - 1].textContent.trim().slice(0, 20)}" / "${children[i].textContent.trim().slice(0, 20)}" overlap ${Math.round(x)}px`);
        }
      }
      return found;
    });
    const chips = [...document.querySelectorAll('.chip')].filter(visible).map((chip) => ({
      text: chip.textContent.trim(),
      icons: [...chip.querySelectorAll('svg')].map((svg) => svg.innerHTML.trim()),
    }));
    return {
      clipped,
      overlaps,
      duplicateIcons: chips.filter((chip) => new Set(chip.icons).size !== chip.icons.length).map((chip) => chip.text),
      chevronCounts: chips.filter((chip) => chip.icons.filter((icon) => icon.includes('m6 9 6 6 6-6')).length !== 1)
        .map((chip) => `${chip.text}: ${chip.icons.filter((icon) => icon.includes('m6 9 6 6 6-6')).length} chevrons`),
      composerHasGhost: Boolean(document.querySelector('.composer .composer-ghost, .composer .ghost-typed')),
      composerHint: document.querySelector('.composer')?.textContent.includes('tab to accept') ?? false,
    };
  });
  for (const clipped of dom.clipped) failures.push(`Clipped text: ${clipped}`);
  for (const overlap of dom.overlaps) failures.push(`Overlapping controls: ${overlap}`);
  for (const chip of dom.duplicateIcons) failures.push(`Duplicate icon in chip "${chip}"`);
  for (const chip of dom.chevronCounts) failures.push(`Wrong chevron count in chip ${chip}`);
  check(!dom.composerHasGhost, 'Composer still renders a ghost/autocomplete layer');
  check(!dom.composerHint, 'Composer still shows the "tab to accept" hint');

  const composerCss = readFileSync(path.join(root, 'components/ui/composer/composer.css'), 'utf8');
  check(!/composer-ghost|ghost-typed/.test(composerCss), 'Composer CSS still contains ghost styles');

  check(consoleIssues.length === 0, `Console errors or React warnings: ${consoleIssues.join(' | ')}`);

  if (failures.length) {
    console.error(`Playground check failed (${failures.length}):\n- ${failures.join('\n- ')}`);
    process.exitCode = 1;
  } else {
    console.log(`Playground check passed: ${sections.length} sections, ${await page.locator('.chip').count()} chips, all interactions clean`);
  }
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await browser?.close();
  server.kill();
}
