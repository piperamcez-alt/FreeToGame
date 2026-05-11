/**
 * main.jsx
 * Punto de entrada de React. Monta la aplicación en el DOM.
 * Usa StrictMode para detectar efectos secundarios inesperados en desarrollo.
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

// Montamos la aplicación en el elemento con id="root" del index.html
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
