import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CustomerAppLayout } from '../../components/layout/CustomerAppLayout';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import {
  Heart,
  QrCode,
  Repeat,
  Trash2,
  Sparkles,
  Star
} from 'lucide-react';
import { QRScannerModal } from '../../components/Modals/QRScannerModal';
import confetti from 'canvas-confetti';

export const MyShopsPage: React.FC = () => {
  const { shops, savedShopIds, unsaveShop, repeatUsualOrder } = useApp();
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const savedShops = shops.filter(
    (s) =>
      savedShopIds.includes(s.id) ||
      (s.id === 'b0000000-0000-0000-0000-000000000001' && savedShopIds.includes('shree-dairy')) ||
      (s.id === 'b0000000-0000-0000-0000-000000000002' && savedShopIds.includes('mahesh-kirana')) ||
      (s.id === 'shree-dairy' && savedShopIds.includes('b0000000-0000-0000-0000-000000000001')) ||
      (s.id === 'mahesh-kirana' && savedShopIds.includes('b0000000-0000-0000-0000-000000000002'))
  );

  const handleRepeat = (shopId: string, shopName: string) => {
    repeatUsualOrder(shopId);
    try {
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
    } catch {}
    setToast(`Loaded usual order from ${shopName} into Cart!`);
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <CustomerAppLayout>
      <div className="space-y-6">
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 fill-purple-600 text-purple-600" />
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit'] tracking-tight">
                My Shops Collection
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Your personal shelf of trusted local shops with 1-tap habitual repeat baskets
            </p>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsQrModalOpen(true)}
            leftIcon={<QrCode className="w-4 h-4" />}
          >
            Scan Counter QR
          </Button>
        </div>

        {/* Toast */}
        {toast && (
          <div className="p-3.5 bg-slate-900 text-white rounded-2xl text-xs font-bold flex items-center justify-between shadow-xl animate-in fade-in">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{toast}</span>
            </div>
            <Link to="/cart" className="text-amber-400 hover:underline">
              Go to Cart →
            </Link>
          </div>
        )}

        {/* Saved Shops List */}
        {savedShops.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedShops.map((shop) => (
              <Card
                key={shop.id}
                variant="white"
                padding="md"
                className="hover:border-emerald-300 transition-all space-y-4 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <Link to={`/shop/${shop.id}`} className="flex items-center gap-3 group flex-1">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-2xl group-hover:scale-105 transition-transform shrink-0 shadow-2xs">
                        {shop.imageEmoji}
                      </div>
                      <div>
                        <h3 className="text-base font-extrabold text-slate-900 group-hover:text-emerald-800 transition-colors font-['Outfit']">
                          {shop.name}
                        </h3>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                          <span className="text-emerald-700 font-bold">{shop.distance}</span>
                          <span>·</span>
                          <span>{shop.category} Store</span>
                          <span>·</span>
                          <span className="flex items-center gap-0.5 text-amber-600 font-bold">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                            {shop.rating}
                          </span>
                        </div>
                      </div>
                    </Link>

                    <button
                      onClick={() => unsaveShop(shop.id)}
                      className="p-2 text-slate-300 hover:text-rose-600 rounded-xl hover:bg-rose-50 cursor-pointer transition-colors"
                      title="Remove from My Shops"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Habitual Repeat Basket Card */}
                  {shop.usualOrder && (
                    <div className="mt-4 p-3.5 bg-[#FAF9F5] rounded-2xl border border-slate-200/90 space-y-2.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">
                          YOUR USUAL REPEAT BASKET
                        </span>
                        <span className="font-mono font-black text-slate-900 text-sm">
                          ₹{shop.usualOrder.total}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5 text-xs text-slate-700 font-semibold">
                        {shop.usualOrder.items.map((it, idx) => (
                          <span
                            key={idx}
                            className="bg-white px-2.5 py-1 rounded-xl border border-slate-200 text-[11px]"
                          >
                            {it}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleRepeat(shop.id, shop.name)}
                    className="flex-1 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl shadow-xs flex items-center justify-center gap-1.5 transition-transform hover:scale-102 cursor-pointer"
                  >
                    <Repeat className="w-3.5 h-3.5" />
                    <span>Order Again (₹{shop.usualOrder?.total || 96})</span>
                  </button>

                  <Link
                    to={`/shop/${shop.id}`}
                    className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition-colors"
                  >
                    Browse
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 shadow-xs space-y-4 max-w-md mx-auto">
            <div className="w-16 h-16 rounded-3xl bg-purple-50 text-purple-600 mx-auto flex items-center justify-center">
              <Heart className="w-8 h-8 fill-purple-600" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 font-['Outfit']">
              No shops saved yet
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Scan a physical QR code at any local counter or tap the heart on nearby stores to save them here for 1-tap repeat orders.
            </p>
            <div className="pt-2 flex flex-col gap-2">
              <Button
                variant="primary"
                onClick={() => setIsQrModalOpen(true)}
                leftIcon={<QrCode className="w-4 h-4" />}
              >
                Scan Counter QR Code
              </Button>
              <Button
                to="/shops"
                variant="secondary"
              >
                Browse All Nearby Stores
              </Button>
            </div>
          </div>
        )}

        {/* QR Scanner Modal */}
        <QRScannerModal
          isOpen={isQrModalOpen}
          onClose={() => setIsQrModalOpen(false)}
        />

      </div>
    </CustomerAppLayout>
  );
};
