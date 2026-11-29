import { Switch } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <div className="stack">
      <Switch id="docs-switch-a" name="notify" label="Release notes" checked />
      <Switch id="docs-switch-b" name="beta" label="Beta channel" />
    </div>
  );
}
