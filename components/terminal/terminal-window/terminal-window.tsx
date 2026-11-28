import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import './terminal-window.css';
import '../../ui/status-badge/status-badge.css';

export interface Props {

  /** Terminal prompt text. */
  prompt: string;
  /** Title text. */
  title?: string;
  /** Status label. */
  status?: string;
  /** Shows decorative ASCII art. */
  withArt?: boolean;
  /** Extra CSS classes. */
  className?: string;
  /** Content rendered inside the component. */
  children?: ReactNode;
  /** Shows ASCII art. */
  art?: ReactNode;
  /** Footer content. */
  footer?: ReactNode;
}

export default function TerminalWindow({ prompt, title, status = 'session ready', withArt = true, className = '', children, art, footer }: Props) {
  return (
    <><div className={cn(['terminal', className])}>
  <div className="terminal-bar">
    <div className="terminal-dots" aria-hidden="true">
      <span className="terminal-dot"></span>
      <span className="terminal-dot"></span>
      <span className="terminal-dot"></span>
    </div>
    <span className="terminal-prompt"><b>{prompt}</b></span>
    {title && <span className="terminal-bar-meta">{title}</span>}
  </div>

  <div className={cn(['terminal-body', !withArt && 'terminal-body--single'])}>
    {withArt && <div className="terminal-art-slot">{art}</div>}
    <div className="terminal-content">{children}</div>
  </div>

  <div className="terminal-foot">
    <span className="status-dot" aria-hidden="true"></span>
    {footer ?? <>{status}</>}
  </div>
</div></>
  );
}
