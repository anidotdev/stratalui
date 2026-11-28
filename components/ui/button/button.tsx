import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import { useAsciiFrames } from '../../../hooks/use-ascii-frames';
import './button.css';
import Icon from '../icon/icon.tsx';
import { buttonVariants } from './button.variants';

export interface Props {

  /** Visual style. */
  variant?: 'primary' | 'secondary' | 'inverted' | 'ghost';
  /** Control size. */
  size?: 'sm' | 'md' | 'lg';
  /** Link destination. */
  href?: string;
  /** Icon name from the library icon set. */
  icon?: string;
  /** Icon name shown after the label. */
  iconAfter?: string;
  /** Badge value shown beside the label. */
  count?: number | string;
  /** Shows a loading state. */
  loading?: boolean;
  /** Blocks interaction. */
  disabled?: boolean;
  /** Shows only the icon and hides the label visually. */
  iconOnly?: boolean;
  /** Stretches the control to the available width. */
  block?: boolean;
  /** Native button type. */
  type?: 'button' | 'submit' | 'reset';
  /** Accessible name for icon-only controls. */
  ariaLabel?: string;
  /** Extra CSS classes. */
  className?: string;
  [key: string]: unknown;
  /** Content rendered inside the component. */
  children?: ReactNode;
}

export default function Button({ variant = 'secondary',
  size = 'md',
  href,
  icon,
  iconAfter,
  count,
  loading = false,
  disabled = false,
  iconOnly = false,
  block = false,
  type = 'button',
  ariaLabel,
  className = '', children, ...rest }: Props) {
const frameRef = useAsciiFrames(['|', '/', '-', '\\']);
const classes = [
  buttonVariants({ variant, size, iconOnly, block, loading }),
  className,
];
  return (
    <>{
  href ? (
    <a
      href={disabled ? undefined : href}
      className={cn(classes)}
      aria-label={ariaLabel}
      aria-disabled={disabled ? 'true' : undefined}
      tabIndex={disabled ? -1 : undefined}
      {...rest}
    >
      {loading && (
        <span ref={frameRef} className="btn-spinner" aria-hidden="true">
          |
        </span>
      )}
      {icon && !loading && <Icon name={icon} size={size === 'lg' ? 18 : 16} />}
      {iconOnly ? <span className="sr-only">{ariaLabel}</span> : children}
      {iconAfter && <Icon name={iconAfter} size={size === 'lg' ? 18 : 16} />}
      {count !== undefined && <span className="count-badge">{count}</span>}
    </a>
  ) : (
    <button
      type={type}
      className={cn(classes)}
      aria-label={ariaLabel}
      disabled={disabled}
      aria-busy={loading ? 'true' : undefined}
      {...rest}
    >
      {loading && (
        <span ref={frameRef} className="btn-spinner" aria-hidden="true">
          |
        </span>
      )}
      {icon && !loading && <Icon name={icon} size={size === 'lg' ? 18 : 16} />}
      {iconOnly ? <span className="sr-only">{ariaLabel}</span> : children}
      {iconAfter && <Icon name={iconAfter} size={size === 'lg' ? 18 : 16} />}
      {count !== undefined && <span className="count-badge">{count}</span>}
    </button>
  )
}</>
  );
}
