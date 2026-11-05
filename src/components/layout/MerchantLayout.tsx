import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from '../ui/BrandLogo';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Package,
  Layers,
  Users,
  QrCode,
  Settings,
  Bell,
  Volume2,
  VolumeX,
  Menu,
  X,
  Store,
  ArrowRight,
  TrendingUp,
  Boxes,
  LogOut
} from 'lucide-react';

export const MerchantLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { profile, signOut } = useAuth();
  const { currentMerchantShop, updateShopStatus, shops, setCurrentMerchantShopId, orders } = useApp();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate('/login', { replace: true });
  };

  const activeOrdersCount = orders.filter(
    (o) => o.shopId === currentMerchantShop.id && ['PLACED', 'ACCEPTED', 'PACKING'].includes(o.status)
  ).length;

  const navLinks = [
    { label: 'Counter Console', path: '/merchant/dashboard', icon: LayoutDashboard, count: activeOrdersCount },
    { label: 'Active Orders', path: '/merchant/orders', icon: Package, count: activeOrdersCount },
    { label: 'Products & Prices', path: '/merchant/products', icon: Layers },
    { label: 'Rush-Hour Stock', path: '/merchant/inventory', icon: Boxes },
    { label: 'Regular Customers', path: '/merchant/customers', icon: Users },
    { label: 'Peak Rush Hours', path: '/merchant/analytics', icon: TrendingUp },
    { label: 'Print QR Standee', path: '/merchant/qr', icon: QrCode },
    { label: 'Store Settings', path: '/merchant/settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-[#FCFBFF] text-slate-900 flex flex-col md:flex-row font-sans selection:bg-purple-200 selection:text-purple-950">
      
      {/* Sidebar for Desktop (Light Lavender #F7F4FF) */}
      <aside className="hidden md:flex flex-col w-64 bg-[#F7F4FF] border-r border-purple-100/90 shrink-0 shadow-2xs">
        
        {/* Brand & Store Selector */}
        <div className="p-5 border-b border-purple-100 space-y-3 bg-white/50">
          <div className="flex items-center justify-between">
            <BrandLogo variant="dark" size="sm" showTagline={false} />
            <span className="text-[10px] font-mono font-extrabold bg-purple-100 text-purple-900 px-2 py-0.5 rounded-md border border-purple-200">
              COUNTER OS
            </span>
          </div>

          {/* Store Switcher */}
          <div className="pt-2">
            <label className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block mb-1">
              Active Store Counter
            </label>
            <select
              value={currentMerchantShop.id}
              onChange={(e) => setCurrentMerchantShopId(e.target.value)}
              aria-label="Active Store Counter"
              className="w-full bg-white border border-purple-200 text-xs font-extrabold text-slate-900 rounded-xl px-2.5 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-2xs cursor-pointer"
            >
              {shops.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.imageEmoji} {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-[#EDE9FE] text-[#6D28D9] shadow-2xs font-extrabold border-l-4 border-[#7C3AED]'
                    : 'text-slate-600 hover:text-purple-950 hover:bg-purple-100/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#7C3AED]' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.count !== undefined && item.count > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-purple-600 text-white font-mono font-black text-[10px]">
                    {item.count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Direct Customer View & Store Status */}
        <div className="p-4 border-t border-purple-100 space-y-3 bg-white/80">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  currentMerchantShop.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'
                }`}
              ></span>
              <span className="text-xs font-extrabold text-slate-900">
                {currentMerchantShop.isOpen ? 'Accepting Orders' : 'Store Paused'}
              </span>
            </div>

            <button
              onClick={() => updateShopStatus(currentMerchantShop.id, !currentMerchantShop.isOpen)}
              className={`text-[10px] font-extrabold px-2 py-1 rounded-lg border transition-colors cursor-pointer ${
                currentMerchantShop.isOpen
                  ? 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              {currentMerchantShop.isOpen ? 'Pause Store' : 'Resume Open'}
            </button>
          </div>

          <Link
            to={`/shop/${currentMerchantShop.id}`}
            target="_blank"
            className="flex items-center justify-between text-[11px] font-bold text-purple-700 hover:text-purple-900 pt-1 transition-colors"
          >
            <span>View Public Storefront</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </aside>

      {/* Top Mobile Bar */}
      <div className="md:hidden bg-white border-b border-purple-100 p-3.5 flex items-center justify-between sticky top-0 z-40 shadow-2xs">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 bg-purple-50 text-purple-900 rounded-xl"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div>
            <div className="font-black text-slate-900 text-xs font-['Outfit'] flex items-center gap-1.5">
              <span>{currentMerchantShop.imageEmoji}</span>
              <span>{currentMerchantShop.name}</span>
            </div>
            <span className="text-[10px] text-emerald-700 font-bold">● Counter OS Active</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {activeOrdersCount > 0 && (
            <Link
              to="/merchant/orders"
              className="px-2.5 py-1 bg-purple-600 text-white text-[10px] font-black rounded-lg flex items-center gap-1 animate-pulse"
            >
              <Bell className="w-3 h-3" />
              <span>{activeOrdersCount} New</span>
            </Link>
          )}

          <Link
            to="/shops"
            className="px-2.5 py-1 bg-purple-50 text-purple-900 text-[11px] font-bold rounded-lg border border-purple-200"
          >
            App
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F7F4FF] border-b border-purple-100 p-4 space-y-3 z-30 animate-in slide-in-from-top-2 shadow-lg">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`p-3 rounded-2xl text-xs font-bold flex items-center gap-2.5 border transition-all ${
                    isActive
                      ? 'bg-[#EDE9FE] text-[#6D28D9] border-purple-300 font-black shadow-xs'
                      : 'bg-white text-slate-700 border-purple-100 hover:bg-purple-50'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#7C3AED]' : 'text-slate-400'}`} />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="pt-2 border-t border-purple-100 flex items-center justify-between">
            <span className="text-xs text-slate-600 font-bold">Store Status:</span>
            <button
              onClick={() => updateShopStatus(currentMerchantShop.id, !currentMerchantShop.isOpen)}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs ${
                currentMerchantShop.isOpen ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              }`}
            >
              {currentMerchantShop.isOpen ? 'Pause Store' : 'Open Store'}
            </button>
          </div>
        </div>
      )}

      {/* Main Merchant Content Canvas */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Subheader Toolbar */}
        <header className="hidden md:flex items-center justify-between px-8 py-3.5 bg-white border-b border-purple-100/80 text-xs shadow-2xs">
          <div className="flex items-center gap-2 text-slate-600">
            <span>Merchant:</span>
            <strong className="text-slate-900 font-extrabold">{profile?.full_name || currentMerchantShop.name}</strong>
            <span>·</span>
            <span className="text-purple-700 font-semibold">{currentMerchantShop.name} Counter</span>
            <span className="px-1.5 py-0.5 rounded bg-purple-100 text-purple-900 font-mono text-[10px] font-black uppercase">
              {profile?.role || 'Merchant'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF8FF] text-slate-700 hover:text-slate-900 border border-purple-100 text-xs font-semibold cursor-pointer transition-colors"
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-purple-600" /> : <VolumeX className="w-3.5 h-3.5 text-slate-400" />}
              <span>{soundEnabled ? 'Alert Chime On' : 'Muted'}</span>
            </button>

            <Link
              to="/merchant/onboarding"
              className="text-xs font-bold text-purple-700 hover:text-purple-900 hover:underline flex items-center gap-1"
            >
              <Store className="w-3.5 h-3.5" />
              <span>Onboard New Branch</span>
            </Link>

            <button
              onClick={handleSignOut}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 text-xs font-bold transition-colors cursor-pointer"
              title="Log out of Counter Console"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </header>

        {/* Main Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto overflow-y-auto">
          {children}
        </main>

      </div>

    </div>
  );
};
