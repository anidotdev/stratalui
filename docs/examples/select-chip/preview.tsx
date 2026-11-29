import { SelectChip } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <SelectChip
      label="sort order"
      menuLabel="sort by"
      placeholderLabel="choose a field"
      icon="filter"
      options={[
        { value: 'newest', label: 'Newest', icon: 'clock' },
        { value: 'name', label: 'Name', icon: 'book' },
        { value: 'stars', label: 'Stars', icon: 'spark' },
      ]}
    />
  );
}
