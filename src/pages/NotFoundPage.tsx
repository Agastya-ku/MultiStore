import React from 'react';
import { Link } from 'react-router-dom';
import { MarketingNavbar } from '../components/layout/MarketingNavbar';
import { Footer } from '../components/Footer';
import { Compass, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-900 flex flex-col font-sans">
      <MarketingNavbar />

      <main className="flex-1 flex items-center justify-center py-20 px-4">
        <div className="max-w-md w-full text-center space-y-6">
          
          <div className="w-20 h-20 rounded-3xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-center mx-auto text-4xl shadow-md">
            🏪
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-800">
              ERROR 404
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 font-['Outfit']">
              Shop or Page Not Found
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Looks like this local corner shop doesn't exist or has moved down the street in Sector 7.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <Link
              to="/shops"
              className="px-4 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs rounded-xl shadow-md flex items-center justify-center gap-1.5 transition-transform hover:scale-102"
            >
              <Compass className="w-4 h-4" />
              <span>Explore Nearby Shops</span>
            </Link>

            <Link
              to="/"
              className="px-4 py-3 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs rounded-xl border border-slate-200 shadow-xs flex items-center justify-center gap-1.5 transition-transform hover:scale-102"
            >
              <Home className="w-4 h-4" />
              <span>Back to Homepage</span>
            </Link>
          </div>

          <div className="pt-6 border-t border-slate-200/80 text-xs text-slate-500">
            <span>Are you a shopkeeper trying to manage your store? </span>
            <Link to="/merchant" className="text-emerald-800 font-bold hover:underline">
              Open Merchant Console →
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};
