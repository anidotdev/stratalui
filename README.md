# @anidotdev/stratalui

Source-only React component library with its own CSS and ASCII art. Bundlers compile the
TypeScript entry points; there is no prebuilt `dist/`.

## Install

```sh
npm install @anidotdev/stratalui react@^19.3.1 react-dom@^19.3.1 tailwindcss@^3.4.19 clsx@^2.1.1 tailwind-merge@^3.7.1 class-variance-authority@^0.7.1
```

Peer dependencies: `react` and `react-dom` `^19.3.1`, `tailwindcss` `^3.4.19`, `clsx` `^2.1.1`,
`tailwind-merge` `^3.7.1` and `class-variance-authority` `^0.7.1`. Tailwind is required because
`tokens/tailwind.css` contains `@tailwind` directives and the component classes are Tailwind-based.

## Import styles once

```tsx
import '@anidotdev/stratalui/tokens/index.css'; // Tailwind layers, fonts, tokens and base styles
import '@anidotdev/stratalui/tokens/animations.css'; // reduced-motion rules
```

`tokens/index.css` pulls in `fonts.css` and the bundled Departure Mono file from `fonts/`, so no
`public/` copy is needed. Do not import `fonts.css`, `base.css` or `tokens.css` separately.
`Geist Sans`/`Geist Mono` in the token stacks are optional host-provided fallbacks. Individual
files are exported as `@anidotdev/stratalui/tokens/*` and `@anidotdev/stratalui/fonts/*` if a host needs one directly.

## Astro and Vite

Dedupe React, keep the package in SSR bundling, and exclude it from prebundling so its TypeScript
and CSS are processed by the host:

```ts
// astro.config.mjs: pass this object as `vite`; vite.config.ts: export defineConfig(vite)
const vite = {
  resolve: { dedupe: ['react', 'react-dom'] },
  ssr: { noExternal: ['@anidotdev/stratalui'] },
  optimizeDeps: {
    exclude: ['@anidotdev/stratalui'],
    include: [
      'react',
      'react-dom',
      'react-dom/client',
      'react/jsx-runtime',
      'react/jsx-dev-runtime',
      'clsx',
      'tailwind-merge',
      'class-variance-authority',
    ],
  },
};
```

Next.js needs `transpilePackages: ['@anidotdev/stratalui']` in `next.config.*`.

## Tailwind content

Tailwind 3 uses the preset and scans the package source:

```js
import preset from '@anidotdev/stratalui/tailwind-preset';

export default {
  presets: [preset],
  content: [
    './src/**/*.{ts,tsx}',
    './node_modules/@anidotdev/stratalui/{index.ts,components/**/*.{ts,tsx},hooks/**/*.ts,lib/**/*.ts}',
  ],
};
```

Tailwind 4 does not use the JS preset; add a source instead:

```css
@import "tailwindcss";
@source "../node_modules/@anidotdev/stratalui/**/*.{ts,tsx}";
```

## Import components

```tsx
import { Button, AsciiRain, toast, openDialog, openCommandPalette } from '@anidotdev/stratalui';
import ButtonDeep from '@anidotdev/stratalui/components/ui/button';
import { openDialog as openDialogHook } from '@anidotdev/stratalui/hooks/use-dialog';
import { cn } from '@anidotdev/stratalui/lib/cn';
```

## Global contracts

- `toast(title, note?)` creates `#toast-region` in `document.body` on first call; no host markup
  is needed. `ToastRegion` renders the toasts into that region.
- `Modal` and `CommandPalette` register by `id` through `hooks/use-dialog.ts`. Mount them, then call
  `openDialog(id)` or `openCommandPalette(id)` from app code. Bind Ctrl/Cmd+K in the host if wanted.
- `CommandPalette` takes its children from the consumer and filters them by label, group and
  `MenuItem` keywords. Use `query`/`onQueryChange` or `filter` to control matching.
- `Tabs` matches panels by `data-tab-panel`; without it, panels are matched in DOM order.
- Dialog registration and toasts are module singletons, so ship one copy of the library.

## Source-only note

Vite, Astro and other bundlers that transpile dependencies compile the shipped `.ts`/`.tsx` files
directly. Next.js needs `transpilePackages`; hosts that exclude dependencies from transpilation
will see raw TypeScript. TypeScript hosts should also declare `*.css` imports (`vite/client` does).

## Versioning

Before 1.0, minor releases may contain breaking changes. Pin an exact version until 1.0.

## NOTICE

Departure Mono © 2022–2024 Helena Zhang (helenazhang.com), licensed under SIL Open Font License 1.1.
The full license is in `fonts/LICENSE-DepartureMono.txt`.

## Playground and checks

```sh
npm run dev           # Vite playground at playground/
npm run build         # production playground build
npm run typecheck     # tsc --noEmit
npm run check:css-order
npm run check:boundaries
npm run check:no-astro
npm run verify-library
npm run check:exports  # npm pack --dry-run: exports and tarball contents
npm run check:playground  # Playwright DOM/interaction regression check
```

`Composer`'s `suggestions` prop is deprecated and ignored; the composer has no autocomplete.
`SelectChip` provides controlled (`value`, `onValueChange`) and uncontrolled (`defaultValue`) chip
menus. The playground imports only `@anidotdev/stratalui` entry points and renders every demo group from them.
