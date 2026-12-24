import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import { RouterProvider } from './lib/router';
import './styles/global.css';
import './styles/sections.css';
import './styles/pages.css';
import './styles/motion.css';
import './styles/productive.css';
import './styles/portfolio-polish.css';

// Reveal styles only hide content once we know JavaScript is running.
document.documentElement.classList.replace('no-js', 'js');

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <ErrorBoundary>
      <RouterProvider>
        <App />
      </RouterProvider>
    </ErrorBoundary>
  </StrictMode>
);

// Hydrate pre-rendered HTML in production; keep the normal Vite dev experience.
if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
