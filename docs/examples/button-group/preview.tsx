import { Button, ButtonGroup } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <ButtonGroup variant="attached" label="time range">
      <Button size="sm">Day</Button>
      <Button size="sm" variant="primary">Week</Button>
      <Button size="sm">Month</Button>
    </ButtonGroup>
  );
}
