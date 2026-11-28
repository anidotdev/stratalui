import { cva } from 'class-variance-authority';

export const asciiSparklineVariants = cva('ascii-sparkline', {
  variants: { size: { sm: 'ascii-sparkline--sm', md: '' } },
  defaultVariants: { size: 'md' },
});
