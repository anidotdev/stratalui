import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import { useDialog } from '../../../hooks/use-dialog';
import './command-palette.css';
import '../modal/modal.css';
import '../input/input.css';
import '../kbd/kbd.css';
import Icon from '../icon/icon.tsx';

export interface Props {

  id: string;
  placeholder?: string;
  className?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
}

export default function CommandPalette({ id, placeholder = 'type to filter...', className = '', open, onOpenChange, children }: Props) {
  const { ref, isOpen } = useDialog(id, open, onOpenChange);

  useEffect(() => {
    if (!isOpen) return;
    const input = ref.current?.querySelector<HTMLInputElement>('.palette-input');
    if (!input) return;
    const timer = window.setTimeout(() => input.focus(), 30);
    return () => window.clearTimeout(timer);
  }, [ref, isOpen]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const input = dialog.querySelector<HTMLInputElement>('.palette-input');
    const items = () => Array.from(dialog.querySelectorAll<HTMLElement>('.palette-results .menu-item'));
    const onKey = (event: KeyboardEvent) => {
      const list = items();
      if (!list.length) return;
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        const index = list.indexOf(document.activeElement as HTMLElement);
        const step = event.key === 'ArrowDown' ? 1 : -1;
        const next = index < 0 ? (step > 0 ? 0 : list.length - 1) : (index + step + list.length) % list.length;
        list[next].focus();
      }
    };
    const onEnter = (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        items()[0]?.click();
      }
    };
    dialog.addEventListener('keydown', onKey);
    input?.addEventListener('keydown', onEnter);
    return () => {
      dialog.removeEventListener('keydown', onKey);
      input?.removeEventListener('keydown', onEnter);
    };
  }, [ref]);

  return (
    <dialog ref={ref} id={id} className={cn(['modal', 'palette', className])} aria-labelledby={`${id}-label`}>
  <div className="palette-search">
    <Icon name="search" size={18} />
    <input
      className="palette-input"
      type="text"
      placeholder={placeholder}
      aria-labelledby={`${id}-label`}
    />
    <kbd className="kbd">esc</kbd>
  </div>
  <div className="palette-results">
    {children}
  </div>
  <div className="palette-foot">
    <span><kbd className="kbd">↑</kbd><kbd className="kbd">↓</kbd> move</span>
    <span><kbd className="kbd">↵</kbd> open</span>
    <span><kbd className="kbd">esc</kbd> close</span>
  </div>
  <h2 id={`${id}-label`} className="sr-only">search stratal</h2>
</dialog>
  );
}

export { openDialog as openCommandPalette } from '../../../hooks/use-dialog';
