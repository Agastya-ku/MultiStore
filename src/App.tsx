import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AuthProvider } from './context/AuthContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { ProtectedRoute } from './components/auth/ProtectedRoute';

// Authentication Pages
import { LoginPage } from './pages/auth/LoginPage';
import { SignupPage } from './pages/auth/SignupPage';

// Marketing Pages
import { LandingPage } from './pages/LandingPage';
import { HowItWorksPage } from './pages/marketing/HowItWorksPage';
import { ForCustomersPage } from './pages/marketing/ForCustomersPage';
import { ForShopkeepersPage } from './pages/marketing/ForShopkeepersPage';
import { PricingPage } from './pages/marketing/PricingPage';
import { AboutPage } from './pages/marketing/AboutPage';
import { FAQPage } from './pages/marketing/FAQPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Customer Experience Pages
import { ShopsDirectoryPage } from './pages/customer/ShopsDirectoryPage';
import { ShopDetailPage } from './pages/customer/ShopDetailPage';
import { MyShopsPage } from './pages/customer/MyShopsPage';
import { CartPage } from './pages/customer/CartPage';
import { OrderStatusPage } from './pages/customer/OrderStatusPage';
import { PickupPassPage } from './pages/customer/PickupPassPage';
import { ProfilePage } from './pages/customer/ProfilePage';

// Merchant Experience Pages
import { MerchantLandingPage } from './pages/merchant/MerchantLandingPage';
import { MerchantOnboardingPage } from './pages/merchant/MerchantOnboardingPage';
import { MerchantDashboardPage } from './pages/merchant/MerchantDashboardPage';
import { MerchantOrdersPage } from './pages/merchant/MerchantOrdersPage';
import { MerchantProductsPage } from './pages/merchant/MerchantProductsPage';
import { MerchantInventoryPage } from './pages/merchant/MerchantInventoryPage';
import { MerchantCustomersPage } from './pages/merchant/MerchantCustomersPage';
import { MerchantAnalyticsPage } from './pages/merchant/MerchantAnalyticsPage';
import { MerchantQRPage } from './pages/merchant/MerchantQRPage';
import { MerchantSettingsPage } from './pages/merchant/MerchantSettingsPage';

// Admin Pages
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppProvider>
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Routes>
              {/* Authentication Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />

              {/* Marketing Storytelling Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/for-customers" element={<ForCustomersPage />} />
              <Route path="/for-shopkeepers" element={<ForShopkeepersPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/faq" element={<FAQPage />} />

              {/* Customer Experience Routes */}
              <Route path="/shops" element={<ShopsDirectoryPage />} />
              <Route path="/shop/:shopId" element={<ShopDetailPage />} />
              <Route path="/my-shops" element={<MyShopsPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/order/:orderId" element={<OrderStatusPage />} />
              <Route path="/pickup/:orderId" element={<PickupPassPage />} />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute allowedRoles={['customer', 'merchant', 'admin']}>
                    <ProfilePage />
                  </ProtectedRoute>
                }
              />

              {/* Merchant OS Experience Routes (Protected for Merchants & Admins) */}
              <Route path="/merchant" element={<MerchantLandingPage />} />
              <Route
                path="/merchant/onboarding"
                element={
                  <ProtectedRoute allowedRoles={['merchant', 'admin']}>
                    <MerchantOnboardingPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/merchant/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['merchant', 'admin']}>
                    <MerchantDashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/merchant/orders"
                element={
                  <ProtectedRoute allowedRoles={['merchant', 'admin']}>
                    <MerchantOrdersPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/merchant/products"
                element={
                  <ProtectedRoute allowedRoles={['merchant', 'admin']}>
                    <MerchantProductsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/merchant/inventory"
                element={
                  <ProtectedRoute allowedRoles={['merchant', 'admin']}>
                    <MerchantInventoryPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/merchant/customers"
                element={
                  <ProtectedRoute allowedRoles={['merchant', 'admin']}>
                    <MerchantCustomersPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/merchant/analytics"
                element={
                  <ProtectedRoute allowedRoles={['merchant', 'admin']}>
                    <MerchantAnalyticsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/merchant/qr"
                element={
                  <ProtectedRoute allowedRoles={['merchant', 'admin']}>
                    <MerchantQRPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/merchant/settings"
                element={
                  <ProtectedRoute allowedRoles={['merchant', 'admin']}>
                    <MerchantSettingsPage />
                  </ProtectedRoute>
                }
              />

              {/* Admin Console Route (Protected for Admins Only) */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboardPage />
                  </ProtectedRoute>
                }
              />

              {/* 404 Not Found Fallback */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </BrowserRouter>
        </AppProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
};

export default App;
