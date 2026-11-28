import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import './popover.css';

interface Controller {
  wrap: HTMLElement;
  close: (focus?: boolean) => void;
  isOpen: () => boolean;
}

const controllers = new Set<Controller>();
let bound = false;

function bindGlobal() {
  if (bound) return;
  bound = true;
  document.addEventListener('click', (event) => {
    controllers.forEach((entry) => {
      if (entry.isOpen() && !entry.wrap.contains(event.target as Node)) entry.close();
    });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') controllers.forEach((entry) => {
      if (entry.isOpen()) entry.close();
    });
  });
}

export interface Props {

  /** Popover alignment. */
  align?: 'start' | 'end' | 'center';
  /** Accessible label. */
  label?: string;
  /** Extra CSS classes. */
  className?: string;
  /** Extra classes for the popover panel. */
  panelClass?: string;
  /** Controls whether the component is open. */
  open?: boolean;
  /** Called when the open state changes. */
  onOpenChange?: (open: boolean) => void;
  /** Content rendered inside the component. */
  children?: ReactNode;
  /** Element that opens the popover. */
  trigger?: ReactNode;
}

export default function Popover({ align = 'start', label, className = '', panelClass = '', open, onOpenChange, children, trigger }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const [internal, setInternal] = useState(false);
  const isOpen = open ?? internal;

  const change = useCallback((next: boolean) => {
    if (open === undefined) setInternal(next);
    onOpenChange?.(next);
  }, [open, onOpenChange]);

  const close = useCallback((focus = false) => {
    change(false);
    if (focus) wrapRef.current?.querySelector<HTMLElement>('button')?.focus();
  }, [change]);

  const openMenu = useCallback((focusFirst = false) => {
    controllers.forEach((entry) => {
      if (entry.wrap !== wrapRef.current) entry.close();
    });
    const panel = wrapRef.current?.querySelector<HTMLElement>('.popover-panel');
    if (panel) panel.hidden = false;
    change(true);
    if (focusFirst) panel?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
  }, [change]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    bindGlobal();
    const entry: Controller = { wrap, close, isOpen: () => isOpen };
    controllers.add(entry);
    return () => { controllers.delete(entry); };
  }, [close, isOpen]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const triggerEl = wrap?.querySelector<HTMLElement>('button');
    if (!wrap || !triggerEl) return;
    triggerEl.setAttribute('aria-expanded', String(isOpen));
    triggerEl.setAttribute('aria-controls', panelId);
    if (!triggerEl.hasAttribute('aria-haspopup')) triggerEl.setAttribute('aria-haspopup', 'menu');
    const onTriggerClick = (event: MouseEvent) => {
      event.stopPropagation();
      if (isOpen) close(); else openMenu();
    };
    const onTriggerKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openMenu(true);
      }
    };
    triggerEl.addEventListener('click', onTriggerClick);
    triggerEl.addEventListener('keydown', onTriggerKey);
    return () => {
      triggerEl.removeEventListener('click', onTriggerClick);
      triggerEl.removeEventListener('keydown', onTriggerKey);
    };
  }, [close, isOpen, openMenu, panelId]);

  useEffect(() => {
    const panel = wrapRef.current?.querySelector<HTMLElement>('.popover-panel');
    if (!panel) return;
    const onKey = (event: KeyboardEvent) => {
      const list = Array.from(panel.querySelectorAll<HTMLElement>('[role="menuitem"]'));
      const index = list.indexOf(document.activeElement as HTMLElement);
      if (event.key === 'Escape') {
        event.preventDefault();
        close(true);
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        list[(index + 1) % list.length]?.focus();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        list[(index - 1 + list.length) % list.length]?.focus();
      } else if (event.key === 'Home') {
        event.preventDefault();
        list[0]?.focus();
      } else if (event.key === 'End') {
        event.preventDefault();
        list[list.length - 1]?.focus();
      } else if (event.key === 'Tab') {
        close();
      }
    };
    const onClick = (event: MouseEvent) => {
      if ((event.target as HTMLElement).closest('[role="menuitem"]')) close(true);
    };
    panel.addEventListener('keydown', onKey);
    panel.addEventListener('click', onClick);
    return () => {
      panel.removeEventListener('keydown', onKey);
      panel.removeEventListener('click', onClick);
    };
  }, [close]);

  return (
    <div ref={wrapRef} className={cn(['popover', className])}>
  {trigger}
  <div
    id={panelId}
    className={cn(['popover-panel', panelClass])}
    data-align={align}
    role="menu"
    aria-label={label}
    hidden={!isOpen}
  >
    {children}
  </div>
</div>
  );
}
