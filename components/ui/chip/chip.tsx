import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import { chipVariants } from './chip.variants';
import './chip.css';

export interface Props {

  /** Link destination. */
  href?: string;
  /** Control size. */
  size?: 'sm' | 'md' | 'lg';
  /** Id of the initially active item. */
  active?: boolean;
  /** Shows a status dot. */
  dot?: boolean;
  /** Allows the chip to be clicked. */
  interactive?: boolean;
  /** Extra CSS classes. */
  className?: string;
  /** Content rendered inside the component. */
  children?: ReactNode;
}

export default function Chip({ href,
  size = 'md',
  active = false,
  dot = false,
  interactive = false,
  className = '', children, ...rest }: Props) {
const classes = [
  chipVariants({ size, active, link: Boolean(interactive || href) }),
  className,
];
  return (
    <>{
  href ? (
    <a href={href} className={cn(classes)} aria-pressed={active || undefined} {...rest}>
      {dot && <span className="chip-dot" aria-hidden="true" />}
      {children}
    </a>
  ) : (
    <span className={cn(classes)} {...rest}>
      {dot && <span className="chip-dot" aria-hidden="true" />}
      {children}
    </span>
  )
}</>
  );
}
