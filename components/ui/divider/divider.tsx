import { cn } from '../../../lib/cn';
import { dividerVariants } from './divider.variants';
import './divider.css';

export interface Props {

  variant?: 'solid' | 'dashed' | 'labeled';
  label?: string;
  className?: string;
}

export default function Divider({ variant = 'solid', label, className = '' }: Props) {
  return (
    <>{
  variant === 'labeled' ? (
    <div className={cn([dividerVariants({ variant }), className])} role="separator" aria-label={label}>
      {label}
    </div>
  ) : (
    <hr className={cn([dividerVariants({ variant }), className])} />
  )
}</>
  );
}
