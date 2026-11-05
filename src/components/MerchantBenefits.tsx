import React from 'react';
import {
  Globe,
  PackagePlus,
  Sliders,
  CheckSquare,
  BellRing,
  LineChart,
  QrCode,
  ArrowRight
} from 'lucide-react';

interface MerchantBenefitsProps {
  onOpenMerchantDemo?: () => void;
}

export const MerchantBenefits: React.FC<MerchantBenefitsProps> = ({ onOpenMerchantDemo }) => {
  const merchantFeatures = [
    {
      icon: Globe,
      title: 'Digital Storefront',
      desc: 'Your local shop online 24/7 with a dedicated web link and neighborhood profile.',
      color: 'bg-emerald-50 text-emerald-700'
    },
    {
      icon: PackagePlus,
      title: 'Product Control',
      desc: 'Easily add new arrivals, edit descriptions, change weights, and remove discontinued items.',
      color: 'bg-blue-50 text-blue-700'
    },
    {
      icon: Sliders,
      title: 'Price Control',
      desc: 'Update counter rates in seconds whenever market costs change. Full autonomous control.',
      color: 'bg-amber-50 text-amber-700'
    },
    {
      icon: CheckSquare,
      title: 'Instant Stock Control',
      desc: 'Toggle sold-out items to "Out of Stock" so customers never order what you don’t have.',
      color: 'bg-rose-50 text-rose-700'
    },
    {
      icon: BellRing,
      title: 'Order Management',
      desc: 'Get loud sound alerts when customers order, pack ahead with clear lists, and mark ready.',
      color: 'bg-purple-50 text-purple-700'
    },
    {
      icon: LineChart,
      title: 'Customer Insights',
      desc: 'Identify your top repeat neighborhood buyers and what they purchase weekly.',
      color: 'bg-teal-50 text-teal-700'
    },
    {
      icon: QrCode,
      title: 'QR Ordering',
      desc: 'Turn your physical counter into an instant customer acquisition funnel with standees.',
      color: 'bg-emerald-50 text-emerald-700'
    }
  ];

  return (
    <section className="py-24 bg-[#FAF9F5] border-b border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-extrabold uppercase tracking-widest border border-emerald-200">
            <span>Merchant Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-['Outfit']">
            Everything your store needs to thrive.
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            No 25% aggregator commission fees. No delivery fleet headaches.
            Keep 100% of your earnings and own your direct customer relationships.
          </p>
        </div>

        {/* 7 Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {merchantFeatures.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-3xl bg-white border border-slate-200 hover:border-emerald-300 transition-all duration-200 hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className={`w-10 h-10 rounded-2xl ${feat.color} flex items-center justify-center mb-3 shadow-xs`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900 mb-1.5 font-['Outfit']">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Quick Try Demo CTA Box in Grid */}
          <div className="p-5 rounded-3xl bg-gradient-to-br from-emerald-800 to-teal-900 text-white flex flex-col justify-between shadow-lg">
            <div>
              <span className="text-[10px] font-mono text-emerald-300 uppercase tracking-wider block mb-1">
                MERCHANT SANDBOX
              </span>
              <h3 className="text-base font-black font-['Outfit'] mb-1">
                Try Digital Storefront
              </h3>
              <p className="text-xs text-emerald-100/90 leading-relaxed">
                Test adding items, changing prices, and accepting orders in 60 seconds.
              </p>
            </div>

            <button
              onClick={() => {
                const el = document.getElementById('shopkeepers');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
                else if (onOpenMerchantDemo) onOpenMerchantDemo();
              }}
              className="mt-4 w-full py-2.5 px-3 bg-white text-slate-900 hover:bg-emerald-50 text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Launch Live Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-700" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
