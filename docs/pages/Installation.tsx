import { useState } from 'react';
import { Button, ButtonGroup, Divider, Kbd } from '@anidotdev/stratalui';
import CodeBlock from '../components/CodeBlock';
import Heading from '../components/Heading';
import PageHeader from '../components/PageHeader';
import { packageVersion } from '../lib/registry';

const managers = [
  { id: 'pnpm', label: 'pnpm', command: 'pnpm add @anidotdev/stratalui' },
  { id: 'npm', label: 'npm', command: 'npm install @anidotdev/stratalui' },
  { id: 'yarn', label: 'yarn', command: 'yarn add @anidotdev/stratalui' },
  { id: 'bun', label: 'bun', command: 'bun add @anidotdev/stratalui' },
] as const;

const peers = 'react@^19.3.1 react-dom@^19.3.1 tailwindcss@^3.4.19 clsx@^2.1.1 tailwind-merge@^3.7.1 class-variance-authority@^0.7.1';

const viteConfig = `import { defineConfig } from 'vite';\nimport react from '@vitejs/plugin-react';\n\nexport default defineConfig({\n  plugins: [react()],\n  resolve: { dedupe: ['react', 'react-dom'] },\n  optimizeDeps: { exclude: ['@anidotdev/stratalui'] },\n});`;

const tailwindConfig = `import preset from '@anidotdev/stratalui/tailwind-preset';\n\nexport default {\n  presets: [preset],\n  content: [\n    './src/**/*.{ts,tsx}',\n    './node_modules/@anidotdev/stratalui/{index.ts,components/**/*.{ts,tsx}}',\n  ],\n};`;

export default function Installation() {
  const [manager, setManager] = useState<(typeof managers)[number]['id']>('pnpm');
  const command = managers.find((item) => item.id === manager)?.command ?? managers[0].command;

  return (
    <div className="docs-page">
      <PageHeader
        eyebrow="setup"
        title="Installation"
        description="Add the package, import the token styles once, and let your bundler compile the TypeScript entry points."
      />

      <section className="docs-section" aria-labelledby="add-the-package">
        <Heading id="add-the-package">Add the package</Heading>
        <ButtonGroup variant="segmented" label="package manager">
          {managers.map((item) => (
            <Button
              key={item.id}
              size="sm"
              variant={item.id === manager ? 'primary' : 'secondary'}
              onClick={() => setManager(item.id)}
            >
              {item.label}
            </Button>
          ))}
        </ButtonGroup>
        <CodeBlock lang="sh" code={`${command}\n${command.replace('@anidotdev/stratalui', peers)}`} />
        <p className="docs-description">
          Tailwind is a required peer because the token stylesheet contains <code>@tailwind</code> directives.
        </p>
      </section>

      <section className="docs-section" aria-labelledby="import-styles">
        <Heading id="import-styles">Import styles once</Heading>
        <CodeBlock lang="tsx" code={`import '@anidotdev/stratalui/tokens/index.css';\nimport '@anidotdev/stratalui/tokens/animations.css';`} />
        <p className="docs-description">
          The first import pulls in Tailwind layers, fonts, tokens and base styles. Do not import
          <code> fonts.css</code>, <code>base.css</code> or <code>tokens.css</code> by hand.
        </p>
      </section>

      <section className="docs-section" aria-labelledby="wire-the-bundler">
        <Heading id="wire-the-bundler">Wire the bundler</Heading>
        <p className="docs-description">Dedupe React and keep the package in the build so TypeScript and CSS are processed.</p>
        <CodeBlock lang="ts" code={viteConfig} />
        <div className="docs-callout">
          <span className="mono-label">next.js</span>
          <p>Add <code>transpilePackages: ['@anidotdev/stratalui']</code> to your Next config.</p>
        </div>
      </section>

      <section className="docs-section" aria-labelledby="tailwind-content">
        <Heading id="tailwind-content">Tailwind content</Heading>
        <CodeBlock lang="js" code={tailwindConfig} />
        <p className="docs-description">
          Tailwind 4 skips the preset. Use <code>@source &quot;../node_modules/@anidotdev/stratalui/**/*.&lt;ts,tsx&gt;&quot;</code> instead.
        </p>
      </section>

      <section className="docs-section" aria-labelledby="check-the-setup">
        <Heading id="check-the-setup">Check the setup</Heading>
        <Divider />
        <div className="stack">
          <p className="docs-description">Mount a Button and a toast, then run your app. If both render, the package is wired.</p>
          <CodeBlock lang="tsx" code={`import { Button, toast, ToastRegion } from '@anidotdev/stratalui';\n\nexport function App() {\n  return <>\n    <Button onClick={() => toast('Ready')}>Check</Button>\n    <ToastRegion />\n  </>;\n}`} />
        </div>
        <p className="docs-description">
          Pin an exact version until 1.0. Minor releases can still change the API. <Kbd>v{packageVersion}</Kbd>
        </p>
      </section>
    </div>
  );
}
