import { cva } from 'class-variance-authority';

export const buttonGroupVariants = cva('btn-group', {
  variants: {
    variant: {
      attached: '',
      segmented: 'btn-group-seg',
      split: 'btn-group-split',
      pair: 'btn-group-pair',
    },
  },
  defaultVariants: { variant: 'attached' },
});
