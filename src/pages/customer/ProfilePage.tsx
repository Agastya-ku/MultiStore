// ==============================================================================
// MultiStore Customer Profile Page (Phase 2 & Phase 7: Profile & Real Order History)
// View & update profile details and inspect real historical counter orders
// ==============================================================================

import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MarketingNavbar } from '../../components/layout/MarketingNavbar';
import { Footer } from '../../components/layout/Footer';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { orderService } from '../../services';
import type { Order } from '../../types';
import {
  User,
  Mail,
  Phone,
  Shield,
  Calendar,
  LogOut,
  ShoppingBag,
  Heart,
  Store,
  CheckCircle2,
  AlertCircle,
  Clock,
  PackageCheck
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { user, profile, updateProfile, signOut, isMerchant } = useAuth();
  const { savedShopIds } = useApp();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(profile?.full_name || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  
  // Real database customer orders
  const [customerOrders, setCustomerOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState<boolean>(true);

  const loadOrders = useCallback(async () => {
    if (!user?.id) return;
    setLoadingOrders(true);
    try {
      const liveOrders = await orderService.getCustomerOrders(user.id);
      setCustomerOrders(liveOrders);
    } catch (err) {
      console.error('Failed to load customer orders:', err);
    } finally {
      setLoadingOrders(false);
    }
  }, [user?.id]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setToast({ type: 'error', message: 'Full name cannot be empty.' });
      return;
    }

    setSaving(true);
    setToast(null);

    const { error } = await updateProfile({
      full_name: fullName.trim(),
      phone: phone.trim() || undefined
    });

    setSaving(false);
    if (error) {
      setToast({ type: 'error', message: error.message || 'Failed to update profile.' });
    } else {
      setToast({ type: 'success', message: 'Profile updated successfully!' });
      setTimeout(() => setToast(null), 3000);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/', { replace: true });
  };

  const memberSince = profile?.created_at
    ? new Date(profile.created_at).toLocaleDateString('en-IN', {
        month: 'short',
        year: 'numeric'
      })
    : 'Recently';

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'PLACED':
        return <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-amber-100 text-amber-800">Order Placed</span>;
      case 'ACCEPTED':
        return <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-blue-100 text-blue-800">Accepted</span>;
      case 'PACKING':
        return <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-purple-100 text-purple-800">Packing</span>;
      case 'READY':
        return <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 font-mono">Ready for Pickup</span>;
      case 'PICKED_UP':
        return <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-slate-100 text-slate-700">Completed</span>;
      case 'CANCELLED':
        return <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-rose-100 text-rose-800">Cancelled</span>;
      default:
        return <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-slate-100 text-slate-700">{status}</span>;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-900 flex flex-col font-sans">
      <MarketingNavbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
        
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 font-['Outfit'] tracking-tight">
              My Account & Profile
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Manage your personal details and view your local pre-order activity.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {isMerchant && (
              <Button
                to="/merchant/dashboard"
                variant="primary"
                size="sm"
                leftIcon={<Store className="w-3.5 h-3.5" />}
                className="!bg-purple-800 hover:!bg-purple-900"
              >
                Counter Console
              </Button>
            )}

            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-rose-700 hover:text-rose-800 hover:bg-rose-50 border border-rose-200 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Status Toast */}
        {toast && (
          <div
            className={`p-3.5 rounded-2xl border text-xs font-bold flex items-center gap-2.5 animate-in fade-in ${
              toast.type === 'success'
                ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                : 'bg-rose-50 text-rose-900 border-rose-200'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <p>{toast.message}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Left Column: Profile Card */}
          <Card variant="white" padding="lg" className="space-y-6 flex flex-col items-center text-center">
            <div className="relative">
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-800 text-white flex items-center justify-center text-3xl font-black font-['Outfit'] shadow-lg shadow-emerald-800/20">
                {profile?.full_name?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase() || 'U'}
              </div>
              <span className="absolute -bottom-1 -right-1 px-2 py-0.5 rounded-md bg-amber-400 text-slate-900 font-extrabold text-[10px] uppercase tracking-wider shadow-xs border-2 border-white">
                {profile?.role || 'Customer'}
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-black text-slate-900 font-['Outfit']">
                {profile?.full_name || 'MultiStore Member'}
              </h3>
              <p className="text-xs text-slate-500 font-mono">
                {user?.email}
              </p>
            </div>

            <div className="w-full pt-4 border-t border-slate-100 space-y-2.5 text-xs text-left">
              <div className="flex items-center justify-between text-slate-600">
                <span className="flex items-center gap-2">
                  <Shield className="w-3.5 h-3.5 text-slate-400" />
                  <span>Account Role</span>
                </span>
                <span className="font-extrabold capitalize text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md">
                  {profile?.role || 'Customer'}
                </span>
              </div>

              <div className="flex items-center justify-between text-slate-600">
                <span className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>Member Since</span>
                </span>
                <span className="font-bold text-slate-900">{memberSince}</span>
              </div>
            </div>

            {/* Quick stats */}
            <div className="w-full grid grid-cols-2 gap-2 pt-2">
              <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-100 text-center">
                <span className="block text-xl font-black text-emerald-900 font-['Outfit']">
                  {customerOrders.length}
                </span>
                <span className="text-[10px] font-bold text-emerald-700">Total Orders</span>
              </div>

              <div className="p-3 rounded-2xl bg-purple-50/70 border border-purple-100 text-center">
                <span className="block text-xl font-black text-purple-900 font-['Outfit']">
                  {savedShopIds.length}
                </span>
                <span className="text-[10px] font-bold text-purple-700">Saved Shops</span>
              </div>
            </div>
          </Card>

          {/* Right Column: Edit Profile Form & Activity Links */}
          <div className="md:col-span-2 space-y-6">
            <Card variant="white" padding="lg" className="space-y-6">
              <div>
                <h3 className="text-base font-black text-slate-900 font-['Outfit']">
                  Personal Information
                </h3>
                <p className="text-xs text-slate-500">
                  Update your contact details for smooth store counter pickups.
                </p>
              </div>

              <form onSubmit={handleUpdate} className="space-y-4">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      placeholder="Your full name"
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-slate-50/50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white transition-all text-slate-900"
                    />
                  </div>
                </div>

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
                      value={user?.email || ''}
                      disabled
                      aria-label="Email Address"
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-slate-100 border border-slate-200 rounded-xl text-slate-500 cursor-not-allowed font-mono"
                    />
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 block">
                    Account email is managed through Supabase Auth.
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                    Mobile Phone Number
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Phone className="w-4 h-4" />
                    </div>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98290 12345"
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-slate-50/50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white transition-all text-slate-900"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={saving}
                  >
                    {saving ? 'Saving Changes...' : 'Save Profile Changes'}
                  </Button>
                </div>
              </form>
            </Card>

            {/* Quick Links Card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                to="/my-shops"
                className="p-4 bg-white rounded-2xl border border-slate-200/80 hover:border-emerald-300 hover:shadow-md transition-all flex items-center gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Heart className="w-5 h-5 fill-purple-600 text-purple-600" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900 font-['Outfit']">
                    My Saved Shops
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    {savedShopIds.length} neighborhood stores pinned
                  </p>
                </div>
              </Link>

              <Link
                to="/shops"
                className="p-4 bg-white rounded-2xl border border-slate-200/80 hover:border-purple-300 hover:shadow-md transition-all flex items-center gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900 font-['Outfit']">
                    Explore Local Catalog
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Find fresh milk, paneer & staples
                  </p>
                </div>
              </Link>
            </div>

          </div>

        </div>

        {/* Real Customer Order History Section */}
        <Card variant="white" padding="lg" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-lg font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
                <PackageCheck className="w-5 h-5 text-emerald-700" />
                <span>My Order History</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Real database record of your counter pickups and store tokens
              </p>
            </div>
            {loadingOrders && (
              <span className="text-xs text-emerald-700 font-mono animate-pulse">
                Fetching orders...
              </span>
            )}
          </div>

          {customerOrders.length === 0 && !loadingOrders ? (
            <div className="text-center py-10 space-y-3">
              <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-sm font-bold text-slate-700">No orders placed yet</p>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Explore local shops, order ahead in 1 tap, and skip the counter lines.
              </p>
              <Button to="/shops" variant="outline" size="sm">
                Explore Nearby Shops
              </Button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {customerOrders.map((order) => (
                <div
                  key={order.id}
                  className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/40 hover:bg-white hover:border-emerald-200 hover:shadow-xs transition-all space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-black font-mono text-slate-900 bg-white px-2 py-1 rounded-lg border border-slate-200">
                        #{order.orderNumber || order.token}
                      </span>
                      <span className="text-xs font-bold text-slate-800">
                        {order.shopName || 'Local Shop'}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(order.createdAt).toLocaleDateString('en-IN', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {order.pickupCode && (
                        <span className="text-[10px] font-mono font-black text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                          CODE: {order.pickupCode}
                        </span>
                      )}
                      {getStatusBadge(order.status)}
                    </div>
                  </div>

                  {/* Items snapshot */}
                  <div className="flex flex-wrap items-center justify-between text-xs pt-1 border-t border-slate-100 gap-2">
                    <div className="text-slate-600 truncate max-w-md">
                      {order.items?.map((item) => `${item.productName || item.productNameSnapshot || 'Item'} × ${item.quantity}`).join(', ') || 'Grocery items'}
                    </div>
                    <div className="font-mono font-black text-slate-900 shrink-0">
                      ₹{order.total?.toFixed(2) ?? '0.00'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

      </main>

      <Footer />
    </div>
  );
};
