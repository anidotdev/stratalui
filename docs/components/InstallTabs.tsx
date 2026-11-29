import { useState } from 'react';
import { Button, ButtonGroup, Tabs } from '@anidotdev/stratalui';
import CodeBlock from './CodeBlock';
import type { ComponentInfo } from '../lib/registry';

const managers = [
  { id: 'pnpm', label: 'pnpm', command: 'pnpm add @anidotdev/stratalui' },
  { id: 'npm', label: 'npm', command: 'npm install @anidotdev/stratalui' },
  { id: 'yarn', label: 'yarn', command: 'yarn add @anidotdev/stratalui' },
  { id: 'bun', label: 'bun', command: 'bun add @anidotdev/stratalui' },
] as const;

type Manager = (typeof managers)[number]['id'];

const peers = 'react@^19.3.1 react-dom@^19.3.1 tailwindcss@^3.4.19 clsx@^2.1.1 tailwind-merge@^3.7.1 class-variance-authority@^0.7.1';

interface Props {
  component: ComponentInfo;
}

export default function InstallTabs({ component }: Props) {
  const [manager, setManager] = useState<Manager>('pnpm');
  const command = managers.find((item) => item.id === manager)?.command ?? managers[0].command;
  const exportName = component.exportName;
  const usage = `import { ${exportName} } from '@anidotdev/stratalui';\nimport '@anidotdev/stratalui/tokens/index.css';\nimport '@anidotdev/stratalui/tokens/animations.css';`;

  return (
    <Tabs tabs={[{ id: 'command', label: 'Command' }, { id: 'manual', label: 'Manual' }]} label="installation method">
      <div role="tabpanel" data-tab-panel="command" className="tab-panel docs-install">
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
        <CodeBlock lang="sh" code={`${command}\n# peers, if the host does not have them yet\n${command.replace('@anidotdev/stratalui', peers)}`} />
        <p className="docs-description">Import the component and styles from the public package paths.</p>
        <CodeBlock lang="tsx" code={usage} />
      </div>
      <div role="tabpanel" data-tab-panel="manual" className="tab-panel docs-install">
        <p className="docs-description">Copy just this component and its registry dependencies into your project.</p>
        <CodeBlock lang="sh" code={`node scripts/add-component.mjs ${component.slug} [destination]`} />
        <div>
          <p className="mono-label">files copied</p>
          <ul className="docs-file-list">
            {component.files.map((file) => <li key={file}>{file}</li>)}
            {component.dependencies.length > 0 && (
              <li>plus registry dependencies: {component.dependencies.join(', ')}</li>
            )}
          </ul>
        </div>
        <p className="docs-description">
          registry.json lists no npm-only dependencies for this item. The package peers above cover every component.
        </p>
      </div>
    </Tabs>
  );
}
