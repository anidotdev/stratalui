import { cva } from 'class-variance-authority';

export const asciiSpinnerVariants = cva('ascii-spinner', {
  variants: {
    size: { sm: '', lg: 'ascii-spinner--lg' },
    signal: { true: 'ascii-spinner--signal' },
  },
  defaultVariants: { size: 'sm' },
});
