import React from 'react';
import { MarketingNavbar } from '../../components/layout/MarketingNavbar';
import { Footer } from '../../components/Footer';
import { FAQ } from '../../components/FAQ';

export const FAQPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-900 flex flex-col font-sans">
      <MarketingNavbar />

      <main className="flex-1 pt-12">
        <FAQ />
      </main>

      <Footer />
    </div>
  );
};
