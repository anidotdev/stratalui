import { cva } from 'class-variance-authority';

export const skeletonVariants = cva('skeleton', {
  variants: {
    variant: { text: 'skeleton-text', circle: 'skeleton-circle', card: 'skeleton-card' },
  },
  defaultVariants: { variant: 'text' },
});
