import { Button, ToastRegion, toast } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <>
      <Button variant="primary" onClick={() => toast('Saved', 'Your change is live.')} icon="check">
        Show toast
      </Button>
      <ToastRegion />
    </>
  );
}
