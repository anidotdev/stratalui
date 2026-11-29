import { Button, Chip, Divider, FeatureCard, Kbd } from '@anidotdev/stratalui';
import CodeBlock from '../components/CodeBlock';
import Heading from '../components/Heading';
import Link from '../components/Link';
import PageHeader from '../components/PageHeader';
import { components, packageVersion } from '../lib/registry';

const importLine = `import { Button, toast, openDialog } from '@anidotdev/stratalui';\nimport ButtonDeep from '@anidotdev/stratalui/components/ui/button';\nimport { openDialog as openDialogHook } from '@anidotdev/stratalui/hooks/use-dialog';`;

export default function Introduction() {
  return (
    <div className="docs-page">
      <PageHeader
        eyebrow="guide"
        title="Introduction"
        description="stratalui is a source-only React library: you ship the TypeScript and CSS from the package, not a prebuilt bundle."
      />

      <section className="docs-section" aria-labelledby="what-this-is">
        <Heading id="what-this-is">What this is</Heading>
        <p className="docs-description">
          The package exports component source through an exports map. Your bundler compiles it alongside your app,
          so the markup and styles stay readable. There is no hidden runtime and no build step inside the library.
        </p>
        <div className="docs-callout">
          <span className="mono-label">one rule</span>
          <p>Import through public package paths. Folder imports such as <code>@anidotdev/stratalui/components/ui/button</code> are supported; source file paths ending in <code>.tsx</code> are private.</p>
        </div>
      </section>

      <section className="docs-section" aria-labelledby="how-it-is-built">
        <Heading id="how-it-is-built">How it is built</Heading>
        <div className="docs-card-grid">
          <FeatureCard eyebrow="styles" title="Tokens first" body="Paper, ink, signal, radii and motion live in one CSS file. Components import their own CSS." />
          <FeatureCard eyebrow="structure" title="Registry driven" body={`registry.json lists ${components.length} items across UI, cards, ASCII and terminal. Every docs page comes from it.`} />
          <FeatureCard eyebrow="access" title="Public exports" body="The root barrel, component folders, hooks, lib helpers and token CSS are the supported surface." />
        </div>
        <Divider />
        <p className="docs-description">
          This documentation site is a separate Vite app. It never enters the published tarball, and it uses the
          library for navigation controls, dialogs, toasts, tabs and the code examples you see on each page.
        </p>
      </section>

      <section className="docs-section" aria-labelledby="public-imports">
        <Heading id="public-imports">Public imports</Heading>
        <CodeBlock lang="tsx" code={importLine} />
        <p className="docs-description">
          Styles are imported once at the app entry. Individual components already pull in their own CSS.
        </p>
        <CodeBlock lang="tsx" code={`import '@anidotdev/stratalui/tokens/index.css';\nimport '@anidotdev/stratalui/tokens/animations.css';`} />
      </section>

      <section className="docs-section" aria-labelledby="global-contracts">
        <Heading id="global-contracts">Global contracts</Heading>
        <div className="stack">
          <p className="docs-description"><code>toast(title, note?)</code> creates its own live region on first call.</p>
          <p className="docs-description">Modal and CommandPalette register by id; open them with helpers.</p>
          <p className="docs-description">Tabs match panels by <code>data-tab-panel</code>, or by DOM order.</p>
          <p className="docs-description">Dialog and toast state are module singletons, so ship one copy of the package.</p>
        </div>
        <div className="row">
          <Chip dot active>Stable</Chip>
          <Chip size="sm">v{packageVersion}</Chip>
          <Kbd>React 19</Kbd>
        </div>
      </section>

      <section className="docs-section" aria-labelledby="where-to-go">
        <Heading id="where-to-go">Where to go next</Heading>
        <div className="row">
          <Button variant="primary" href="/docs/installation" icon="code" iconAfter="arrow-right">Install it</Button>
          <Button href="/components" icon="grid">Browse components</Button>
        </div>
        <p className="docs-description">
          Need a single file instead of the package? Every component page has a Manual tab with the exact copy command.
        </p>
        <Link to="/docs/theming" className="docs-inline-link">Read the theming notes</Link>
      </section>
    </div>
  );
}
