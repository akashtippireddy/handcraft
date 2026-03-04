import React, { useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import './App.css';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { products } from './data/products';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductsGrid from './components/ProductsGrid';
import QuickViewModal from './components/modals/QuickViewModal';
import CartModal from './components/modals/CartModal';
import LoginPage from './pages/LoginPage';
import PaymentPage from './pages/PaymentPage';
import AdminPage from './pages/AdminPage';
import CreateAccountPage from './pages/CreateAccountPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';

const PlaceholderPage = ({ title, description }) => (
  <section className="products-section" style={{ paddingTop: 'calc(var(--nav-height) + 2rem)' }}>
    <h2 className="section-title">{title}</h2>
    <p>{description}</p>
  </section>
);

const HomePage = ({ onQuickView }) => (
  <>
    <Hero />
    <ProductsGrid products={products} onQuickView={onQuickView} />
  </>
);

const ProductsPage = ({ onQuickView }) => (
  <section className="products-section" style={{ paddingTop: 'calc(var(--nav-height) + 2rem)' }}>
    <h2 className="section-title">Our Collection</h2>
    <ProductsGrid products={products} onQuickView={onQuickView} />
  </section>
);

// Main App inner content, behind authentication
function AppShell() {
  const { isAuthenticated, userType } = useAuth();
  const navigate = useNavigate();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/create-account" element={<CreateAccountPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  const isAdmin = userType === 'admin';

  return (
    <div className="app">
      <Navbar onCartClick={() => setIsCartOpen(true)} />

      <Routes>
        {isAdmin ? (
          <>
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </>
        ) : (
          <>
            <Route path="/" element={<HomePage onQuickView={setSelectedProduct} />} />
            <Route path="/products" element={<ProductsPage onQuickView={setSelectedProduct} />} />
            <Route
              path="/artisans"
              element={
                <PlaceholderPage
                  title="Artisans"
                  description="Meet our artisan community. This section can be expanded with artisan profiles."
                />
              }
            />
            <Route
              path="/about"
              element={
                <PlaceholderPage
                  title="About Us"
                  description="HASTAKARYA connects makers and buyers while preserving traditional craft heritage."
                />
              }
            />
            <Route
              path="/contact"
              element={
                <PlaceholderPage
                  title="Contact"
                  description="Reach us for partnership, support, or custom orders."
                />
              }
            />
            <Route path="/payment" element={<PaymentPage onBack={() => navigate('/')} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        )}
      </Routes>
      
      {!isAdmin && (
        <>
          <CartModal 
            isOpen={isCartOpen} 
            onClose={() => setIsCartOpen(false)}
            onCheckout={() => navigate('/payment')}
          />

          <QuickViewModal 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
          />
        </>
      )}
    </div>
  );
}

// Root App component with providers
function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppShell />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
