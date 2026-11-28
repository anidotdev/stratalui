import type { ReactNode } from 'react';
import Icon from '../icon/icon.tsx';
import '../menu/menu.css';

export interface Props {

  icon?: string;
  label?: string;
  hint?: string;
  kbd?: string;
  href?: string;
  disabled?: boolean;
  children?: ReactNode;
}

export default function MenuItem({ icon, label, hint, kbd, href, disabled = false, children }: Props) {
  return (
    <>{
  href ? (
    <a
      href={disabled ? undefined : href}
      className="menu-item"
      role="menuitem"
      tabIndex={-1}
      aria-disabled={disabled ? 'true' : undefined}
    >
      {icon && <Icon name={icon} size={16} />}
      <span>{label ?? children}</span>
      {kbd && <kbd className="kbd">{kbd}</kbd>}
      {hint && !kbd && <span className="menu-hint">{hint}</span>}
    </a>
  ) : (
    <button type="button" className="menu-item" role="menuitem" tabIndex={-1} disabled={disabled}>
      {icon && <Icon name={icon} size={16} />}
      <span>{label ?? children}</span>
      {kbd && <kbd className="kbd">{kbd}</kbd>}
      {hint && !kbd && <span className="menu-hint">{hint}</span>}
    </button>
  )
}</>
  );
}
