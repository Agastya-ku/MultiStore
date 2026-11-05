import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from '../ui/BrandLogo';
import { Button } from '../ui/Button';
import { MapPin, Menu, X, ArrowRight, Store } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const MarketingNavbar: React.FC = () => {
  const { user, profile, isMerchant } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: 'How It Works', path: '/how-it-works' },
    { label: 'For Customers', path: '/for-customers' },
    { label: 'For Shopkeepers', path: '/for-shopkeepers' },
    { label: 'Pricing', path: '/pricing' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FAF8FF]/85 backdrop-blur-md border-b border-purple-100/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Left: Brand Logo & Geolocation indicator */}
          <div className="flex items-center gap-4 sm:gap-6">
            <BrandLogo size="md" showTagline={false} />

            {/* Active Neighborhood Tag */}
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-purple-200/70 shadow-2xs text-xs">
              <span className="w-2 h-2 rounded-full bg-purple-600 animate-ping"></span>
              <MapPin className="w-3.5 h-3.5 text-purple-700" />
              <span className="font-bold text-slate-900">Sector 7, Jodhpur</span>
              <span className="text-purple-600/70 font-mono text-[11px]">(800m Radius)</span>
            </div>
          </div>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-xs font-bold px-3.5 py-2 rounded-xl transition-all ${
                    isActive
                      ? 'bg-purple-900 text-white shadow-xs'
                      : 'text-slate-700 hover:text-purple-950 hover:bg-purple-100/60'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            {user ? (
              <Link
                to={isMerchant ? '/merchant/dashboard' : '/profile'}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-100/70 hover:bg-purple-100 text-purple-950 border border-purple-200/80 transition-all text-xs font-bold shadow-2xs"
              >
                <div className="w-6 h-6 rounded-full bg-purple-700 text-white flex items-center justify-center text-[11px] font-black">
                  {profile?.full_name?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span className="max-w-[120px] truncate">{profile?.full_name || 'My Account'}</span>
                <span className="text-[9px] uppercase font-black px-1.5 py-0.5 rounded bg-purple-200 text-purple-900">
                  {profile?.role || 'User'}
                </span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="text-xs font-extrabold text-slate-700 hover:text-purple-900 px-3 py-2 rounded-xl transition-colors hover:bg-purple-50/60"
              >
                Sign In
              </Link>
            )}

            <Link
              to="/shops"
              className="text-xs font-extrabold text-purple-800 hover:text-purple-950 px-3 py-2 rounded-xl transition-colors flex items-center gap-1.5"
            >
              <span>Explore Shops</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {!isMerchant && (
              <Button
                to={user ? '/merchant/onboarding' : '/signup?role=merchant'}
                variant="primary"
                size="sm"
                leftIcon={<Store className="w-3.5 h-3.5" />}
              >
                For Merchants
              </Button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <Link
              to="/shops"
              className="px-3 py-1.5 bg-purple-700 text-white font-extrabold text-xs rounded-xl shadow-xs"
            >
              Open App
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-purple-100/60 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-b border-purple-100 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-2">
          <div className="flex items-center gap-2 p-2 bg-purple-50 rounded-xl text-xs text-purple-900 font-bold border border-purple-100">
            <MapPin className="w-4 h-4 text-purple-700" />
            <span>Active in Sector 7, Jodhpur (Local Stores)</span>
          </div>

          <div className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-xl text-sm font-extrabold text-slate-800 hover:bg-purple-50"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-2 border-t border-purple-100 flex flex-col gap-2">
            <Button
              to="/shops"
              variant="primary"
              fullWidth
              onClick={() => setMobileMenuOpen(false)}
            >
              Explore Nearby Stores →
            </Button>
            <Button
              to="/merchant/onboarding"
              variant="secondary"
              fullWidth
              onClick={() => setMobileMenuOpen(false)}
            >
              Register Shopkeeper Counter
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
