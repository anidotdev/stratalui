# stratalui

Standalone React component library with its own CSS. Source-only: a host bundler compiles the
TypeScript entry points.

## Install and wire up

```sh
npm install
```

The host supplies the peers: `react`, `react-dom`, `tailwindcss` (v3), `clsx`, `tailwind-merge`
and `class-variance-authority`. Import tokens once, before component CSS can load:

```tsx
import 'stratalui/tokens/index.css';
import 'stratalui/tokens/animations.css'; // reduced-motion rules
```

`tokens/index.css` also loads the bundled Departure Mono font from `fonts/` through a relative
URL, so no `public/` copy is needed. `Geist Sans`/`Geist Mono` in the token stacks are optional
host-provided fallbacks.

Tailwind 3 needs the preset and the package in `content` so its classes survive scanning:

```js
import preset from 'stratalui/tailwind-preset';
export default {
  presets: [preset],
  content: ['./src/**/*.{ts,tsx}', './node_modules/stratalui/{index.ts,components/**/*.{ts,tsx},hooks/**/*.ts,lib/**/*.ts}'],
};
```

## Import components

```tsx
import { Button, AsciiRain, toast } from 'stratalui';
import ButtonDeep from 'stratalui/components/ui/button';
import { openDialog } from 'stratalui/hooks/use-dialog';
import { cn } from 'stratalui/lib/cn';
```

## Global contracts

- `toast()` creates `#toast-region` in `document.body` on first call; no host markup is needed.
- `Modal` and `CommandPalette` register with `hooks/use-dialog.ts`; `openDialog(id)` and
  `openCommandPalette(id)` open a mounted, uncontrolled dialog. Bind Ctrl/Cmd+K in the host.
- `Tabs` matches panels by `data-tab-panel`; without it, panels are matched in DOM order.
- `CommandPalette` filters children by label, group and `MenuItem` keywords; use `query`/`onQueryChange`
  or `filter` to control matching.
- Dialog registration and toasts are module singletons — ship one copy of the library.

## Playground and checks

```sh
npm run dev           # Vite playground at playground/
npm run build         # production playground build
npm run typecheck     # tsc --noEmit
npm run check:css-order
npm run check:boundaries
npm run check:no-astro
npm run verify-library
npm run check:playground  # Playwright DOM/interaction regression check
```

`Composer`'s `suggestions` prop is deprecated and ignored; the composer has no autocomplete.
`SelectChip` provides controlled (`value`, `onValueChange`) and uncontrolled (`defaultValue`) chip menus.

The playground imports only `stratalui` entry points and renders every demo group from them.
