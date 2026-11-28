import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import { useDialog } from '../../../hooks/use-dialog';
import './command-palette.css';
import '../modal/modal.css';
import '../input/input.css';
import '../kbd/kbd.css';
import Icon from '../icon/icon.tsx';

export interface PaletteItemInfo {
  label: string;
  keywords: string[];
  group: string;
}

export type PaletteFilter = (item: PaletteItemInfo, query: string) => boolean;

export interface Props {

  /** Stable id used by dialog helpers. */
  id: string;
  /** Placeholder text. */
  placeholder?: string;
  /** Extra CSS classes. */
  className?: string;
  /** Controls whether the component is open. */
  open?: boolean;
  /** Called when the open state changes. */
  onOpenChange?: (open: boolean) => void;
  /** Controlled search text. */
  query?: string;
  /** Called when the search text changes. */
  onQueryChange?: (query: string) => void;
  /** Custom matcher for search results. */
  filter?: PaletteFilter;
  /** Content rendered inside the component. */
  children?: ReactNode;
}

const defaultFilter: PaletteFilter = ({ label, keywords, group }, query) => {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const haystack = [label, group, ...keywords].join(' ').toLowerCase();
  return words.every((word) => haystack.includes(word));
};

function visibleItems(dialog: HTMLElement | null) {
  if (!dialog) return [];
  return Array.from(dialog.querySelectorAll<HTMLElement>('.palette-results .menu-item'))
    .filter((item) => !item.closest('[hidden]'));
}

function markActive(dialog: HTMLElement | null, active?: HTMLElement) {
  dialog?.querySelectorAll<HTMLElement>('.palette-results .menu-item')
    .forEach((item) => item.classList.toggle('is-active', item === active));
  active?.scrollIntoView({ block: 'nearest' });
}

export default function CommandPalette({ id, placeholder = 'type to filter...', className = '', open, onOpenChange, query, onQueryChange, filter = defaultFilter, children }: Props) {
  const { ref, isOpen } = useDialog(id, open, onOpenChange);
  const [internalQuery, setInternalQuery] = useState('');
  const value = query ?? internalQuery;
  const onQueryChangeRef = useRef(onQueryChange);
  onQueryChangeRef.current = onQueryChange;
  const filterRef = useRef(filter);
  filterRef.current = filter;

  useEffect(() => {
    if (!isOpen) return;
    setInternalQuery('');
    onQueryChangeRef.current?.('');
  }, [isOpen]);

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
    const counts = new Map<HTMLElement, number>(
      Array.from(dialog.querySelectorAll<HTMLElement>('.palette-results .palette-group:not([data-empty])'))
        .map((group) => [group, 0]),
    );
    let total = 0;
    dialog.querySelectorAll<HTMLElement>('.palette-results .menu-item').forEach((item) => {
      const group = item.closest<HTMLElement>('.palette-group');
      const label = item.querySelector('span')?.textContent?.trim() ?? item.textContent?.trim() ?? '';
      const keywords = (item.dataset.keywords ?? '').split(/\s+/).filter(Boolean);
      const groupLabel = group?.querySelector('.menu-label')?.textContent?.trim() ?? '';
      const match = filterRef.current({ label, keywords, group: groupLabel }, value);
      item.hidden = !match;
      if (match) {
        total++;
        if (group) counts.set(group, (counts.get(group) ?? 0) + 1);
      }
    });
    counts.forEach((count, group) => {
      group.hidden = count === 0;
      const heading = group.querySelector<HTMLElement>('.menu-label');
      if (heading) heading.hidden = count === 0;
    });
    const empty = dialog.querySelector<HTMLElement>('.palette-results [data-empty]');
    if (empty) empty.hidden = total !== 0;
    const list = visibleItems(dialog);
    markActive(dialog, list[0]);
  }, [ref, value, children]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const input = dialog.querySelector<HTMLInputElement>('.palette-input');
    const onKey = (event: KeyboardEvent) => {
      const list = visibleItems(dialog);
      if (!list.length) return;
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        const index = list.indexOf(document.activeElement as HTMLElement);
        const next = event.key === 'Home' ? 0
          : event.key === 'End' ? list.length - 1
            : index < 0 ? (event.key === 'ArrowDown' ? 0 : list.length - 1)
              : (index + (event.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length;
        markActive(dialog, list[next]);
        list[next].focus();
      }
    };
    const onEnter = (event: KeyboardEvent) => {
      if (event.key !== 'Enter') return;
      event.preventDefault();
      const list = visibleItems(dialog);
      (list.find((item) => item.classList.contains('is-active')) ?? list[0])?.click();
    };
    dialog.addEventListener('keydown', onKey);
    input?.addEventListener('keydown', onEnter);
    return () => {
      dialog.removeEventListener('keydown', onKey);
      input?.removeEventListener('keydown', onEnter);
    };
  }, [ref]);

  const changeQuery = (next: string) => {
    if (query === undefined) setInternalQuery(next);
    onQueryChange?.(next);
  };

  return (
    <dialog ref={ref} id={id} className={cn(['modal', 'palette', className])} aria-labelledby={`${id}-label`}>
  <div className="palette-search">
    <Icon name="search" size={18} />
    <input
      className="palette-input"
      type="text"
      placeholder={placeholder}
      aria-labelledby={`${id}-label`}
      value={value}
      onChange={(event) => changeQuery(event.target.value)}
    />
    <kbd className="kbd">esc</kbd>
  </div>
  <div className="palette-results">
    <div className="palette-group" data-empty hidden>
      <div className="menu-label">no results</div>
    </div>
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
