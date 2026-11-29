import { DropdownChip, MenuItem, Popover } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <Popover label="filter examples" trigger={<DropdownChip label="Filter" icon="filter" />}>
      <div className="menu" role="group">
        <div className="menu-label">filter by</div>
        <MenuItem label="Newest" icon="clock" keywords={["date"]} />
        <MenuItem label="Starred" icon="spark" keywords={["saved"]} />
      </div>
    </Popover>
  );
}
