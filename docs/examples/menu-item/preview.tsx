import { MenuItem } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <div className="menu" role="menu" aria-label="quick links">
      <MenuItem icon="book" label="Introduction" href="/docs/introduction" kbd="I" />
      <MenuItem icon="grid" label="Components" href="/components" kbd="C" />
      <MenuItem icon="external" label="GitHub" href="https://github.com/anidotdev/stratalui" keywords={["repo"]} />
    </div>
  );
}
