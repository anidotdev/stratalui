import { cva } from 'class-variance-authority';

export const dividerVariants = cva('', {
  variants: {
    variant: {
      solid: 'divider',
      dashed: 'divider divider-dashed',
      labeled: 'divider-labeled',
    },
  },
  defaultVariants: { variant: 'solid' },
});
