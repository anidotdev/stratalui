# Move manifest

Everything needed to lift `src/design-system` out of this repo is inside this folder,
apart from the site wiring listed under "Site side" below. No dependencies were added
or removed during this pre-flight.

## Versions declared in the repo

Root `package.json` specifiers, resolved in both `package-lock.json` and
`pnpm-lock.yaml`:

| Package | Specifier | Locked |
| --- | --- | --- |
| `react` | `^19.3.1` | `19.3.1` |
| `react-dom` | `^19.3.1` | `19.3.1` |
| `@astrojs/react` | `^4.4.2` | `4.4.2` |
| `tailwindcss` | `^3.4.19` (dev) | `3.4.19` |
| `clsx` | `^2.1.1` | `2.1.1` |
| `tailwind-merge` | `^3.7.1` | `3.7.1` |
| `class-variance-authority` | `^0.7.1` | `0.7.1` |
| `typescript` | not declared in root | `5.9.3`, transitive via Astro peers |

`src/design-system/package.json` declares `clsx`, `tailwind-merge` and
`class-variance-authority` as dependencies. React 19.3.1 and react-dom 19.3.1 are
runtime peers that the host supplies (this site uses `@astrojs/react` 4.4.2).
Typechecking the library needs `typescript` 5.9.3 and `@types/react` 19.3.3 /
`@types/react-dom` 19.3.0 as dev-only packages; they are not runtime dependencies.

## Inside the library

- 51 portable React components under `components/{ui,cards,ascii,terminal}`, each
  with its own CSS and `index.ts`; `index.ts` is the barrel, `registry.json` lists
  the 51 items for `scripts/add-component.mjs`.
- `lib/` (`cn`, ASCII helpers), `hooks/use-dialog.ts`, `hooks/use-ascii-frames.ts`.
- `tokens/index.css` imports `tailwind.css`, `fonts.css`, `tokens.css`, `base.css`;
  `tokens/animations.css` is imported separately by the site (see cascade below).
- `fonts/DepartureMono-Regular.woff2` and its SIL OFL license. `tokens/fonts.css`
  uses `url('../fonts/DepartureMono-Regular.woff2')`, so the asset is bundled by
  the host bundler rather than served from the site's `public/`.
- `tailwind-preset.mjs` (Tailwind 3 preset), `package.json`, `tsconfig.json`
  (`react-jsx`, bundler resolution, `allowImportingTsExtensions`), `env.d.ts`
  (`declare module '*.css'`), `README.md`.
- `scripts/check-css-order.mjs`, `scripts/check-boundaries.mjs`,
  `scripts/check-no-astro.mjs`, `scripts/add-component.mjs`. All resolve the DS
  root from their own file location, so they work from any cwd; `DS_ROOT` still
  overrides the root for the CSS-order check.

## Site side (update these paths when moving)

- `src/styles/global.css` imports `../design-system/tokens/index.css` first and
  `../design-system/tokens/animations.css` last, with five `src/app/styles/*.css`
  overrides in between. Preserve that order: the site styles intentionally
  override DS component CSS.
- `tailwind.config.mjs` imports `./src/design-system/tailwind-preset.mjs` and
  scans `./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}`. After the move, add the
  new library path to `content` or the utility classes used only by the library
  will stop being generated. There is no `@theme` block (Tailwind 3 preset).
- `postcss.config.mjs` supplies `tailwindcss` + `autoprefixer`; it is site-owned.
- `astro.config.mjs` maps `@ds` to `./src/design-system` and registers `react()`;
  `tsconfig.json` maps `@ds/*` to `src/design-system/*` and sets
  `jsx: "react-jsx"`, `jsxImportSource: "react"`.
- 14 site files import `@ds/...`; no DS file imports app code. `npm run ds:check`
  runs the moved boundary check.
- Geist Sans/Mono come from `@fontsource/geist-*` in `SiteLayout.astro` and
  `DesignLayout.astro`; they are site-owned fallbacks, not bundled DS assets.
- Root `scripts/verify-library.py` still compares against git object `51d29a7`
  and site `global.css`; `scripts/migrate-one.mjs` and `scripts/stage1.py` are
  historical site-migration helpers. These remain outside the library.

## Interactive behaviour

`Popover`, `Modal`, `CommandPalette`, `Tabs`, `Composer` and `Toast` own all
interactive behaviour. They accept controlled `open` / `onOpenChange` and also
work uncontrolled. `hooks/use-dialog.ts` backs dialogs; `hooks/use-ascii-frames.ts`
backs the animated ASCII components. Site code only wires props, functions and
`client:load` / `client:visible` directives.

DS-owned global contracts consumed across the boundary:

- `#toast-region` — created by `toast()` in `components/ui/toast/toast.tsx`;
  `toast()` and `ToastRegion` are exported from the barrel.
- `data-align` — written by `Popover`, read by `popover.css`.
- `data-tab-panel` — written by site markup in `pages/design.astro`, read by
  `Tabs`.
- `openDialog`, `registerDialog`, `bindDialog` in `hooks/use-dialog.ts` and
  `openCommandPalette` (alias of `openDialog`) in `command-palette.tsx`. These
  are module singletons: shipping two copies of the library makes registration
  and opening silently disagree.

## Verification

- `npm run build`: 31 pages.
- `node src/design-system/scripts/check-css-order.mjs`, `check-boundaries.mjs`,
  `check-no-astro.mjs`, `python3 scripts/verify-library.py`,
  `node node_modules/typescript/bin/tsc --noEmit`: all pass.
- At-rest and pseudo-element style capture: 18,609 / 18,609 identical to
  `baseline/pseudo/original-run1`, console issues 0.
- States: 752 forced, 27 interactions, 8 keyframes, 242 animated, zero diff.
- Behavior capture: zero diff against `baseline/behaviors/original1.json`.
- Isolated `/tmp/ds-test` with only react, react-dom, clsx, tailwind-merge,
  CVA, typescript and the two `@types/react*` packages installed:
  `tsc --noEmit -p tsconfig.json` exits 0.

## Known limits

- `command-palette.tsx` hardcodes `/models/...`, `/lessons/...`, `/papers/...`
  links from this site; replace them with consumer-provided items in a real
  extraction.
- `tokens/base.css` defines `.container`, `.section`, `.h1`–`.h3`, `.lead`,
  `.eyebrow`, `.sr-only`, `.skip-link`, which site markup uses.
- Component CSS import order is interchangeable (verified by reversal), but
  `tokens/index.css` is not: Tailwind base/utilities must stay first.
- `registry.json` lists only component-local files; a bare destination needs
  the shared `lib/`, `hooks/`, `tokens/` and `fonts/` copied too.
- `verify-library.py` normalises the old absolute `/fonts/...` URL to the new
  relative one before comparing against the original stylesheet.
