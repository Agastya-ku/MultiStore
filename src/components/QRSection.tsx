import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  QrCode,
  Smartphone,
  CheckCircle2,
  ArrowRight,
  Store,
  Printer
} from 'lucide-react';

interface QRSectionProps {
  onOpenQrScanner?: () => void;
  onOpenMerchantDemo?: () => void;
}

export const QRSection: React.FC<QRSectionProps> = () => {
  const [isScanned, setIsScanned] = useState(false);

  const simulateScan = () => {
    setIsScanned(true);
    setTimeout(() => {
      setIsScanned(false);
    }, 4000);
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      
      {/* Background Soft Mesh Glow */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-[700px] h-[400px] bg-purple-100/40 rounded-full blur-3xl opacity-60"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 text-purple-900 text-xs font-extrabold uppercase tracking-widest border border-purple-200">
            <QrCode className="w-3.5 h-3.5 text-purple-700" />
            <span>Physical to Digital Bridge</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight font-['Outfit']">
            One QR code brings your shop online.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Turn your counter into an interactive digital storefront. Regulars scan once with their phone camera, save your shop forever, and start ordering ahead.
          </p>
        </div>

        {/* Dual Layout: Left Authentic Photography & Standee / Right Features */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center max-w-6xl mx-auto">
          
          {/* Left: Authentic Indian Customer Scanning QR Standee Photography */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-purple-100 group">
              <img 
                src={`${import.meta.env.BASE_URL}images/customer_qr_scan.jpg`} 
                alt="Customer scanning MultiStore QR standee at Indian grocery counter"
                className="w-full h-80 sm:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E0A3C]/90 via-[#1E0A3C]/30 to-transparent flex flex-col justify-end p-6 text-white">
                <span className="text-[10px] font-mono uppercase text-purple-300 font-bold tracking-wider mb-1">
                  ZERO APP DOWNLOAD MANDATORY
                </span>
                <h4 className="text-base sm:text-lg font-black font-['Outfit'] leading-snug">
                  Scan at counter → Opens your shop in mobile browser → Saved in 1 tap.
                </h4>
              </div>
            </div>
          </div>

          {/* Right: Acrylic Counter Standee Plaque Preview & Interactive Scan */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="bg-[#FAF8FF] rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-lg space-y-5">
              
              <div className="flex items-center justify-between pb-3 border-b border-purple-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-purple-700 text-white flex items-center justify-center font-bold text-xs shadow-2xs">
                    <Store className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">
                      A5 Acrylic Counter Standee
                    </h3>
                    <p className="text-[11px] text-slate-500">Premium weatherproof desk plaque kit</p>
                  </div>
                </div>

                <span className="text-[10px] font-bold text-purple-900 bg-purple-100 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Included Free
                </span>
              </div>

              {/* Interactive Scan Test */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700">Scan Simulation Status:</span>
                  <span className="text-[11px] font-mono text-purple-800 font-bold">
                    {isScanned ? '✓ CONNECTED & SAVED' : 'READY TO SCAN'}
                  </span>
                </div>

                {isScanned ? (
                  <div className="p-3.5 bg-purple-50 text-purple-950 rounded-2xl border border-purple-200 text-xs font-bold flex items-center gap-2 animate-in fade-in shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-purple-700 shrink-0" />
                    <span>✓ Shree Dairy added to customer's My Shops network!</span>
                  </div>
                ) : (
                  <button
                    onClick={simulateScan}
                    className="w-full py-3 px-3 bg-white hover:bg-purple-50 text-purple-950 text-xs font-bold rounded-2xl border border-purple-200 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
                  >
                    <Smartphone className="w-4 h-4 text-purple-700" />
                    <span>Tap to Simulate Customer Phone Scan</span>
                  </button>
                )}
              </div>

              {/* 3 Core Value Bullet Points */}
              <div className="space-y-2 text-xs font-semibold text-slate-700 bg-white p-4 rounded-2xl border border-purple-100/80">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-600"></span>
                  <span>Direct QR: Point camera → View live stock & prices</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-600"></span>
                  <span>Instant Habit: Save shop to phone home screen</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-600"></span>
                  <span>Commute Pre-Order: Pack orders ahead with 0 wait</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <Link
                  to="/merchant/onboarding"
                  className="w-full sm:w-auto flex-1 px-5 py-3.5 text-xs font-extrabold text-white bg-purple-700 hover:bg-purple-800 rounded-xl shadow-md shadow-purple-950/15 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] cursor-pointer text-center"
                >
                  <span>Get Standee for Your Shop</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/merchant/qr"
                  className="w-full sm:w-auto px-4 py-3.5 text-xs font-bold text-slate-700 bg-white hover:bg-purple-50 border border-purple-200 rounded-xl shadow-2xs flex items-center justify-center gap-2 transition-colors cursor-pointer text-center"
                >
                  <Printer className="w-4 h-4 text-slate-500" />
                  <span>View Printable Kit</span>
                </Link>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
