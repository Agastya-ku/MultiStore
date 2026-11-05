import React from 'react';

export const CustomerBenefits: React.FC = () => {
  const benefits = [
    {
      step: '01',
      tag: 'DISCOVER',
      title: 'Find local stores you didn’t know existed.',
      description: 'Discover nearby dairies, organic vegetable corners, and specialized bakeries in your neighborhood with real distance and ratings.',
      emoji: '🗺️',
      accent: 'border-emerald-200 bg-emerald-50/40 text-emerald-800'
    },
    {
      step: '02',
      tag: 'SAVE',
      title: 'Keep your trusted shops in one place.',
      description: 'Scan the physical QR once to save your favorite shops into a clean personal list. No endless marketplace clutter.',
      emoji: '❤️',
      accent: 'border-rose-200 bg-rose-50/40 text-rose-800'
    },
    {
      step: '03',
      tag: 'ORDER',
      title: 'Order before you arrive.',
      description: 'Choose your regular basket while leaving the office. Let the shopkeeper pack your parcel while you travel.',
      emoji: '🚶',
      accent: 'border-amber-200 bg-amber-50/40 text-amber-800'
    },
    {
      step: '04',
      tag: 'PICK UP',
      title: 'Skip the queue and get on with your day.',
      description: 'Walk into the store, give your 4-digit pickup code, collect your prepared bag, and walk out in 15 seconds.',
      emoji: '⚡',
      accent: 'border-teal-200 bg-teal-50/40 text-teal-800'
    }
  ];

  return (
    <section className="py-24 bg-white border-b border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-extrabold uppercase tracking-widest border border-emerald-200">
            <span>Built For Neighborhood Shoppers</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-['Outfit']">
            Designed around how you actually live.
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            No dark stores, no 15-minute delivery vans speeding through your neighborhood. Just you, your trusted shops, and zero waiting.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b) => (
            <div
              key={b.step}
              className="p-6 rounded-3xl bg-[#FAF9F5] border border-slate-200 hover:border-emerald-300 transition-all duration-300 hover:shadow-lg flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl group-hover:scale-110 transition-transform">
                    {b.emoji}
                  </span>
                  <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md border ${b.accent}`}>
                    {b.tag}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-slate-900 mb-2 leading-snug font-['Outfit']">
                  {b.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  {b.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-200/60 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Phase {b.step}</span>
                <span className="text-emerald-700 font-bold">100% Free</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
