import { Segmented } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <Segmented
      name="docs-view"
      label="layout"
      options={[
        { value: 'grid', label: 'Grid' },
        { value: 'list', label: 'List' },
        { value: 'table', label: 'Table' },
      ]}
    />
  );
}
