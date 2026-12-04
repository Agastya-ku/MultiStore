import React from 'react';
import { Link } from 'react-router-dom';
import { Store, ArrowRight, MapPin } from 'lucide-react';

export const FinalCTA: React.FC = () => {
  return (
    <div className="py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-gradient-to-br from-[#130924] via-[#2E1065] to-[#0F0826] text-white rounded-3xl p-8 sm:p-14 text-center relative shadow-2xl border border-purple-500/25 overflow-hidden">
        
        {/* Subtle authentic store photo background */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-luminosity filter blur-[1px]"
          style={{ backgroundImage: `url('${import.meta.env.BASE_URL}images/hero_store_ambience.jpg')` }}
        ></div>

        {/* Purple Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0826] via-[#2E1065]/90 to-[#130924]/90 pointer-events-none"></div>

        {/* Subtle geometric pattern */}
        <div className="absolute inset-0 bg-grid-faint-dark opacity-30 pointer-events-none"></div>

        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          
          {/* Top pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/20 text-purple-200 border border-purple-400/30 text-xs font-extrabold uppercase tracking-widest">
            <MapPin className="w-3.5 h-3.5 text-purple-300" />
            <span>Hyperlocal Community Commerce</span>
          </div>

          {/* Main Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight font-['Outfit']">
            Your local shops are <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-pink-200 to-amber-200">
              closer than you think.
            </span>
          </h2>

          {/* Subheadline */}
          <p className="text-sm sm:text-base text-purple-200/90 leading-relaxed max-w-lg mx-auto">
            Find them. Save them. Order before you arrive. Enjoy fresh groceries with zero queue and zero delivery markup.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
            <Link
              to="/shops"
              className="w-full sm:w-auto px-7 py-3.5 text-xs font-extrabold text-purple-950 bg-white hover:bg-purple-50 active:bg-purple-100 rounded-xl shadow-lg shadow-purple-950/30 transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <span>Explore Local Shops</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/merchant/onboarding"
              className="w-full sm:w-auto px-6 py-3.5 text-xs font-extrabold text-white bg-purple-900/60 hover:bg-purple-800/80 border border-purple-400/30 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
            >
              <Store className="w-4 h-4 text-purple-300" />
              <span>Bring My Shop Online</span>
            </Link>
          </div>

          {/* Trust micro-bar */}
          <div className="pt-4 text-[11px] text-purple-300/80 flex flex-wrap items-center justify-center gap-4">
            <span>✓ Free for customers</span>
            <span>·</span>
            <span>✓ 50 Free orders for shopkeepers</span>
            <span>·</span>
            <span>✓ No credit card required</span>
          </div>

        </div>

      </div>
    </div>
  );
};
