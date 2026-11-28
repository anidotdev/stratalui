import type { CSSProperties, ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import './avatar.css';

export interface Props {

  src?: string;
  alt?: string;
  initials?: string;
  size?: number;
  signal?: boolean;
  className?: string;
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
