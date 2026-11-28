import type { ReactNode } from 'react';
import Icon from '../icon/icon.tsx';
import '../menu/menu.css';

export interface Props {

  /** Icon name from the library icon set. */
  icon?: string;
  /** Accessible label. */
  label?: string;
  /** Supporting text below the label. */
  hint?: string;
  /** Keyboard shortcut text. */
  kbd?: string;
  /** Extra search words. */
  keywords?: string | string[];
  /** Link destination. */
  href?: string;
  /** Blocks interaction. */
  disabled?: boolean;
  /** Content rendered inside the component. */
  children?: ReactNode;
}

export default function MenuItem({ icon, label, hint, kbd, keywords, href, disabled = false, children }: Props) {
  const keywordText = Array.isArray(keywords) ? keywords.join(' ') : keywords;
  return (
    <>{
  href ? (
    <a
      href={disabled ? undefined : href}
      className="menu-item"
      role="menuitem"
      tabIndex={-1}
      data-keywords={keywordText}
      aria-disabled={disabled ? 'true' : undefined}
    >
      {icon && <Icon name={icon} size={16} />}
      <span>{label ?? children}</span>
      {kbd && <kbd className="kbd">{kbd}</kbd>}
      {hint && !kbd && <span className="menu-hint">{hint}</span>}
    </a>
  ) : (
    <button type="button" className="menu-item" role="menuitem" tabIndex={-1} data-keywords={keywordText} disabled={disabled}>
      {icon && <Icon name={icon} size={16} />}
      <span>{label ?? children}</span>
      {kbd && <kbd className="kbd">{kbd}</kbd>}
      {hint && !kbd && <span className="menu-hint">{hint}</span>}
    </button>
  )
}</>
  );
}
