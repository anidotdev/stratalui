import { Checkbox } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <div className="stack">
      <Checkbox id="docs-check-a" name="updates" label="Release notes" checked />
      <Checkbox id="docs-check-b" name="beta" label="Beta builds" />
      <Checkbox id="docs-check-c" name="locked" label="Unavailable" disabled />
    </div>
  );
}
