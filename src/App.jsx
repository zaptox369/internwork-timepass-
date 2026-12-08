import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import TextureOverlay from './views/components/TextureOverlay';
import OpeningCurtain from './views/components/OpeningCurtain';
import ScrollToTop from './views/components/ScrollToTop';
import Navbar from './views/components/Navbar';
import Footer from './views/components/Footer';
import HomePage from './views/pages/HomePage';
import ProductsPage from './views/pages/ProductsPage';
import ProductDetailPage from './views/pages/ProductDetailPage';
import CartPage from './views/pages/CartPage';
import CheckoutPage from './views/pages/CheckoutPage';
import LoginPage from './views/pages/LoginPage';
import RegisterPage from './views/pages/RegisterPage';
import NotFoundPage from './views/pages/NotFoundPage';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <ScrollToTop />
          <OpeningCurtain />
          <TextureOverlay />
          <div className="min-h-screen flex flex-col bg-beige text-ink">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/products/:id" element={<ProductDetailPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}
