import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MarketingNavbar } from '../../components/layout/MarketingNavbar';
import { Footer } from '../../components/layout/Footer';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import {
  Store,
  LayoutDashboard,
  Zap,
  Sparkles
} from 'lucide-react';

export const MerchantPortalPage: React.FC = () => {
  const { shops, setCurrentMerchantShopId } = useApp();
  const navigate = useNavigate();

  const handleSelectShop = (shopId: string) => {
    setCurrentMerchantShopId(shopId);
    navigate('/merchant/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-slate-900 flex flex-col font-sans">
      <MarketingNavbar />

      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
        
        {/* Portal Hero */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-100 text-purple-900 text-xs font-black uppercase tracking-wider border border-purple-200">
            <Sparkles className="w-3.5 h-3.5 text-purple-700" />
            <span>MultiStore Merchant Counter OS</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 font-['Outfit'] tracking-tight">
            Select Your Store Counter
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Fast, zero-commission counter terminal. Receive pre-orders, pack ahead during commute rush, and eliminate counter lines forever.
          </p>
        </div>

        {/* Store Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shops.map((shop) => (
            <Card
              key={shop.id}
              variant="white"
              padding="lg"
              className="hover:border-purple-300 hover:shadow-xl transition-all flex flex-col justify-between space-y-6 group border-purple-100"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center text-3xl group-hover:scale-105 transition-transform shadow-2xs">
                    {shop.imageEmoji}
                  </div>
                  <span className="px-2.5 py-1 bg-purple-100 text-purple-900 text-[11px] font-black rounded-lg">
                    {shop.category}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-slate-900 font-['Outfit'] group-hover:text-purple-800 transition-colors">
                    {shop.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {shop.address}
                  </p>
                </div>

                <div className="p-3 bg-[#FAF8FF] rounded-xl text-xs space-y-1 text-slate-600 border border-purple-100">
                  <div className="flex justify-between">
                    <span>Listed Products:</span>
                    <strong className="text-slate-900">{shop.products.length} items</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Store Hours:</span>
                    <strong className="text-slate-900">{shop.openingHours}</strong>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-purple-100">
                <Button
                  variant="primary"
                  fullWidth
                  onClick={() => handleSelectShop(shop.id)}
                  leftIcon={<LayoutDashboard className="w-4 h-4" />}
                >
                  Open Counter Console →
                </Button>
                <Link
                  to={`/shop/${shop.id}`}
                  target="_blank"
                  className="block text-center text-xs font-bold text-purple-700 hover:text-purple-900 py-1"
                >
                  View Public Customer Storefront ↗
                </Link>
              </div>
            </Card>
          ))}

          {/* Register New Store Card */}
          <Card
            variant="warm"
            padding="lg"
            className="border-2 border-dashed border-purple-200 hover:border-purple-600 transition-all flex flex-col justify-center items-center text-center space-y-4 p-8 group bg-white"
          >
            <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-900 flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
              <Store className="w-7 h-7 text-purple-700" />
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-black text-slate-900 font-['Outfit']">
                Onboard New Store Counter
              </h3>
              <p className="text-xs text-slate-500 max-w-xs">
                Set up a new neighborhood branch in 3 minutes with instant Acrylic QR standee generation.
              </p>
            </div>

            <Button
              to="/merchant/onboarding"
              variant="primary"
              leftIcon={<Zap className="w-4 h-4" />}
            >
              Start 6-Step Onboarding
            </Button>
          </Card>
        </div>

      </main>

      <Footer />
    </div>
  );
};
