import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import '@anidotdev/stratalui/tokens/index.css';
import '@anidotdev/stratalui/tokens/animations.css';
import './styles.css';

const container = document.getElementById('root');
if (!container) throw new Error('Missing #root');

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
