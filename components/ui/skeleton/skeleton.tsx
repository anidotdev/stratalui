import type { CSSProperties } from 'react';
import { cn } from '../../../lib/cn';
import { skeletonVariants } from './skeleton.variants';
import './skeleton.css';

export interface Props {

  variant?: 'text' | 'circle' | 'card';
  width?: string;
  height?: string;
  className?: string;
}

export default function Skeleton({ variant = 'text', width, height, className = '' }: Props) {
const style: Record<string, string> = {
  ...(width ? { '--skeleton-w': width } : {}),
  ...(height ? { '--skeleton-h': height } : {}),
  ...(variant === 'circle' ? { width: '40px' } : {}),
};
  return (
    <><div
  className={cn([skeletonVariants({ variant }), className])}
  style={style as CSSProperties}
  aria-hidden="true"
/></>
  );
}
