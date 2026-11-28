import { cva } from 'class-variance-authority';

export const chipVariants = cva('chip', {
  variants: {
    size: { sm: 'chip-sm', md: '', lg: 'chip-lg' },
    active: { true: 'is-active' },
    link: { true: 'chip-link' },
  },
  defaultVariants: { size: 'md' },
});
