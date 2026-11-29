import { Button } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <div className="row">
      <Button variant="primary">Primary</Button>
      <Button icon="spark" iconAfter="arrow-right">Continue</Button>
      <Button loading>Working</Button>
      <Button iconOnly icon="more" ariaLabel="More options" />
    </div>
  );
}
