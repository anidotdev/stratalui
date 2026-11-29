import preset from '@anidotdev/stratalui/tailwind-preset';

export default {
  presets: [preset],
  content: [
    './index.html',
    './**/*.{ts,tsx}',
    '../index.ts',
    '../components/**/*.{ts,tsx}',
    '../hooks/**/*.ts',
    '../lib/**/*.ts',
  ],
};
