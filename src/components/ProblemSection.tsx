import React from 'react';
import { Search, Clock, Repeat, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ProblemSection: React.FC = () => {
  const problems = [
    {
      number: '01',
      title: "I don't know which good shops are nearby.",
      description: 'Hidden bakeries, specialty dairies, or fresh produce stalls are often right around the corner, but lack a digital presence.',
      icon: Search,
      accent: 'bg-purple-50 text-purple-700 border-purple-200'
    },
    {
      number: '02',
      title: 'I have to wait while my order is packed.',
      description: 'Standing at a crowded counter during evening rush hour while the shopkeeper bags milk, curd, and provisions item-by-item.',
      icon: Clock,
      accent: 'bg-amber-50 text-amber-700 border-amber-200'
    },
    {
      number: '03',
      title: 'I keep searching for the same shop and products.',
      description: 'Every single day you repeat the same milk and bread purchase, yet have to browse giant 10,000-item delivery app catalogs.',
      icon: Repeat,
      accent: 'bg-rose-50 text-rose-700 border-rose-200'
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      
      {/* Background Soft Mesh Glow */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] bg-purple-100/40 rounded-full blur-3xl opacity-60"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 text-purple-900 text-xs font-extrabold uppercase tracking-widest border border-purple-200/80">
            <span>The Daily Neighborhood Friction</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight font-['Outfit']">
            Local shopping shouldn't <br className="hidden sm:block" />
            take longer than it needs to.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Delivery apps add massive delivery markups to bring groceries from dark stores. We solve the real friction: the wait at your local neighborhood counter.
          </p>
        </div>

        {/* 3 Problems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {problems.map((prob) => {
            const Icon = prob.icon;
            return (
              <div
                key={prob.number}
                className="p-7 sm:p-8 rounded-3xl bg-[#FAF8FF] border border-purple-100 hover:border-purple-300 shadow-2xs hover:shadow-md flex flex-col justify-between space-y-6 transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-11 h-11 rounded-2xl ${prob.accent} border flex items-center justify-center font-bold shadow-2xs`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono font-bold text-xs text-purple-400">
                      PROBLEM {prob.number}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug font-['Outfit']">
                    {prob.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {prob.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-purple-100/80 text-[11px] font-bold text-purple-700 flex items-center gap-1">
                  <span>✓ Fixed with MultiStore Pre-Order</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* The Solution Introduction Banner with Blended Authentic Street Photo */}
        <div className="mt-14 max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl relative border border-purple-900/50">
          
          {/* Background Street Photo with Gradient Overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity filter blur-[0.5px]"
            style={{ backgroundImage: `url('${import.meta.env.BASE_URL}images/neighborhood_street.jpg')` }}
          ></div>
          
          <div className="absolute inset-0 bg-gradient-to-r from-[#1E0A3C] via-[#2E1065]/95 to-[#1E0A3C]/90"></div>

          <div className="relative z-10 p-8 sm:p-12 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/30 text-[11px] font-bold uppercase tracking-wider">
                <span>THE MultiStore SOLUTION</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black font-['Outfit'] leading-tight">
                MultiStore connects you with the neighborhood shops you already trust.
              </h3>
              <p className="text-xs sm:text-sm text-purple-200/90 leading-relaxed">
                Scan a physical QR once → Save to My Shops → Order on your commute → Pick up fresh groceries in 15 seconds without waiting.
              </p>
            </div>

            <Link
              to="/shops"
              className="px-7 py-4 bg-white text-purple-950 hover:bg-purple-50 active:bg-purple-100 font-black text-xs sm:text-sm rounded-2xl shadow-xl shrink-0 text-center transition-all hover:scale-105 flex items-center justify-center gap-2"
            >
              <span>Explore Nearby Shops</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
};
