import { cva } from 'class-variance-authority';

export const asciiDividerVariants = cva('ascii-divider', {
  variants: {
    variant: {
      line: '',
      double: 'ascii-divider--strong',
      dot: '',
      density: '',
      labeled: 'ascii-divider--labeled',
    },
    strong: { true: 'ascii-divider--strong' },
  },
  defaultVariants: { variant: 'line' },
});
