// ==============================================================================
// MultiStore Login Page (Phase 2: Authentication Only)
// Customer and Merchant authentication with role-aware redirection
// ==============================================================================

import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { BrandLogo } from '../../components/ui/BrandLogo';
import { Button } from '../../components/ui/Button';
import { Store, User, Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { signIn, role } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const returnUrl = searchParams.get('returnUrl');
  const initialRole = searchParams.get('role') === 'merchant' ? 'merchant' : 'customer';
  const initialEmail = searchParams.get('email') || '';

  const [activeTab, setActiveTab] = useState<'customer' | 'merchant'>(initialRole);
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setLoading(true);
    setError(null);

    const { error: signInError } = await signIn(email, password);

    if (signInError) {
      setError(signInError.message || 'Invalid email or password.');
      setLoading(false);
      return;
    }

    // Redirect to requested URL, or role-based default route
    if (returnUrl) {
      navigate(returnUrl, { replace: true });
    } else if (activeTab === 'merchant' || role === 'merchant') {
      navigate('/merchant/dashboard', { replace: true });
    } else {
      navigate('/shops', { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <div className="flex justify-center">
          <BrandLogo size="lg" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit'] tracking-tight">
          Welcome to MultiStore
        </h2>
        <p className="text-xs text-slate-600">
          Sign in to access your pre-orders, favorite kirana stores, or store counter console.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
        <div className="bg-white py-8 px-6 sm:px-10 rounded-3xl shadow-xl border border-slate-200/80 space-y-6">
          
          {/* Account Role Selector Tabs */}
          <div className="grid grid-cols-2 p-1 bg-slate-100/80 rounded-2xl border border-slate-200/70 text-xs font-bold">
            <button
              type="button"
              onClick={() => setActiveTab('customer')}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-xl transition-all cursor-pointer ${
                activeTab === 'customer'
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Customer</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('merchant')}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-xl transition-all cursor-pointer ${
                activeTab === 'merchant'
                  ? 'bg-purple-800 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span>Merchant Counter</span>
            </button>
          </div>

          {/* Quick Demo Access Pills */}
          <div className="p-3 bg-slate-50 border border-slate-200/90 rounded-2xl space-y-2">
            <div className="flex items-center justify-between text-[11px] font-black text-slate-700 uppercase tracking-wider">
              <span>⚡ Quick Demo Credentials</span>
              <span className="text-[10px] text-purple-700 font-bold">1-Click Fill</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('merchant');
                  setEmail('merchant@multistore.in');
                  setPassword('Merchant@123');
                }}
                className="p-2 text-left bg-white hover:bg-purple-50/70 border border-purple-200/90 rounded-xl transition-all cursor-pointer shadow-2xs"
              >
                <div className="font-extrabold text-[11px] text-purple-950 flex items-center gap-1">
                  <Store className="w-3 h-3 text-purple-700" /> Merchant
                </div>
                <div className="text-[10px] text-slate-500 font-mono truncate">merchant@multistore.in</div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('customer');
                  setEmail('customer@multistore.in');
                  setPassword('Customer@123');
                }}
                className="p-2 text-left bg-white hover:bg-emerald-50/70 border border-emerald-200/90 rounded-xl transition-all cursor-pointer shadow-2xs"
              >
                <div className="font-extrabold text-[11px] text-emerald-950 flex items-center gap-1">
                  <User className="w-3 h-3 text-emerald-700" /> Customer
                </div>
                <div className="text-[10px] text-slate-500 font-mono truncate">customer@multistore.in</div>
              </button>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2 text-rose-800 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
              <p className="font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={activeTab === 'merchant' ? 'merchant@store.in' : 'customer@gmail.com'}
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-slate-50/50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white transition-all text-slate-900 placeholder:text-slate-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-slate-50/50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white transition-all text-slate-900 placeholder:text-slate-400"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              fullWidth
              disabled={loading}
              className={`!py-3 ${activeTab === 'merchant' ? '!bg-purple-800 hover:!bg-purple-900' : '!bg-emerald-700 hover:!bg-emerald-800'}`}
            >
              {loading ? (
                'Signing In...'
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <span>Sign In as {activeTab === 'merchant' ? 'Merchant' : 'Customer'}</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </Button>
          </form>

          <div className="pt-4 border-t border-slate-100 text-center space-y-2">
            <p className="text-xs text-slate-500">
              Don't have an account yet?{' '}
              <Link
                to={`/signup?role=${activeTab}${returnUrl ? `&returnUrl=${encodeURIComponent(returnUrl)}` : ''}`}
                className="font-extrabold text-emerald-700 hover:underline"
              >
                Create Account
              </Link>
            </p>

            <Link
              to="/"
              className="inline-block text-[11px] font-bold text-slate-400 hover:text-slate-600 transition-colors"
            >
              ← Back to MultiStore Homepage
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};
