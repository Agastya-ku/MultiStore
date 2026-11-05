import React, { useState, useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';
import { CinematicProductDemo } from './CinematicProductDemo';
import { FloatingFeature } from './FloatingFeature';

export const ProductDemoSection: React.FC = () => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="product-demo"
      ref={sectionRef}
      className="relative pt-16 pb-24 md:pt-24 md:pb-32 bg-gradient-to-b from-[#FAF8FF] via-[#F5F1FF] to-[#FAF8FF] border-b border-purple-100/80 overflow-hidden"
    >
      {/* Background Soft Purple Glow & Radial Atmosphere */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-purple-300/30 via-indigo-200/20 to-transparent blur-3xl opacity-80"></div>
        <div className="absolute top-1/3 -left-32 w-80 h-80 bg-purple-200/40 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -right-32 w-80 h-80 bg-violet-200/40 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-grid-pattern-purple opacity-30"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* ========================================================================= */}
        {/* SECTION HEADER                                                            */}
        {/* ========================================================================= */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-100 text-purple-900 text-xs font-black uppercase tracking-wider border border-purple-200 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-purple-700" />
            <span>See MultiStore in Action</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 font-['Outfit'] tracking-tight">
            Your local shops,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-900 via-indigo-800 to-purple-600">
              before you arrive.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto font-normal">
            Discover nearby shops, order in 15 seconds, and pick up your packed parcel without waiting in long counter queues.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* CENTERED SMARTPHONE WITH SCROLL ENTRANCE & FLOATING BADGES               */}
        {/* ========================================================================= */}
        <div className="relative flex justify-center items-center my-6">
          
          {/* Scroll-Linked Phone Container with Smooth Ease */}
          <div
            className={`relative transition-all duration-1000 transform ease-out ${
              isVisible
                ? 'translate-y-0 opacity-100 scale-100'
                : 'translate-y-14 opacity-0 scale-[0.94]'
            }`}
          >
            {/* Floating Feature Badges around the Smartphone on Desktop */}
            <div
              className={`hidden xl:block absolute -top-4 -left-20 z-30 transition-all duration-700 delay-300 transform ${
                isVisible ? 'translate-y-0 opacity-100' : '-translate-y-6 opacity-0'
              }`}
            >
              <FloatingFeature
                emoji="🥛"
                title="Milk ₹56 nearby"
                subtitle="Updated today at Shree Dairy"
                badge="In Stock"
                badgeColor="bg-emerald-50 text-emerald-800 border border-emerald-200"
                animationClass="animate-float"
                onClick={() => triggerToast('Shree Dairy price verified: ₹56 / 1L')}
              />
            </div>

            <div
              className={`hidden xl:block absolute top-8 -right-20 z-30 transition-all duration-700 delay-500 transform ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <FloatingFeature
                emoji="⭐"
                title="Shop saved"
                subtitle="Mahesh Kirana in My Shops"
                badge="1-Tap Reorder"
                badgeColor="bg-purple-100 text-purple-900 border border-purple-200"
                animationClass="animate-float"
                onClick={() => triggerToast('Mahesh Kirana saved in favorites')}
              />
            </div>

            <div
              className={`hidden xl:block absolute -bottom-6 -left-16 z-30 transition-all duration-700 delay-700 transform ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <FloatingFeature
                emoji="🚶"
                title="Arriving in 6 min"
                subtitle="Shop is packing your parcel"
                badge="Live ETA"
                badgeColor="bg-amber-100 text-amber-900 border border-amber-200"
                animationClass="animate-float"
                onClick={() => triggerToast('Live ETA sent to shopkeeper')}
              />
            </div>

            <div
              className={`hidden xl:block absolute bottom-12 -right-16 z-30 transition-all duration-700 delay-900 transform ${
                isVisible ? 'translate-y-0 opacity-100' : '-translate-y-6 opacity-0'
              }`}
            >
              <FloatingFeature
                emoji="📦"
                title="Order ready"
                subtitle="Pickup code: LC-2048"
                badge="Ready"
                badgeColor="bg-emerald-50 text-emerald-800 border border-emerald-200"
                animationClass="animate-float"
                onClick={() => triggerToast('Token LC-2048 ready at counter')}
              />
            </div>

            {/* The Master Smartphone Cinematic Demo Component */}
            <CinematicProductDemo />

          </div>

        </div>

      </div>

      {/* Global Interactive Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 text-sm font-semibold flex items-center gap-2.5 animate-in slide-in-from-bottom-5 duration-300">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </section>
  );
};
