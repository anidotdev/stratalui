import { CommandList, TerminalWindow } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <TerminalWindow prompt="~/stratalui" title="session" status="ready">
      <CommandList
        items={[
          { command: 'npm install @anidotdev/stratalui', description: 'add the package' },
          { command: 'npm run dev', description: 'start the playground' },
        ]}
      />
    </TerminalWindow>
  );
}
