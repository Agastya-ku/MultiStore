import React from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Sliders,
  BellCheck,
  KeyRound,
  Store
} from 'lucide-react';

export const TrustSafety: React.FC = () => {
  const trustPillars = [
    {
      title: 'LIVE AVAILABILITY',
      subtitle: 'Real-time Stock Accuracy',
      desc: 'Shopkeepers instantly toggle products out of stock from their counter terminal so you never arrive for a missing item.',
      icon: CheckCircle2,
      accent: 'text-emerald-700 bg-emerald-50'
    },
    {
      title: 'PRICE CONTROL',
      subtitle: 'Autonomous Store Pricing',
      desc: 'Stores update and control their own prices without platform tampering, surge fees, or middleman markups.',
      icon: Sliders,
      accent: 'text-blue-700 bg-blue-50'
    },
    {
      title: 'ORDER CONFIRMATION',
      subtitle: 'Verified Acceptance',
      desc: 'Orders are explicitly confirmed by the shopkeeper with preparation sound alerts before packing begins.',
      icon: BellCheck,
      accent: 'text-amber-700 bg-amber-50'
    },
    {
      title: 'UNIQUE PICKUP CODE',
      subtitle: 'Error-Free Handover',
      desc: 'Every single parcel has a unique 4-character pickup token (e.g. LC-2048) ensuring your order is never mixed up.',
      icon: KeyRound,
      accent: 'text-purple-700 bg-purple-50'
    },
    {
      title: 'NO DELIVERY CHAOS',
      subtitle: 'Direct Store Handover',
      desc: 'Customers collect directly on their way home. No missing riders, no crushed eggs, and no cold parcels.',
      icon: Store,
      accent: 'text-teal-700 bg-teal-50'
    }
  ];

  return (
    <section className="py-24 bg-[#FAF9F5] border-b border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-extrabold uppercase tracking-widest border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
            <span>Built For Real Neighborhood Reliability</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-['Outfit']">
            Built for real local shopping.
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Engineered around the operational realities of local Indian retail. Simple, transparent, and rock-solid.
          </p>
        </div>

        {/* 5 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {trustPillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-emerald-300 transition-all duration-200 hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-9 h-9 rounded-xl ${p.accent} flex items-center justify-center`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 block">
                        {p.title}
                      </span>
                      <h3 className="text-xs font-extrabold text-slate-900 font-['Outfit']">
                        {p.subtitle}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Quick trust summary badge */}
          <div className="p-6 rounded-3xl bg-emerald-800 text-white flex flex-col justify-center text-center space-y-2 shadow-md">
            <ShieldCheck className="w-8 h-8 mx-auto text-emerald-300" />
            <h3 className="text-sm font-extrabold font-['Outfit']">100% Neighborhood Owned</h3>
            <p className="text-xs text-emerald-100/90 leading-relaxed">
              Empowering existing brick-and-mortar stores rather than displacing them with dark warehouses.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
