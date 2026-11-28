import preset from './tailwind-preset.mjs';

export default {
  presets: [preset],
  content: [
    './index.ts',
    './components/**/*.{ts,tsx}',
    './hooks/**/*.ts',
    './lib/**/*.ts',
    './playground/**/*.{html,ts,tsx}',
  ],
};
