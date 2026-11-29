import { CommandList } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <CommandList
      label="quick commands"
      items={[
        { command: 'npm run docs:dev', description: 'start the docs site' },
        { command: 'npm run docs:build', description: 'build static output' },
        { command: 'npm run docs:preview', description: 'serve the build' },
      ]}
    />
  );
}
