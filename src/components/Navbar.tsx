import React, { useState, useEffect } from 'react';
import { Store, QrCode, ShoppingBag, Menu, X, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onOpenMerchantDemo?: () => void;
  onOpenQrScanner?: () => void;
  cartCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenMerchantDemo,
  onOpenQrScanner,
  cartCount = 0
}) => {
  const { user, profile, isMerchant } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF9F5]/90 backdrop-blur-md shadow-sm border-b border-[#E5E4DE]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & Wordmark */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-800 text-white shadow-md shadow-emerald-800/15 group-hover:scale-105 transition-transform">
              <Store className="w-5 h-5" />
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-amber-400 border-2 border-white rounded-full"></span>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-2xl tracking-tight text-slate-900 font-['Outfit'] flex items-center gap-1.5">
                MultiStore
                <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                  Pre-Order
                </span>
              </span>
              <span className="text-[11px] text-slate-500 font-medium tracking-wide">
                Your local shops, always with you
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#how-it-works" className="hover:text-emerald-700 transition-colors">
              How It Works
            </a>
            <a href="#my-shops" className="hover:text-emerald-700 transition-colors">
              My Shops
            </a>
            <a href="#on-my-way" className="hover:text-emerald-700 transition-colors flex items-center gap-1">
              <span>On My Way</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            </a>
            <a href="#price-discovery" className="hover:text-emerald-700 transition-colors">
              Price Discovery
            </a>
            <a href="#shopkeepers" className="hover:text-emerald-700 transition-colors">
              For Shopkeepers
            </a>
            <a href="#pricing" className="hover:text-emerald-700 transition-colors">
              Pricing
            </a>
            <a href="#faq" className="hover:text-emerald-700 transition-colors">
              FAQ
            </a>
          </nav>

          {/* Right Action CTAs */}
          <div className="hidden lg:flex items-center gap-2.5">
            {user ? (
              <a
                href={isMerchant ? '/merchant/dashboard' : '/profile'}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl shadow-xs transition-all hover:border-slate-300"
              >
                <div className="w-5 h-5 rounded-full bg-emerald-700 text-white flex items-center justify-center text-[10px] font-black">
                  {profile?.full_name?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span className="max-w-[100px] truncate">{profile?.full_name || 'Account'}</span>
              </a>
            ) : (
              <a
                href="/login"
                className="px-3 py-2 text-xs font-bold text-slate-700 hover:text-emerald-800 transition-colors"
              >
                Sign In
              </a>
            )}

            {onOpenQrScanner && (
              <button
                onClick={onOpenQrScanner}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg shadow-sm transition-all hover:border-slate-300 cursor-pointer"
                title="Simulate scanning a physical store QR"
              >
                <QrCode className="w-3.5 h-3.5 text-emerald-600" />
                <span>Scan Store QR</span>
              </button>
            )}

            <button
              onClick={() => {
                const el = document.getElementById('shopkeepers');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
                else if (onOpenMerchantDemo) onOpenMerchantDemo();
              }}
              className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-emerald-800 hover:bg-emerald-50 rounded-lg transition-colors border border-transparent hover:border-emerald-200 cursor-pointer"
            >
              For Shopkeepers
            </button>

            <a
              href="#how-it-works"
              className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 active:bg-emerald-900 rounded-xl shadow-md shadow-emerald-800/20 transition-all hover:scale-[1.02]"
            >
              <span>Explore Local Shops</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            {cartCount > 0 && (
              <div className="relative flex items-center justify-center p-2 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 animate-bounce">
                <ShoppingBag className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 bg-amber-500 text-slate-900 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              </div>
            )}
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex md:hidden items-center gap-2">
            {cartCount > 0 && (
              <div className="relative flex items-center justify-center p-1.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
                <ShoppingBag className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 bg-amber-500 text-slate-900 text-[9px] font-black w-3.5 h-3.5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              </div>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 px-6 py-6 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-4 text-base font-semibold text-slate-800">
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-emerald-700"
            >
              How It Works
            </a>
            <a
              href="#my-shops"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-emerald-700"
            >
              My Shops Collection
            </a>
            <a
              href="#on-my-way"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-emerald-700 flex items-center justify-between"
            >
              <span>On My Way Feature</span>
              <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
                Signature
              </span>
            </a>
            <a
              href="#price-discovery"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-emerald-700"
            >
              Price Discovery & Comparison
            </a>
            <a
              href="#shopkeepers"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-emerald-700 text-emerald-800 font-bold"
            >
              Shopkeeper Digital OS
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-emerald-700"
            >
              Pricing & Free Trial
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-emerald-700"
            >
              Frequently Asked Questions
            </a>

            <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
              {onOpenQrScanner && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenQrScanner();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 rounded-xl"
                >
                  <QrCode className="w-4 h-4 text-emerald-700" />
                  <span>Scan Physical Store QR</span>
                </button>
              )}
              <a
                href="#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 text-sm font-bold text-white bg-emerald-700 rounded-xl shadow-md"
              >
                <span>Explore Local Shops</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
