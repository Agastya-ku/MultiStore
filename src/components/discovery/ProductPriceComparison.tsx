import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  MapPin,
  Clock,
  Plus,
  Minus,
  Store
} from 'lucide-react';
import type { Product, Shop } from '../../types';

interface ProductWithShopMeta extends Product {
  shopDistance: string;
  shopRating: number;
  isLowestPrice?: boolean;
}

interface ProductPriceComparisonProps {
  searchQuery: string;
  selectedCategory: string;
  maxDistanceMeters: number;
  openOnly: boolean;
}

export const ProductPriceComparison: React.FC<ProductPriceComparisonProps> = ({
  searchQuery,
  selectedCategory,
  maxDistanceMeters,
  openOnly
}) => {
  const { shops, cart, addToCart, updateCartQuantity } = useApp();

  // Flatten and aggregate products from all shops
  const allProductsWithShop: ProductWithShopMeta[] = [];

  shops.forEach((shop: Shop) => {
    if (openOnly && !shop.isOpen) return;

    // Parse distance integer
    const distNum = parseInt(shop.distance.replace(/[^0-9]/g, '')) || 500;
    if (distNum > maxDistanceMeters) return;

    if (selectedCategory !== 'All' && shop.category !== selectedCategory) return;

    shop.products.forEach((prod) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        prod.name.toLowerCase().includes(q) ||
        prod.category.toLowerCase().includes(q) ||
        shop.name.toLowerCase().includes(q);

      if (matchesSearch) {
        allProductsWithShop.push({
          ...prod,
          shopDistance: shop.distance,
          shopRating: shop.rating
        });
      }
    });
  });

  // Calculate lowest price for query grouping
  if (allProductsWithShop.length > 0) {
    const minPrice = Math.min(...allProductsWithShop.map((p) => p.price));
    allProductsWithShop.forEach((p) => {
      if (p.price === minPrice && allProductsWithShop.length > 1) {
        p.isLowestPrice = true;
      }
    });
  }

  const getProductQuantityInCart = (productId: string) => {
    const item = cart.items.find((i) => i.productId === productId);
    return item ? item.quantity : 0;
  };

  if (allProductsWithShop.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 space-y-3">
        <Store className="w-10 h-10 mx-auto text-slate-300" />
        <h3 className="text-base font-extrabold text-slate-900 font-['Outfit']">
          No products found for "{searchQuery}"
        </h3>
        <p className="text-xs text-slate-500">
          Try searching for 'Milk', 'Dahi', 'Paneer', 'Atta', or 'Eggs' to compare local prices.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Comparison Header Meta */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1 font-semibold">
        <span>
          Found <strong>{allProductsWithShop.length}</strong> matching items across nearby shops
        </span>
        <span className="hidden sm:inline">Real-time store counter rates</span>
      </div>

      {/* Comparison Cards List */}
      <div className="space-y-3">
        {allProductsWithShop.map((product) => {
          const qty = getProductQuantityInCart(product.id);

          return (
            <div
              key={`${product.shopId}-${product.id}`}
              className={`bg-white rounded-3xl p-4 sm:p-5 border transition-all shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                product.isLowestPrice
                  ? 'border-emerald-500/80 ring-1 ring-emerald-500/20 shadow-sm'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              {/* Product & Store Details */}
              <div className="flex items-start gap-3.5 flex-1">
                <span className="text-3xl p-2 bg-[#FAF9F5] rounded-2xl border border-slate-100 shrink-0">
                  {product.imageEmoji}
                </span>

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                      {product.name}
                    </h3>
                    {product.isLowestPrice && (
                      <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 font-mono font-black text-[10px] uppercase tracking-wider">
                        Lowest Counter Rate
                      </span>
                    )}
                  </div>

                  {/* Store Link & Distance */}
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <Link
                      to={`/shop/${product.shopId}`}
                      className="font-bold text-slate-900 hover:text-emerald-800 flex items-center gap-1 hover:underline"
                    >
                      <Store className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span>{product.shopName}</span>
                    </Link>
                    <span>·</span>
                    <span className="font-bold text-emerald-700 flex items-center gap-0.5">
                      <MapPin className="w-3 h-3" />
                      {product.shopDistance}
                    </span>
                    <span>·</span>
                    <span className="text-slate-400 font-mono text-[11px]">
                      {product.unit}
                    </span>
                  </div>

                  {/* Last Updated Timestamp & Stock Status */}
                  <div className="flex items-center gap-2.5 text-[11px] pt-0.5 text-slate-400 font-mono">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{product.updatedAt}</span>
                    </span>
                    <span>·</span>
                    <span className={product.inStock ? 'text-emerald-700 font-bold' : 'text-rose-600 font-bold'}>
                      {product.inStock ? '🟢 In Stock' : '🔴 Out of Stock'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Price & Add to Cart Controls */}
              <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                <div className="text-left sm:text-right">
                  <div className="text-xl sm:text-2xl font-black text-slate-900 font-['Outfit'] leading-none">
                    ₹{product.price}
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono block mt-0.5">
                    Counter rate
                  </span>
                </div>

                <div>
                  {!product.inStock ? (
                    <span className="text-xs font-bold text-rose-700 bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-200 block text-center">
                      Out of Stock
                    </span>
                  ) : qty > 0 ? (
                    <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-300 rounded-xl p-1 shadow-2xs">
                      <button
                        onClick={() => updateCartQuantity(product.id, qty - 1)}
                        className="w-7 h-7 rounded-lg bg-white text-emerald-800 font-bold flex items-center justify-center hover:bg-emerald-100 cursor-pointer shadow-2xs"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-black text-emerald-900 px-1 font-mono">
                        {qty}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(product.id, qty + 1)}
                        className="w-7 h-7 rounded-lg bg-emerald-700 text-white font-bold flex items-center justify-center hover:bg-emerald-800 cursor-pointer shadow-2xs"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => addToCart(product, 1)}
                      className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs rounded-xl shadow-xs transition-transform hover:scale-102 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add (₹{product.price})</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
