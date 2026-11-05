import React from 'react';
import { Sparkles } from 'lucide-react';

export const FutureVision: React.FC = () => {
  const phases = [
    {
      phase: 'PHASE 01',
      period: 'TODAY',
      title: 'Hyperlocal Pre-Order & Pickup',
      tagline: 'Discover → Save → Order → Pickup',
      points: [
        'Single-scan QR physical saving',
        'Direct "On My Way" pre-orders',
        'Zero-wait verified token pickup',
        'Storefront digital counter operating system'
      ],
      badge: 'Active in Live Launch',
      accent: 'border-emerald-600 bg-white ring-2 ring-emerald-600/20'
    },
    {
      phase: 'PHASE 02',
      period: 'NEXT',
      title: 'Smart Habits & Intelligence',
      tagline: 'Repeat Orders → Smart Forecasts → Insights',
      points: [
        '1-Tap automatic grocery replenishment',
        'Neighborhood price parity metrics',
        'WhatsApp arrival dispatch integrations',
        'Storekeeper customer loyalty management'
      ],
      badge: 'Coming Q4 2026',
      accent: 'border-slate-200 bg-[#FAF9F5]'
    },
    {
      phase: 'PHASE 03',
      period: 'FUTURE',
      title: 'The Local Commerce Operating System',
      tagline: 'Neighborhood Network → Multi-City Scale',
      points: [
        'Smart inventory prediction for shopkeepers',
        'Micro-credit & bulk procurement',
        'Expanded categories: Hardware, Pet, Medicine',
        'Inter-neighborhood commerce connectivity'
      ],
      badge: 'Long-Term Vision',
      accent: 'border-slate-200 bg-[#FAF9F5]'
    }
  ];

  return (
    <section className="py-24 bg-white border-b border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-extrabold uppercase tracking-widest border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
            <span>Product Roadmap</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-['Outfit']">
            Start with pickup. <br />
            Build the local commerce network.
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            We are starting with the immediate friction points: saving time and cutting queue waits.
            Over time, MultiStore becomes the digital backbone for neighborhood trade.
          </p>
        </div>

        {/* 3-Phase Roadmap Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch">
          {phases.map((item, idx) => (
            <div
              key={idx}
              className={`p-7 rounded-3xl border transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-md ${item.accent}`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-black tracking-wider uppercase text-emerald-800 font-mono">
                    {item.phase} · {item.period}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-lg font-black text-slate-900 font-['Outfit'] mb-1">
                  {item.title}
                </h3>
                <p className="text-xs font-bold text-emerald-700 mb-6 font-mono">
                  {item.tagline}
                </p>

                <ul className="space-y-2.5 text-xs text-slate-600">
                  {item.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0 mt-1.5"></span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400">
                <span>Milestone 0{idx + 1}</span>
                <span className="text-slate-700">Sustainable Growth</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
