import React from 'react';
import { MerchantLayout } from '../../components/layout/MerchantLayout';
import { useApp } from '../../context/AppContext';
import { Heart, Phone } from 'lucide-react';

export const MerchantCustomersPage: React.FC = () => {
  const { currentMerchantShop } = useApp();

  const regularCustomers = [
    {
      id: 'c-1',
      name: 'Rahul Sharma',
      phone: '+91 98290 12345',
      address: 'Flat 402, Royal Palms, Sector 7',
      totalOrders: 18,
      totalSpend: 1728,
      usualBasket: '1× Full Cream Milk (1L) + 1× Set Dahi (500g)',
      lastOrder: 'Today, 8:40 AM',
      savedSince: '14 days ago',
      isFavorite: true
    },
    {
      id: 'c-2',
      name: 'Priya Joshi',
      phone: '+91 98290 54321',
      address: 'House 12, Lane 3, Sector 7',
      totalOrders: 12,
      totalSpend: 1380,
      usualBasket: '2× Cow Milk (1L) + 1× Malai Paneer (250g)',
      lastOrder: 'Yesterday, 7:15 PM',
      savedSince: '20 days ago',
      isFavorite: true
    },
    {
      id: 'c-3',
      name: 'Amit Verma',
      phone: '+91 98290 99887',
      address: 'Plot 88, Near Temple, Sector 7',
      totalOrders: 9,
      totalSpend: 864,
      usualBasket: '1× Full Cream Milk (1L)',
      lastOrder: '2 days ago',
      savedSince: '8 days ago',
      isFavorite: false
    }
  ];

  return (
    <MerchantLayout>
      <div className="space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 font-['Outfit']">
              Regular Neighborhood Shoppers
            </h1>
            <p className="text-xs text-slate-500">
              Customers who have saved {currentMerchantShop.name} in their My Shops collection
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white border border-purple-100 px-3.5 py-1.5 rounded-xl text-xs font-bold text-purple-900 shadow-2xs self-start">
            <Heart className="w-3.5 h-3.5 fill-current text-purple-600" />
            <span>48 Shoppers Saved Your Store</span>
          </div>
        </div>

        {/* Customer Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {regularCustomers.map((cust) => (
            <div
              key={cust.id}
              className="bg-white border border-purple-100 rounded-3xl p-5 space-y-4 shadow-2xs hover:border-purple-200 transition-colors flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-purple-100 border border-purple-200 text-purple-800 font-black text-sm flex items-center justify-center">
                      {cust.name[0]}
                    </div>
                    <div>
                      <h3 className="text-sm font-black text-slate-900 font-['Outfit']">
                        {cust.name}
                      </h3>
                      <span className="text-[11px] text-slate-500 font-mono flex items-center gap-1">
                        <Phone className="w-3 h-3 text-purple-700" />
                        <span>{cust.phone}</span>
                      </span>
                    </div>
                  </div>

                  {cust.isFavorite && (
                    <span className="px-2 py-0.5 rounded-md bg-rose-50 text-rose-800 text-[10px] font-bold border border-rose-200">
                      ❤️ VIP Regular
                    </span>
                  )}
                </div>

                <div className="p-3 bg-[#FAF8FF] rounded-2xl border border-purple-100 space-y-1 text-xs">
                  <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">
                    USUAL COMMUTE BASKET:
                  </span>
                  <p className="text-slate-800 font-semibold text-xs leading-snug">
                    {cust.usualBasket}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div className="p-2 bg-[#FAF8FF] border border-purple-50 rounded-xl">
                    <span className="text-[10px] text-slate-500 block">LIFETIME ORDERS</span>
                    <strong className="text-slate-900 text-sm">{cust.totalOrders} pickups</strong>
                  </div>
                  <div className="p-2 bg-[#FAF8FF] border border-purple-50 rounded-xl">
                    <span className="text-[10px] text-slate-500 block">TOTAL SPEND</span>
                    <strong className="text-purple-700 text-sm">₹{cust.totalSpend}</strong>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-purple-100 flex items-center justify-between text-xs text-slate-500">
                <span>Last pickup: {cust.lastOrder}</span>
                <a
                  href={`https://wa.me/${cust.phone.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-purple-700 font-bold hover:underline"
                >
                  WhatsApp ↗
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </MerchantLayout>
  );
};
