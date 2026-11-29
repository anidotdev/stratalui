import { Button, CommandPalette, MenuItem, openCommandPalette } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <>
      <Button onClick={() => openCommandPalette('docs-palette-example')} icon="search">
        Search pages
      </Button>
      <CommandPalette id="docs-palette-example" placeholder="find a page...">
        <div className="palette-group">
          <div className="menu-label">start here</div>
          <MenuItem href="/docs/introduction" label="Introduction" icon="book" keywords={['guide', 'start']} />
          <MenuItem href="/docs/installation" label="Installation" icon="code" keywords={['setup', 'npm']} />
          <MenuItem href="/docs/theming" label="Theming" icon="spark" keywords={['tokens', 'color']} />
        </div>
      </CommandPalette>
    </>
  );
}
