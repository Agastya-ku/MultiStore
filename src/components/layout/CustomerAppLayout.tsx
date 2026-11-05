import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from '../ui/BrandLogo';
import { Heart, ShoppingBag, MapPin, QrCode, Store } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const CustomerAppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const { cart, savedShopIds, orders } = useApp();

  const totalCartCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  // Active in-flight order for customer alert bar
  const activeOrder = orders.find((o) =>
    ['PLACED', 'ACCEPTED', 'PACKING', 'READY'].includes(o.status)
  );

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-900 flex flex-col pb-24 md:pb-12 font-sans selection:bg-emerald-200 selection:text-emerald-900">
      
      {/* Top Customer Header */}
      <header className="sticky top-0 z-40 bg-[#FAF9F5]/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          
          <div className="flex items-center gap-3 sm:gap-4">
            <BrandLogo size="sm" showTagline={false} />

            <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-600 font-semibold bg-white px-3 py-1 rounded-xl border border-slate-200 shadow-2xs">
              <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span className="text-slate-900 font-bold">Sector 7, Jodhpur</span>
              <span className="text-slate-400 font-mono text-[11px]">· 800m Radius</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/my-shops"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                location.pathname === '/my-shops'
                  ? 'bg-purple-50 text-purple-900 border-purple-200 shadow-2xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${savedShopIds.length > 0 ? 'fill-purple-600 text-purple-600' : 'text-slate-400'}`} />
              <span className="hidden sm:inline">My Shops</span>
              <span className="text-[10px] bg-purple-100 text-purple-900 px-1.5 py-0.2 rounded-full font-black">
                {savedShopIds.length}
              </span>
            </Link>

            <Link
              to="/cart"
              className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                location.pathname === '/cart'
                  ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Cart</span>
              {totalCartCount > 0 && (
                <span className="text-[10px] bg-amber-400 text-slate-950 font-black px-1.5 py-0.2 rounded-full">
                  {totalCartCount}
                </span>
              )}
            </Link>

            <Link
              to="/"
              className="text-[11px] font-bold text-slate-600 hover:text-slate-900 bg-white px-2.5 py-1.5 rounded-xl border border-slate-200 hidden md:inline-block"
            >
              Home
            </Link>
          </div>

        </div>
      </header>

      {/* In-Flight Active Order Notification Banner */}
      {activeOrder && (
        <div className="bg-slate-900 text-white px-4 py-2.5 border-b border-slate-800 sticky top-[53px] z-30 shadow-md">
          <div className="max-w-4xl mx-auto flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="truncate">
                Active Order <strong className="text-amber-400 font-mono">#{activeOrder.token}</strong> at {activeOrder.shopName}:
              </span>
              <span className="font-extrabold uppercase text-emerald-400 text-[11px] shrink-0">
                {activeOrder.status}
              </span>
            </div>

            <Link
              to={`/order/${activeOrder.id}`}
              className="px-2.5 py-1 bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg font-bold text-[11px] transition-colors shrink-0 ml-2"
            >
              Track Live →
            </Link>
          </div>
        </div>
      )}

      {/* Main Page Body Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6">
        {children}
      </main>

      {/* Mobile Sticky Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 px-4 py-2 flex items-center justify-around shadow-2xl">
        <Link
          to="/shops"
          className={`flex flex-col items-center gap-0.5 text-[11px] font-bold transition-colors ${
            location.pathname === '/shops' ? 'text-emerald-700' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Store className="w-5 h-5" />
          <span>Explore</span>
        </Link>

        <Link
          to="/my-shops"
          className={`flex flex-col items-center gap-0.5 text-[11px] font-bold relative transition-colors ${
            location.pathname === '/my-shops' ? 'text-purple-700' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Heart className={`w-5 h-5 ${savedShopIds.length > 0 ? 'fill-current' : ''}`} />
          <span>My Shops</span>
          {savedShopIds.length > 0 && (
            <span className="absolute -top-0.5 right-1 w-2 h-2 rounded-full bg-purple-600"></span>
          )}
        </Link>

        <Link
          to="/cart"
          className={`flex flex-col items-center gap-0.5 text-[11px] font-bold relative transition-colors ${
            location.pathname === '/cart' ? 'text-emerald-700' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <ShoppingBag className="w-5 h-5" />
          <span>Cart</span>
          {totalCartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-amber-500 text-slate-900 text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
              {totalCartCount}
            </span>
          )}
        </Link>

        <Link
          to="/"
          className="flex flex-col items-center gap-0.5 text-[11px] font-bold text-slate-500 hover:text-slate-800"
        >
          <QrCode className="w-5 h-5 text-slate-400" />
          <span>About</span>
        </Link>
      </nav>

    </div>
  );
};
