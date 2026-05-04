import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';

const container = document.getElementById('root');

if (container.hasChildNodes()) {
  //React takes over pre-rendered HTML (SSR/SSG) and attaches the full React app functionality to it in the browser
  hydrateRoot(container, <App />);
} else {
  createRoot(container).render(<App />);
}
