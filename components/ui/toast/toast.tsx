import { useState, useSyncExternalStore } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { cn } from '../../../lib/cn';
import './toast.css';
import Icon from '../icon/icon.tsx';

interface Item {
  id: number;
  title: string;
  note: string;
  removing: boolean;
}

const EMPTY: Item[] = [];
let items: Item[] = [];
let uid = 0;
let root: Root | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
};
const getSnapshot = () => items;
const getServerSnapshot = () => EMPTY;

function dismiss(id: number) {
  if (!items.some((item) => item.id === id && !item.removing)) return;
  items = items.map((item) => (item.id === id ? { ...item, removing: true } : item));
  emit();
  window.setTimeout(() => {
    items = items.filter((item) => item.id !== id);
    emit();
  }, 150);
}

function region() {
  let node = document.getElementById('toast-region');
  if (!node) {
    node = document.createElement('div');
    node.id = 'toast-region';
    node.className = 'toast-region';
    node.setAttribute('aria-live', 'polite');
    node.setAttribute('aria-label', 'notifications');
    document.body.appendChild(node);
  }
  if (!root) {
    root = createRoot(node);
    root.render(<ToastRegion />);
  }
  return root;
}

  /** Show a toast from anywhere in the app. */
export function toast(title: string, note = '') {
  const item: Item = { id: ++uid, title, note, removing: false };
  items = [...items, item].slice(-3);
  region();
  emit();
  window.setTimeout(() => dismiss(item.id), 4500);
}

  /** Live region that renders toasts created by toast(). */
export function ToastRegion() {
  const list = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <>
      {list.map((item) => (
        <Toast
          key={item.id}
          title={item.title}
          note={item.note}
          removing={item.removing}
          onDismiss={() => dismiss(item.id)}
        />
      ))}
    </>
  );
}

export interface Props {
  /** Title text. */
  title: string;
  /** Supporting text. */
  note?: string;
  /** Extra CSS classes. */
  className?: string;
  /** Marks a toast as leaving. */
  removing?: boolean;
  /** Called when the toast is dismissed. */
  onDismiss?: () => void;
}

export default function Toast({ title, note, className = '', removing = false, onDismiss }: Props) {
  const [closed, setClosed] = useState(false);
  if (closed) return null;
  const close = () => {
    if (onDismiss) { onDismiss(); return; }
    setClosed(true);
  };
  return (
    <div
      className={cn(['toast', className])}
      role="status"
      style={removing ? { opacity: '0', transform: 'translateY(6px)' } : undefined}
    >
      <Icon name="check" size={16} />
      <div>
        <div className="toast-title">{title}</div>
        {note && <div className="toast-note">{note}</div>}
      </div>
      <button type="button" className="toast-close" aria-label="dismiss notification" onClick={close}>
        <Icon name="close" size={14} />
      </button>
    </div>
  );
}
