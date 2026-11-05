import React from 'react';
import { MarketingNavbar } from '../../components/layout/MarketingNavbar';
import { Footer } from '../../components/Footer';
import { Pricing } from '../../components/Pricing';
import { FAQ } from '../../components/FAQ';

export const PricingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-900 flex flex-col font-sans">
      <MarketingNavbar />

      <main className="flex-1">
        {/* Pricing Header & Matrix */}
        <Pricing />

        {/* Feature Comparison Table */}
        <section className="py-16 bg-white border-t border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-['Outfit']">
                Complete Plan Comparison
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Transparent monthly or annual plans. Zero cut on your store revenue.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                    <th className="py-3 px-4">Feature</th>
                    <th className="py-3 px-4 text-center">Free Trial</th>
                    <th className="py-3 px-4 text-center text-emerald-800">Shop (₹299/mo)</th>
                    <th className="py-3 px-4 text-center text-slate-900">Pro (₹599/mo)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                  <tr>
                    <td className="py-3 px-4 font-bold text-slate-900">Orders Included</td>
                    <td className="py-3 px-4 text-center">First 50 Orders</td>
                    <td className="py-3 px-4 text-center font-bold text-emerald-700">Unlimited</td>
                    <td className="py-3 px-4 text-center font-bold text-emerald-700">Unlimited</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-slate-900">Platform Commission</td>
                    <td className="py-3 px-4 text-center font-bold text-emerald-700">0%</td>
                    <td className="py-3 px-4 text-center font-bold text-emerald-700">0%</td>
                    <td className="py-3 px-4 text-center font-bold text-emerald-700">0%</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-slate-900">Digital Storefront & QR</td>
                    <td className="py-3 px-4 text-center">✓ Included</td>
                    <td className="py-3 px-4 text-center">✓ Included</td>
                    <td className="py-3 px-4 text-center">✓ Included</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-slate-900">Customer Habit Baskets</td>
                    <td className="py-3 px-4 text-center">✓ Included</td>
                    <td className="py-3 px-4 text-center">✓ Included</td>
                    <td className="py-3 px-4 text-center">✓ Included</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-slate-900">Repeat Customer Analytics</td>
                    <td className="py-3 px-4 text-center text-slate-300">—</td>
                    <td className="py-3 px-4 text-center">✓ Basic</td>
                    <td className="py-3 px-4 text-center font-bold text-emerald-700">✓ Advanced</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-slate-900">Multiple Staff Accounts</td>
                    <td className="py-3 px-4 text-center text-slate-300">—</td>
                    <td className="py-3 px-4 text-center text-slate-300">—</td>
                    <td className="py-3 px-4 text-center font-bold text-emerald-700">✓ Up to 5</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-slate-900">Acrylic Counter Standee Kit</td>
                    <td className="py-3 px-4 text-center">Printable PDF</td>
                    <td className="py-3 px-4 text-center">Printable PDF</td>
                    <td className="py-3 px-4 text-center font-bold text-emerald-700">✓ Physical Plaque Sent</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <FAQ />
      </main>

      <Footer />
    </div>
  );
};
