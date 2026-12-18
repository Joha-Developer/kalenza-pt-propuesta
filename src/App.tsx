import { useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CodOrderModal, type DirectCheckoutItem } from './components/CodOrderModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SearchModal } from './components/SearchModal';
import { useRouter } from './context/RouterContext';
import { CategoryPage } from './pages/CategoryPage';
import { HomePage } from './pages/HomePage';
import { InfoPage } from './pages/InfoPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProductPage } from './pages/ProductPage';

export default function App() {
  const { route } = useRouter();
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [codOpen, setCodOpen] = useState(false);
  const [directItem, setDirectItem] = useState<DirectCheckoutItem | null>(null);

  const handleOpenCart = () => setCartOpen(true);

  const handleCartCheckout = () => {
    setDirectItem(null);
    setCodOpen(true);
  };

  const handleDirectOrder = (item: DirectCheckoutItem) => {
    setDirectItem(item);
    setCodOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-base)] text-[var(--ink-primary)]">
      <Header
        onOpenCart={handleOpenCart}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        {route.type === 'home' && <HomePage onOpenCart={handleOpenCart} />}
        {route.type === 'category' && (
          <CategoryPage slug={route.slug} onOpenCart={handleOpenCart} />
        )}
        {route.type === 'product' && (
          <ProductPage
            slug={route.slug}
            onOpenCart={handleOpenCart}
            onDirectOrder={handleDirectOrder}
          />
        )}
        {route.type === 'info' && <InfoPage slug={route.slug} />}
        {route.type === 'not-found' && (
          <NotFoundPage onOpenCart={handleOpenCart} />
        )}
      </main>

      <Footer />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={handleCartCheckout}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

      <CodOrderModal
        isOpen={codOpen}
        onClose={() => {
          setCodOpen(false);
          setDirectItem(null);
        }}
        directItem={directItem}
      />
    </div>
  );
}
