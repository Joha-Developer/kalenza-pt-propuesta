import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/bodoni-moda';
import '@fontsource-variable/bodoni-moda/opsz-italic.css';
import '@fontsource-variable/schibsted-grotesk';
import '@fontsource-variable/azeret-mono';
import 'lenis/dist/lenis.css';
import './index.css';
import App from './App';
import { LenisProvider } from './context/LenisContext';
import { RouterProvider } from './context/RouterContext';
import { CartProvider } from './context/CartContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LenisProvider>
      <RouterProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </RouterProvider>
    </LenisProvider>
  </StrictMode>
);
