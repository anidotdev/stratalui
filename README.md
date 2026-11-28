# Stratal design system

React components with their own CSS, no app imports.

Import tokens once in the app shell:

```astro
import '@ds/tokens/index.css';
```

Then use components from the barrel:

```astro
import { Button, AsciiRain } from '@ds';
```

Add one component to another project:

```sh
node src/design-system/scripts/add-component.mjs button /path/to/project
```

`registry.json` lists each component's files and registry dependencies. Run
`node src/design-system/scripts/check-boundaries.mjs` to confirm the library still imports no app code.
