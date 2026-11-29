import {
  Button,
  CommandList,
  ContentCard,
  Divider,
  FeatureCard,
  GlitchText,
  Kbd,
  StatCard,
  TerminalWindow,
  toast,
  ToastRegion,
} from '@anidotdev/stratalui';
import CodeBlock from '../components/CodeBlock';
import Heading from '../components/Heading';
import Link from '../components/Link';
import { components, packageVersion } from '../lib/registry';

const install = 'npm install @anidotdev/stratalui react@^19.3.1 react-dom@^19.3.1 tailwindcss@^3.4.19 clsx@^2.1.1 tailwind-merge@^3.7.1 class-variance-authority@^0.7.1';

export default function Home() {
  return (
    <div className="docs-page">
      <section className="docs-hero" aria-labelledby="home-title">
        <span className="mono-label">source-only react components</span>
        <div className="docs-hero-mark" aria-hidden="true">+--+--+--+
|  S  T  R  |
+--+--+--+</div>
        <h1 className="docs-title" id="home-title"><GlitchText text="stratalui" /></h1>
        <p className="lead">
          A small component library built from tokens, plain CSS and a soft spot for ASCII. Read the source,
          copy what you need, and keep full control of the markup.
        </p>
        <div className="row">
          <Button variant="primary" href="/docs/introduction" icon="book" iconAfter="arrow-right">Read the introduction</Button>
          <Button href="/components" icon="grid">Browse components</Button>
          <Kbd>v{packageVersion}</Kbd>
        </div>
      </section>

      <section className="docs-section" aria-labelledby="start-here">
        <Heading id="start-here">Start here</Heading>
        <div className="docs-card-grid">
          <ContentCard
            glyph="##"
            eyebrow="setup"
            title="Installation"
            excerpt="Add the package, import the token styles once, and wire your bundler."
            href="/docs/installation"
            meta="4 min"
          />
          <ContentCard
            glyph="::"
            eyebrow="guide"
            title="Introduction"
            excerpt="How the library is put together and what stays outside the npm package."
            href="/docs/introduction"
            meta="6 min"
          />
          <ContentCard
            glyph="%%"
            eyebrow="design"
            title="Theming"
            excerpt="The paper, ink and signal tokens behind every component."
            href="/docs/theming"
            meta="5 min"
          />
        </div>
      </section>

      <section className="docs-section" aria-labelledby="one-command">
        <Heading id="one-command">One command</Heading>
        <p className="docs-description">
          Install the package and its peers. The library ships TypeScript entry points, so your bundler does the work.
        </p>
        <CodeBlock lang="sh" code={install} />
        <TerminalWindow prompt="~/stratalui" title="docs" status="ready">
          <CommandList
            items={[
              { command: 'npm run docs:dev', description: 'run this site locally' },
              { command: 'npm run docs:build', description: 'write docs/dist for Cloudflare Pages' },
              { command: 'npm run check:docs', description: 'verify pages in a real browser' },
            ]}
          />
        </TerminalWindow>
      </section>

      <section className="docs-section" aria-labelledby="inside">
        <Heading id="inside">What is inside</Heading>
        <div className="docs-card-grid">
          <StatCard label="components" value={String(components.length)} series={[3, 6, 9, 12, 18, 26, 34, components.length]} note="one page each" />
          <FeatureCard eyebrow="categories" title="UI, cards, ASCII, terminal" body="Every registry item has a live preview, copyable source and a generated API table.">
            <Link to="/components" className="docs-inline-link">See all components</Link>
          </FeatureCard>
          <FeatureCard eyebrow="feedback" title="Small and direct" body="Buttons, toasts and dialogs come from the library itself.">
            <Button size="sm" icon="check" onClick={() => toast('Nice', 'The toast is a library component.')}>Try a toast</Button>
          </FeatureCard>
        </div>
        <Divider variant="labeled" label="made from tokens" />
        <p className="docs-description">
          No dark mode, no second hue and no generated component markup. The surface is paper, the text is ink,
          and one orange gradient carries the signal.
        </p>
      </section>

      <ToastRegion />
    </div>
  );
}
