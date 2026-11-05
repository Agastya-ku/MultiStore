import React from 'react';
import { MarketingNavbar } from '../components/layout/MarketingNavbar';
import { Hero } from '../components/Hero';
import { BusinessValueSection } from '../components/home/BusinessValueSection';
import { ExploreStoresSection } from '../components/home/ExploreStoresSection';
import { ProductDemoSection } from '../components/ProductDemoSection';
import { ProblemSection } from '../components/ProblemSection';
import { HowItWorks } from '../components/HowItWorks';
import { MyShopsDemo } from '../components/MyShopsDemo';
import { OnMyWayDemo } from '../components/OnMyWayDemo';
import { PriceDiscovery } from '../components/PriceDiscovery';
import { MerchantDashboard } from '../components/MerchantDashboard';
import { QRSection } from '../components/QRSection';
import { Pricing } from '../components/Pricing';
import { FAQ } from '../components/FAQ';
import { FinalCTA } from '../components/FinalCTA';
import { Footer } from '../components/layout/Footer';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAF8FF] text-slate-900 flex flex-col font-sans selection:bg-purple-200 selection:text-purple-950 overflow-x-hidden">
      
      {/* 1. STICKY MARKETING HEADER */}
      <MarketingNavbar />

      <main className="flex-grow">
        
        {/* 2. ZONE 1: CINEMATIC FULL-SCREEN PHOTOGRAPHIC HERO */}
        <section className="relative">
          <Hero />
        </section>

        {/* 3. NEW SECTION 1: INTRODUCTION / BUSINESS VALUE */}
        <BusinessValueSection />

        {/* 4. NEW SECTION 2: EXPLORE STORES NEAR TO YOU */}
        <ExploreStoresSection />

        {/* 5. ZONE 2: PRODUCT DEMO SECTION (Scroll-Triggered Centered Smartphone Walkthrough) */}
        <ProductDemoSection />

        {/* 4. ZONE 3: PROBLEM / THE FRICTION (Clean White with Generous Whitespace & Blended Street Photography) */}
        <section className="bg-white border-b border-purple-100/80">
          <ProblemSection />
        </section>

        {/* 5. ZONE 4: 4-STEP WORKFLOW (Soft Lavender Tint #FAF8FF) */}
        <section className="bg-[#FAF8FF] border-b border-purple-100/80">
          <HowItWorks />
        </section>

        {/* 6. ZONE 5: "MY SHOPS" HABITUAL COLLECTION (Light Lavender #FAF8FF + Handover Photography) */}
        <section className="bg-[#FAF8FF] border-b border-purple-100">
          <MyShopsDemo />
        </section>

        {/* 7. ZONE 6: "ON MY WAY" SIGNATURE FLOW (Soft Purple/Lavender Ambient Container) */}
        <section className="bg-white border-b border-purple-100">
          <OnMyWayDemo />
        </section>

        {/* 8. ZONE 7: TRANSPARENT PRICE COMPARISON (Clean Lavender/White Canvas) */}
        <section className="bg-[#FAF8FF] border-b border-purple-100/80">
          <PriceDiscovery />
        </section>

        {/* 9. ZONE 8: MERCHANT COUNTER OPERATING SYSTEM (Soft Neutral Canvas #FAF8FF) */}
        <section className="bg-white border-b border-purple-100/80">
          <MerchantDashboard />
        </section>

        {/* 10. ZONE 9: PHYSICAL ACRYLIC QR STANDEE KIT (Clean White + Customer Scan Photography) */}
        <section className="bg-white border-b border-purple-100/80">
          <QRSection />
        </section>

        {/* 11. ZONE 10: 0% COMMISSION PRICING MATRIX (Soft Lavender Tint #FAF8FF) */}
        <section className="bg-[#FAF8FF] border-b border-purple-100/80">
          <Pricing />
        </section>

        {/* 12. ZONE 11: FREQUENTLY ASKED QUESTIONS (Clean White Canvas) */}
        <section className="bg-white border-b border-purple-100/80">
          <FAQ />
        </section>

        {/* 13. ZONE 12: FINAL CALL TO ACTION (Deep Royal Purple #130924 to #2E1065 with Photography Overlay) */}
        <section className="bg-[#0F0826] bg-grid-faint-dark relative text-white">
          <FinalCTA />
        </section>

      </main>

      {/* 14. MODERN BRAND FOOTER */}
      <Footer />

    </div>
  );
};
