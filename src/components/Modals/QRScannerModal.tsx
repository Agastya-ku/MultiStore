import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  X,
  Camera,
  Flashlight,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface QRScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QRScannerModal: React.FC<QRScannerModalProps> = ({ isOpen, onClose }) => {
  const { shops, saveShop } = useApp();
  const navigate = useNavigate();
  const [flashlight, setFlashlight] = useState(false);
  const [scannedShopName, setScannedShopName] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleScanShop = (shopId: string, shopName: string) => {
    setScannedShopName(shopName);
    saveShop(shopId);

    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {}

    setTimeout(() => {
      onClose();
      navigate(`/shop/${shopId}`);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 max-w-sm w-full space-y-5 text-white shadow-2xl animate-in zoom-in-95 relative overflow-hidden">
        
        {/* Top Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Camera className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-black font-['Outfit']">
              Scan Store Counter QR
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setFlashlight(!flashlight)}
              className={`p-2 rounded-xl transition-colors cursor-pointer ${
                flashlight ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
              title="Toggle Flashlight"
            >
              <Flashlight className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 bg-slate-800 text-slate-400 hover:text-white rounded-xl cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Camera Viewfinder Box */}
        <div className="relative aspect-square bg-slate-950 rounded-3xl border-2 border-dashed border-emerald-500/60 overflow-hidden flex flex-col items-center justify-center p-6 shadow-inner">
          
          {/* Laser Scanning Animation Bar */}
          <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent animate-pulse shadow-lg shadow-emerald-400/50 top-1/3"></div>

          {/* 4 Corner Reticles */}
          <div className="absolute top-4 left-4 w-6 h-6 border-t-3 border-l-3 border-emerald-400 rounded-tl-lg"></div>
          <div className="absolute top-4 right-4 w-6 h-6 border-t-3 border-r-3 border-emerald-400 rounded-tr-lg"></div>
          <div className="absolute bottom-4 left-4 w-6 h-6 border-b-3 border-l-3 border-emerald-400 rounded-bl-lg"></div>
          <div className="absolute bottom-4 right-4 w-6 h-6 border-b-3 border-r-3 border-emerald-400 rounded-br-lg"></div>

          {scannedShopName ? (
            <div className="text-center space-y-2 animate-in zoom-in-95">
              <div className="w-12 h-12 rounded-full bg-emerald-500 text-slate-950 mx-auto flex items-center justify-center font-bold">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="text-sm font-black font-['Outfit'] text-white">
                {scannedShopName}
              </h4>
              <span className="text-xs text-emerald-400 font-bold block">
                ❤️ Saved to My Shops! Opening...
              </span>
            </div>
          ) : (
            <div className="text-center space-y-1.5 z-10">
              <span className="text-3xl">📷</span>
              <p className="text-xs font-bold text-slate-200">
                Point at any physical MultiStore counter standee
              </p>
              <span className="text-[10px] text-slate-500 font-mono block">
                Auto-saves store & opens catalog
              </span>
            </div>
          )}
        </div>

        {/* Quick Simulation Bar for Physical Stores */}
        <div className="space-y-2">
          <span className="text-[10px] font-bold uppercase text-slate-400 block tracking-wider">
            Or tap a nearby physical store QR to test scan:
          </span>

          <div className="grid grid-cols-3 gap-1.5 text-xs">
            {shops.slice(0, 3).map((shop) => (
              <button
                key={shop.id}
                onClick={() => handleScanShop(shop.id, shop.name)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-emerald-950 hover:border-emerald-700 border border-slate-700 text-center transition-all cursor-pointer group"
              >
                <span className="text-base block mb-0.5 group-hover:scale-110 transition-transform">
                  {shop.imageEmoji}
                </span>
                <span className="text-[10px] font-bold text-white block truncate">
                  {shop.name.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
