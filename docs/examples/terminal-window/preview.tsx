import { CommandList, TerminalWindow } from 'stratalui';

export default function Example() {
  return (
    <TerminalWindow prompt="~/stratalui" title="session" status="ready">
      <CommandList
        items={[
          { command: 'npm install stratalui', description: 'add the package' },
          { command: 'npm run dev', description: 'start the playground' },
        ]}
      />
    </TerminalWindow>
  );
}
