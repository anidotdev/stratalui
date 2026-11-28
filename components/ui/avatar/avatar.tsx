import type { CSSProperties, ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import './avatar.css';

export interface Props {

  /** Image source URL. */
  src?: string;
  /** Alternative text. */
  alt?: string;
  /** Fallback initials. */
  initials?: string;
  /** Control size. */
  size?: number;
  /** Uses the orange accent. */
  signal?: boolean;
  /** Extra CSS classes. */
  className?: string;
  /** Content rendered inside the component. */
  children?: ReactNode;
}

export default function Avatar({ src, alt = '', initials, size = 32, signal = false, className = '', children }: Props) {
  return (
    <><span
  className={cn(['avatar', signal && 'avatar-signal', className])}
  style={{ '--avatar-size': `${size}px` } as CSSProperties}
  role={src ? undefined : 'img'}
  aria-label={src ? undefined : alt || initials}
>
  {src ? <img src={src} alt={alt} width={size} height={size} /> : initials}
</span></>
  );
}
