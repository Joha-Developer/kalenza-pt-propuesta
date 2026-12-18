import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/newsreader';
import '@fontsource-variable/plus-jakarta-sans';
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
