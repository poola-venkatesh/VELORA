import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ToastProvider } from '@/context/ToastContext';
import { AuthProvider } from '@/context/AuthContext';
import { StoreProvider } from '@/context/StoreContext';
import { Layout } from '@/components/layout/Layout';
import { HomePage } from '@/pages/HomePage';
import { CollectionsPage } from '@/pages/CollectionsPage';
import { NewArrivalsPage } from '@/pages/NewArrivalsPage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { CartPage } from '@/pages/CartPage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import { WishlistPage } from '@/pages/WishlistPage';
import { LoginPage } from '@/pages/LoginPage';
import { SignupPage } from '@/pages/SignupPage';
import { AccountPage } from '@/pages/AccountPage';
import { AboutPage } from '@/pages/AboutPage';
import { PolicyPage } from '@/pages/PolicyPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { Notifications } from '@/components/common/Notifications';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const AppRoutes: React.FC = () => {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Split-screen dedicated auth pages without global chrome */}
        <Route
          path="/login"
          element={
            <>
              <LoginPage />
              <Notifications />
            </>
          }
        />
        <Route
          path="/signup"
          element={
            <>
              <SignupPage />
              <Notifications />
            </>
          }
        />

        {/* Storefront & Policy Routes */}
        <Route
          path="/"
          element={
            <Layout>
              <HomePage />
            </Layout>
          }
        />
        <Route
          path="/collections"
          element={
            <Layout>
              <CollectionsPage />
            </Layout>
          }
        />
        <Route
          path="/new-arrivals"
          element={
            <Layout>
              <NewArrivalsPage />
            </Layout>
          }
        />
        <Route
          path="/product/:slug"
          element={
            <Layout>
              <ProductDetailPage />
            </Layout>
          }
        />
        <Route
          path="/cart"
          element={
            <Layout>
              <CartPage />
            </Layout>
          }
        />
        <Route
          path="/checkout"
          element={
            <Layout>
              <CheckoutPage />
            </Layout>
          }
        />
        <Route
          path="/wishlist"
          element={
            <Layout>
              <WishlistPage />
            </Layout>
          }
        />
        <Route
          path="/account"
          element={
            <Layout>
              <AccountPage />
            </Layout>
          }
        />
        <Route
          path="/about"
          element={
            <Layout>
              <AboutPage />
            </Layout>
          }
        />
        <Route
          path="/support"
          element={
            <Layout>
              <PolicyPage type="support" />
            </Layout>
          }
        />
        <Route
          path="/contact"
          element={
            <Layout>
              <PolicyPage type="contact" />
            </Layout>
          }
        />
        <Route
          path="/shipping-policy"
          element={
            <Layout>
              <PolicyPage type="shipping" />
            </Layout>
          }
        />
        <Route
          path="/return-policy"
          element={
            <Layout>
              <PolicyPage type="returns" />
            </Layout>
          }
        />
        <Route
          path="/privacy-policy"
          element={
            <Layout>
              <PolicyPage type="privacy" />
            </Layout>
          }
        />
        <Route
          path="/terms"
          element={
            <Layout>
              <PolicyPage type="terms" />
            </Layout>
          }
        />
        <Route
          path="*"
          element={
            <Layout>
              <NotFoundPage />
            </Layout>
          }
        />
      </Routes>
    </>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <StoreProvider>
            <AppRoutes />
          </StoreProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
