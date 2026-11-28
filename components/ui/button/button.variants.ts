import { cva } from 'class-variance-authority';

export const buttonVariants = cva('btn', {
  variants: {
    variant: {
      primary: 'btn-primary',
      secondary: 'btn-secondary',
      inverted: 'btn-inverted',
      ghost: 'btn-ghost',
    },
    size: { sm: 'btn-sm', md: '', lg: 'btn-lg' },
    iconOnly: { true: 'btn-icon' },
    block: { true: 'btn-block' },
    loading: { true: 'is-loading' },
  },
  defaultVariants: { variant: 'secondary', size: 'md' },
});
