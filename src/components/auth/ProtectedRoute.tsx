// ==============================================================================
// MultiStore Route Guard (Phase 2: Authentication Only)
// Protects routes against unauthenticated and unauthorized role access
// ==============================================================================

import React from 'react';
import { Navigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import type { UserRole } from '../../lib/supabase/types';
import { ShieldAlert, ArrowLeft, Store, LogIn } from 'lucide-react';
import { Button } from '../ui/Button';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
  redirectTo?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  allowedRoles,
  redirectTo = '/login'
}) => {
  const { user, role, loading, isCustomer } = useAuth();
  const location = useLocation();

  // 1. Loading state (smooth, non-disruptive)
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF9F5]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-emerald-200 border-t-emerald-700 rounded-full animate-spin" />
          <p className="text-xs font-bold text-slate-500 font-['Outfit'] uppercase tracking-widest">
            Authenticating MultiStore Session...
          </p>
        </div>
      </div>
    );
  }

  // 2. Unauthenticated: Redirect to login with returnUrl
  if (!user) {
    return (
      <Navigate
        to={`${redirectTo}?returnUrl=${encodeURIComponent(location.pathname + location.search)}`}
        replace
      />
    );
  }

  // 3. Role authorization check
  if (allowedRoles && role && !allowedRoles.includes(role)) {
    const isTryingMerchantRoute = allowedRoles.includes('merchant');
    const isTryingAdminRoute = allowedRoles.includes('admin') && allowedRoles.length === 1;

    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF8FF] px-4 py-12 font-sans">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-purple-100 shadow-xl text-center space-y-6 animate-in fade-in zoom-in-95 duration-200">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto shadow-2xs">
            <ShieldAlert className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-black text-slate-900 font-['Outfit'] tracking-tight">
              Access Restricted
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isTryingMerchantRoute && isCustomer && (
                <>
                  You are logged in as a <strong>Customer</strong>. This area is reserved for verified shopkeepers and counter merchants.
                </>
              )}
              {isTryingAdminRoute && (
                <>
                  This console requires <strong>Administrator</strong> privileges. Your current role is{' '}
                  <strong className="capitalize">{role}</strong>.
                </>
              )}
              {!isTryingMerchantRoute && !isTryingAdminRoute && (
                <>
                  Your account role (<strong className="capitalize">{role}</strong>) does not have permission to view this page.
                </>
              )}
            </p>
          </div>

          <div className="p-3 bg-purple-50/60 rounded-2xl border border-purple-100/80 text-xs text-purple-900 font-medium">
            Signed in as: <strong className="font-bold">{user.email}</strong>
          </div>

          <div className="space-y-2.5 pt-2">
            {isCustomer && isTryingMerchantRoute && (
              <Button
                to="/merchant/onboarding"
                variant="primary"
                fullWidth
                leftIcon={<Store className="w-4 h-4" />}
              >
                Register as a Merchant
              </Button>
            )}

            <Button
              to="/login"
              variant="outline"
              fullWidth
              leftIcon={<LogIn className="w-4 h-4" />}
            >
              Switch Account
            </Button>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors pt-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Home</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
