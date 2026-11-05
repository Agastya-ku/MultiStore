import React, { useState } from 'react';
import { MerchantLayout } from '../../components/layout/MerchantLayout';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/Button';
import {
  A5AcrylicStandee,
  A4WindowPoster,
  PocketHandoutCard
} from '../../components/qr/StandeeTemplates';
import {
  Printer,
  Check,
  HelpCircle
} from 'lucide-react';

export const MerchantQRPage: React.FC = () => {
  const { currentMerchantShop } = useApp();
  const [selectedFormat, setSelectedFormat] = useState<'A5' | 'A4' | 'Pocket'>('A5');
  const [copied, setCopied] = useState(false);

  const storeUrl = `${window.location.origin}/shop/${currentMerchantShop.id}?source=qr_standee`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(storeUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <MerchantLayout>
      <div className="space-y-8 max-w-4xl mx-auto">
        
        {/* Header & Format Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit']">
              Counter QR Standee & Poster Kit
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Printable collateral for {currentMerchantShop.name} counter so shoppers save your store in 1-tap
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="md"
              onClick={handlePrint}
              leftIcon={<Printer className="w-4 h-4" />}
            >
              Print This Format
            </Button>
          </div>
        </div>

        {/* Format Selector Pills */}
        <div className="flex items-center gap-2 bg-white p-2 rounded-2xl border border-purple-100 shadow-2xs print:hidden">
          <button
            onClick={() => setSelectedFormat('A5')}
            className={`flex-1 py-2.5 px-3 rounded-xl font-extrabold text-xs transition-all cursor-pointer text-center ${
              selectedFormat === 'A5'
                ? 'bg-purple-700 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-purple-50'
            }`}
          >
            A5 Acrylic Standee (Counter Desk)
          </button>

          <button
            onClick={() => setSelectedFormat('A4')}
            className={`flex-1 py-2.5 px-3 rounded-xl font-extrabold text-xs transition-all cursor-pointer text-center ${
              selectedFormat === 'A4'
                ? 'bg-purple-700 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-purple-50'
            }`}
          >
            A4 Storefront Window Poster
          </button>

          <button
            onClick={() => setSelectedFormat('Pocket')}
            className={`flex-1 py-2.5 px-3 rounded-xl font-extrabold text-xs transition-all cursor-pointer text-center ${
              selectedFormat === 'Pocket'
                ? 'bg-purple-700 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-purple-50'
            }`}
          >
            Pocket Bag-Insert Card
          </button>
        </div>

        {/* LIVE STANDEE / POSTER PREVIEW (Printable Area) */}
        <div className="py-2">
          {selectedFormat === 'A5' && (
            <A5AcrylicStandee shop={currentMerchantShop} storeUrl={storeUrl} />
          )}

          {selectedFormat === 'A4' && (
            <A4WindowPoster shop={currentMerchantShop} storeUrl={storeUrl} />
          )}

          {selectedFormat === 'Pocket' && (
            <PocketHandoutCard shop={currentMerchantShop} storeUrl={storeUrl} />
          )}
        </div>

        {/* Counter Placement Guidelines & Tips */}
        <div className="bg-white border border-purple-100 rounded-3xl p-6 space-y-4 shadow-2xs print:hidden">
          <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm font-['Outfit']">
            <HelpCircle className="w-4 h-4 text-purple-700" />
            <h3>Placement Guidelines for Shopkeepers</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-700">
            <div className="p-3.5 bg-[#FAF8FF] rounded-2xl border border-purple-100 space-y-1">
              <strong className="text-slate-900 block">1. Next to UPI Soundbox</strong>
              <p className="text-[11px] text-slate-500">
                Place the A5 standee right where customers look when paying their bill.
              </p>
            </div>

            <div className="p-3.5 bg-[#FAF8FF] rounded-2xl border border-purple-100 space-y-1">
              <strong className="text-slate-900 block">2. Standard Acrylic Stand</strong>
              <p className="text-[11px] text-slate-500">
                Fits into any standard ₹80 T-shape transparent acrylic stand from any stationery store.
              </p>
            </div>

            <div className="p-3.5 bg-[#FAF8FF] rounded-2xl border border-purple-100 space-y-1">
              <strong className="text-slate-900 block">3. Zero App Friction</strong>
              <p className="text-[11px] text-slate-500">
                Customers don't need to install any app. iPhone and Android camera apps scan it instantly.
              </p>
            </div>
          </div>
        </div>

        {/* Web Link Sharing Tool */}
        <div className="bg-white border border-purple-100 rounded-3xl p-5 space-y-3 shadow-2xs print:hidden">
          <h4 className="text-xs font-extrabold uppercase text-slate-500 tracking-wider">
            Direct Store URL Encoded in this QR
          </h4>

          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={storeUrl}
              className="flex-1 p-2.5 bg-[#FAF8FF] border border-purple-200 rounded-xl text-xs font-mono text-slate-800 focus:outline-none"
            />
            <Button
              variant="secondary"
              size="sm"
              onClick={handleCopyLink}
              leftIcon={copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : undefined}
            >
              {copied ? 'Copied!' : 'Copy Link'}
            </Button>
          </div>
        </div>

      </div>
    </MerchantLayout>
  );
};
