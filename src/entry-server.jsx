import { renderToString } from 'react-dom/server';
import App from './App';
import { RouterProvider } from './lib/router';

export function render(path) {
  return renderToString(
    <RouterProvider initialPath={path}>
      <App />
    </RouterProvider>
  );
}
