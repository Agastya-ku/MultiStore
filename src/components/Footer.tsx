import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { MultiStoreLogo } from './common/MultiStoreLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FAF9F5] border-t border-slate-200 text-slate-600 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Col 1: Brand & Tagline (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <MultiStoreLogo size="md" showTagline={true} />

            <p className="text-sm font-semibold text-slate-800">
              ONE PLATFORM. ALL STORES.
            </p>

            <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
              Empowering neighborhood kirana, dairy, and local shops with lightweight pre-order and pickup tools. Discover nearby stores, save favorites, and skip the counter wait.
            </p>

            <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
              <MapPin className="w-3.5 h-3.5 text-emerald-700" />
              <span>Made with ❤️ for Indian Neighborhood Commerce</span>
            </div>
          </div>

          {/* Col 2: Product (2 cols) */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px]">
              Product
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/how-it-works" className="hover:text-emerald-700 transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/for-customers" className="hover:text-emerald-700 transition-colors">
                  For Customers
                </Link>
              </li>
              <li>
                <Link to="/for-shopkeepers" className="hover:text-emerald-700 transition-colors">
                  For Shopkeepers
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-emerald-700 transition-colors">
                  Pricing & Plans
                </Link>
              </li>
              <li>
                <Link to="/shops" className="hover:text-emerald-700 transition-colors">
                  Browse Stores
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Company (2 cols) */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px]">
              Company
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/about" className="hover:text-emerald-700 transition-colors">
                  About MultiStore
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-emerald-700 transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link to="/merchant" className="hover:text-emerald-700 transition-colors">
                  Merchant Counter Portal
                </Link>
              </li>
              <li>
                <Link to="/merchant/onboarding" className="hover:text-emerald-700 transition-colors">
                  Register Your Store
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Legal & Social (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px]">
              Platform Promise
            </h4>
            <ul className="space-y-2 text-xs text-slate-500">
              <li className="flex items-center gap-1.5">
                <span className="text-emerald-700 font-bold">✓</span>
                <span>0% Commission on store sales</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-emerald-700 font-bold">✓</span>
                <span>Direct customer-to-merchant pay</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-emerald-700 font-bold">✓</span>
                <span>No hidden platform surcharges</span>
              </li>
            </ul>

            <div className="pt-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                Merchant Support Hotline
              </span>
              <div className="p-2.5 bg-white rounded-xl border border-slate-200 text-xs font-mono font-bold text-slate-800">
                📞 +91 98290 STORE
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="mt-12 pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© 2026 MultiStore Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4 text-slate-500">
            <span>Hyperlocal Commerce System</span>
            <span>·</span>
            <span>Zero Aggregator Commission</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
