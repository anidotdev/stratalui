import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import { useAsciiFrames } from '../../../hooks/use-ascii-frames';
import './button.css';
import Icon from '../icon/icon.tsx';
import { buttonVariants } from './button.variants';

export interface Props {

  variant?: 'primary' | 'secondary' | 'inverted' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  icon?: string;
  iconAfter?: string;
  count?: number | string;
  loading?: boolean;
  disabled?: boolean;
  iconOnly?: boolean;
  block?: boolean;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
  className?: string;
  [key: string]: unknown;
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
