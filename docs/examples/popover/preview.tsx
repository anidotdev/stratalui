import { Button, MenuItem, Popover } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <Popover label="example menu" trigger={<Button size="sm" icon="menu" iconAfter="chevron-down">Actions</Button>}>
      <div className="menu" role="group">
        <MenuItem icon="copy" label="Copy" keywords={["clipboard"]} />
        <MenuItem icon="link" label="Copy link" />
      </div>
    </Popover>
  );
}
