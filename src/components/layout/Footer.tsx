import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../ui/BrandLogo';
import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A0518] text-slate-300 border-t border-purple-950/80 pt-16 pb-12 font-sans relative overflow-hidden">
      
      {/* Decorative Purple Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-32 bg-purple-600/15 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo variant="light" size="lg" showTagline={true} />
            <p className="text-xs sm:text-sm text-purple-200/70 max-w-sm leading-relaxed">
              MultiStore connects neighborhood shoppers with trusted physical stores. Order on your commute, pick up without waiting, and keep 100% of community commerce local.
            </p>

            <div className="flex items-center gap-2 text-xs font-semibold text-purple-300 bg-[#160B30] border border-purple-800/60 p-2.5 rounded-2xl w-fit">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping"></span>
              <span>Piloting in Sector 7, Jodhpur</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3 text-xs">
            <h4 className="font-extrabold text-white uppercase tracking-wider font-['Outfit']">
              Product
            </h4>
            <ul className="space-y-2 text-purple-200/70 font-medium">
              <li>
                <Link to="/how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/shops" className="hover:text-white transition-colors">
                  Explore Nearby Stores
                </Link>
              </li>
              <li>
                <Link to="/my-shops" className="hover:text-white transition-colors">
                  My Shops Collection
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-white transition-colors">
                  Transparent Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* For Merchants */}
          <div className="space-y-3 text-xs">
            <h4 className="font-extrabold text-white uppercase tracking-wider font-['Outfit']">
              For Shopkeepers
            </h4>
            <ul className="space-y-2 text-purple-200/70 font-medium">
              <li>
                <Link to="/for-shopkeepers" className="hover:text-white transition-colors">
                  Merchant Benefits
                </Link>
              </li>
              <li>
                <Link to="/merchant/onboarding" className="hover:text-white transition-colors">
                  6-Step Store Onboarding
                </Link>
              </li>
              <li>
                <Link to="/merchant/dashboard" className="hover:text-white transition-colors">
                  Merchant Console Live Demo
                </Link>
              </li>
              <li>
                <Link to="/merchant/qr" className="hover:text-white transition-colors">
                  Acrylic Standee Kit
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Values */}
          <div className="space-y-3 text-xs">
            <h4 className="font-extrabold text-white uppercase tracking-wider font-['Outfit']">
              Neighborhood
            </h4>
            <ul className="space-y-2 text-purple-200/70 font-medium">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  Our Mission & Vision
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <span className="text-purple-300/40">Zero Commission Pledge</span>
              </li>
              <li>
                <span className="text-purple-300/40">Physical Retail First</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-purple-950/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-purple-300/60">
          <div className="flex items-center gap-1.5 font-medium">
            <span>© {new Date().getFullYear()} MultiStore Technologies Pvt. Ltd.</span>
            <span>·</span>
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 fill-purple-400 text-purple-400" />
            <span>for Indian Neighborhoods</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <Link to="/about" className="hover:text-purple-200">
              Privacy & Data Ethics
            </Link>
            <span>·</span>
            <Link to="/about" className="hover:text-purple-200">
              Terms of Service
            </Link>
            <span>·</span>
            <Link to="/merchant/dashboard" className="text-purple-400 font-bold hover:underline">
              Merchant OS Portal ↗
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
