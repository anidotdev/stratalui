import { Button, Modal, openDialog } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <>
      <Button variant="primary" onClick={() => openDialog('docs-modal-example')}>Open dialog</Button>
      <Modal id="docs-modal-example" title="Ship a component" note="The dialog is registered by id.">
        <p>Copy the files, import from the package, and style once with the tokens.</p>
      </Modal>
    </>
  );
}
