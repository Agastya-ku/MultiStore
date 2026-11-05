import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { PRICING_PLANS } from '../data/pricing';

interface PricingProps {
  onOpenMerchantDemo?: () => void;
}

export const Pricing: React.FC<PricingProps> = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-[#FAF8FF] relative overflow-hidden">
      
      {/* Background Soft Mesh Glow */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-purple-100/30 rounded-full blur-3xl opacity-60"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 text-purple-900 text-xs font-extrabold uppercase tracking-widest border border-purple-200">
            <span>Simple, Fair Subscriptions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight font-['Outfit']">
            Start free. Grow with us.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            No commission cuts on sales. Choose a predictable monthly or annual plan for your store.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="pt-4 flex items-center justify-center gap-3">
            <span className={`text-xs font-bold ${!isAnnual ? 'text-slate-950' : 'text-slate-500'}`}>
              Monthly Billing
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              aria-label="Toggle annual billing"
              className="w-12 h-6 rounded-full bg-purple-200 p-0.5 transition-colors relative cursor-pointer"
            >
              <div
                className={`w-5 h-5 rounded-full bg-purple-700 transition-transform ${
                  isAnnual ? 'translate-x-6' : 'translate-x-0'
                }`}
              ></div>
            </button>
            <span className={`text-xs font-bold flex items-center gap-1.5 ${isAnnual ? 'text-slate-950' : 'text-slate-500'}`}>
              <span>Annual Billing</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-extrabold">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {PRICING_PLANS.map((plan) => {
            const displayPrice = isAnnual ? plan.annualPriceMonthly : plan.monthlyPrice;
            return (
              <div
                key={plan.id}
                className={`p-7 sm:p-8 rounded-3xl bg-white border transition-all duration-300 flex flex-col justify-between relative ${
                  plan.isPopular
                    ? 'border-purple-600 ring-2 ring-purple-600/20 shadow-xl scale-[1.02] z-10'
                    : 'border-purple-100/80 hover:border-purple-300 shadow-2xs'
                }`}
              >
                {/* Popular Pill */}
                {plan.isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-purple-700 text-white text-[11px] font-black uppercase tracking-wider rounded-full shadow-md">
                    Most Popular Choice
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-extrabold text-slate-950 font-['Outfit']">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-50 text-purple-900 border border-purple-200">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 mb-6 leading-relaxed">
                    {plan.tagline}
                  </p>

                  {/* Price Block */}
                  <div className="mb-6 pb-6 border-b border-purple-100">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black text-slate-950 font-['Outfit']">
                        ₹{displayPrice}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        {plan.monthlyPrice === 0 ? 'for 50 orders' : '/ month'}
                      </span>
                    </div>
                    {isAnnual && plan.monthlyPrice > 0 && (
                      <span className="text-[11px] text-purple-700 font-semibold block mt-1">
                        Billed annually (₹{displayPrice * 12}/yr)
                      </span>
                    )}
                  </div>

                  {/* Feature Checkpoints */}
                  <div className="space-y-3 mb-8 text-xs text-slate-700">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      INCLUDED CAPABILITIES:
                    </span>
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-purple-700 shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <Link
                  to="/merchant/onboarding"
                  className={`w-full py-3.5 px-4 text-xs font-extrabold rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer text-center ${
                    plan.isPopular
                      ? 'bg-purple-700 hover:bg-purple-800 text-white shadow-purple-950/15'
                      : 'bg-[#FAF8FF] hover:bg-purple-50 text-slate-900 border border-purple-200 hover:border-purple-300'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Pricing disclaimer note */}
        <div className="max-w-2xl mx-auto mt-12 text-center text-xs text-slate-500 space-y-1">
          <p className="font-semibold text-slate-600">
            * Note: Pricing shown is an initial launch concept and transparent.
          </p>
          <p>
            No credit card or setup fees required during trial period. All subscriptions can be modified or paused anytime.
          </p>
        </div>

      </div>
    </section>
  );
};
