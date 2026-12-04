import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Store } from 'lucide-react';

interface CategoryItem {
  id: string;
  title: string;
  badge: string;
  badgeColor: string;
  description: string;
  ctaText: string;
  image: string;
  popularItems: string[];
  link: string;
}

const CATEGORIES: CategoryItem[] = [
  {
    id: 'groceries',
    title: 'Groceries & Daily Essentials',
    badge: 'Daily Provisions',
    badgeColor: 'bg-purple-100 text-purple-900 border-purple-200',
    description: 'Fresh groceries, dairy and everyday essentials from nearby shops.',
    ctaText: 'SHOP FRESH',
    image: `${import.meta.env.BASE_URL}images/cat_groceries.jpg`,
    popularItems: ['Milk & Curd', 'Atta & Pulses', 'Spices'],
    link: '/shops'
  },
  {
    id: 'wellness',
    title: 'Wellness & Personal Care',
    badge: 'Personal Care & Herbal',
    badgeColor: 'bg-purple-50 text-purple-800 border-purple-200',
    description: 'Personal care, wellness and everyday essentials from nearby stores.',
    ctaText: 'EXPLORE',
    image: `${import.meta.env.BASE_URL}images/cat_wellness.jpg`,
    popularItems: ['Herbal Soaps', 'Ayurvedic Care', 'Oral Hygiene'],
    link: '/shops'
  },
  {
    id: 'food-snacks',
    title: 'Food & Snacks',
    badge: 'Neighborhood Treats',
    badgeColor: 'bg-amber-50 text-amber-900 border-amber-200',
    description: 'Fresh meals, bakery items and local snacks from neighborhood businesses.',
    ctaText: 'ORDER NOW',
    image: `${import.meta.env.BASE_URL}images/cat_food_snacks.jpg`,
    popularItems: ['Hot Samosas', 'Fresh Puffs', 'Namkeen'],
    link: '/shops'
  },
  {
    id: 'bakery',
    title: 'Bakery & Confectionery',
    badge: 'Oven Fresh Daily',
    badgeColor: 'bg-rose-50/70 text-purple-900 border-purple-200',
    description: 'Freshly baked pav, sandwich breads, artisanal biscuits and local treats.',
    ctaText: 'DISCOVER',
    image: `${import.meta.env.BASE_URL}images/cat_bakery.jpg`,
    popularItems: ['Fresh Pav', 'Milk Bread', 'Tea Cookies'],
    link: '/shops'
  }
];

export const ExploreStoresSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-white relative overflow-hidden border-b border-purple-100/80">
      
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-purple-100/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================================= */}
        {/* SECTION HEADER: TITLE + SUBTITLE + VIEW ALL CATEGORIES LINK               */}
        {/* ========================================================================= */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 text-left">
          
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 text-purple-900 text-xs font-extrabold uppercase tracking-wider border border-purple-200/80">
              <MapPin className="w-3.5 h-3.5 text-purple-700" />
              <span>Hyperlocal Discovery</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight font-['Outfit']">
              Explore Stores{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-700">
                Near To You
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Groceries, food, daily essentials and more from nearby local stores.
            </p>
          </div>

          {/* Right Action: View All Categories */}
          <Link
            to="/shops"
            className="group inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-purple-50 hover:bg-purple-100/80 border border-purple-200/80 text-purple-950 font-extrabold text-xs sm:text-sm transition-all shadow-2xs hover:scale-[1.02] self-start md:self-auto shrink-0"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4 text-purple-700 group-hover:translate-x-1 transition-transform" />
          </Link>

        </div>

        {/* ========================================================================= */}
        {/* RESPONSIVE CATEGORY CARDS GRID                                            */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="bg-white rounded-3xl border border-purple-100 hover:border-purple-300/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1 text-left"
            >
              
              <div>
                {/* Image Header with Hover Zoom */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-500"
                    loading="lazy"
                  />
                  
                  {/* Category Pill Badge */}
                  <div className="absolute top-3.5 left-3.5">
                    <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border shadow-sm backdrop-blur-md ${cat.badgeColor}`}>
                      {cat.badge}
                    </span>
                  </div>

                  {/* Subtle Gradient Scrim at bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                </div>

                {/* Card Content Area */}
                <div className="p-5 sm:p-6 space-y-3">
                  <h3 className="text-base sm:text-lg font-black text-slate-900 font-['Outfit'] leading-snug group-hover:text-purple-950 transition-colors">
                    {cat.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {cat.description}
                  </p>

                  {/* Popular Items Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cat.popularItems.map((item, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-bold text-slate-600 bg-purple-50/60 px-2 py-0.5 rounded-md border border-purple-100/60"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom CTA Button */}
              <div className="p-5 sm:p-6 pt-0">
                <Link
                  to={cat.link}
                  className="w-full py-3 px-4 rounded-xl bg-purple-50 hover:bg-purple-700 text-purple-900 hover:text-white font-black text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 group/btn border border-purple-200/80 hover:border-purple-700 shadow-2xs hover:shadow-md"
                >
                  <span>{cat.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-purple-700 group-hover/btn:text-white group-hover/btn:translate-x-1 transition-all" />
                </Link>
              </div>

            </div>
          ))}
        </div>

        {/* Quick Micro-Banner: Instant Habit Guarantee */}
        <div className="mt-12 p-4 sm:p-5 rounded-2xl bg-[#FAF8FF] border border-purple-100/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center font-bold shrink-0">
              <Store className="w-4 h-4" />
            </div>
            <div>
              <span className="font-black text-slate-900 block">
                All shops verified within 800m of your neighborhood
              </span>
              <span className="text-slate-500 text-[11px]">
                Pre-order before walking out and pick up in under 15 seconds.
              </span>
            </div>
          </div>

          <Link
            to="/my-shops"
            className="font-extrabold text-purple-700 hover:text-purple-900 flex items-center gap-1.5 self-start sm:self-auto shrink-0"
          >
            <span>Check My Saved Shops</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </section>
  );
};
