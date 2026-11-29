import { Tabs } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <Tabs tabs={[{ id: 'one', label: 'Overview' }, { id: 'two', label: 'Details' }]} label="example panels">
      <div role="tabpanel" data-tab-panel="one" className="tab-panel">
        <p>Overview copy goes here.</p>
      </div>
      <div role="tabpanel" data-tab-panel="two" className="tab-panel">
        <p>Details copy goes here.</p>
      </div>
    </Tabs>
  );
}
