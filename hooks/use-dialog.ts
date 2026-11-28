import { useCallback, useEffect, useRef, useState } from 'react';

interface Entry {
  dialog: HTMLDialogElement;
  setOpen?: (open: boolean) => void;
}

const dialogs = new Map<string, Entry>();

/** Attach native-dialog close behaviour. Shared by React dialogs and app sheets. */
export function bindDialog(dialog: HTMLDialogElement, closeSelector = '') {
  const close = (event: MouseEvent) => {
    if (event.target === dialog
      || (closeSelector && (event.target as HTMLElement).closest(closeSelector))) dialog.close();
  };
  dialog.addEventListener('click', close);
  return () => dialog.removeEventListener('click', close);
}

export function registerDialog(
  id: string,
  dialog: HTMLDialogElement,
  setOpen?: (open: boolean) => void,
  closeSelector = '',
) {
  dialogs.set(id, { dialog, setOpen });
  const unbind = bindDialog(dialog, closeSelector);
  return () => {
    dialogs.delete(id);
    unbind();
  };
}

/** Open a registered dialog from app code. */
export function openDialog(id: string) {
  const entry = dialogs.get(id);
  if (!entry || entry.dialog.open) return;
  if (entry.setOpen) entry.setOpen(true);
  else entry.dialog.showModal();
}

export function useDialog(id: string, open?: boolean, onOpenChange?: (open: boolean) => void) {
  const ref = useRef<HTMLDialogElement>(null);
  const [internal, setInternal] = useState(false);
  const isOpen = open ?? internal;
  const change = useCallback((next: boolean) => {
    if (open === undefined) setInternal(next);
    onOpenChange?.(next);
  }, [open, onOpenChange]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const unregister = registerDialog(id, dialog, change);
    const closed = () => change(false);
    dialog.addEventListener('close', closed);
    return () => {
      dialog.removeEventListener('close', closed);
      unregister();
    };
  }, [id, change]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    else if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return { ref, isOpen, change, close: () => ref.current?.close() };
}
