import { Button, Tooltip } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <Tooltip id="docs-tooltip" label="Copy link">
      <Button iconOnly icon="link" ariaLabel="Copy link" />
    </Tooltip>
  );
}
