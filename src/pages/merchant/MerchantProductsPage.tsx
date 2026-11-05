import React, { useState, useEffect } from 'react';
import { MerchantLayout } from '../../components/layout/MerchantLayout';
import { useApp } from '../../context/AppContext';
import { catalogService } from '../../services';
import {
  Plus,
  Trash2,
  Check,
  X,
  Sparkles,
  Search,
  BookOpen,
  SlidersHorizontal,
  PackageCheck
} from 'lucide-react';
import type { Product } from '../../types';

export const MerchantProductsPage: React.FC = () => {
  const {
    currentMerchantShop,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleProductStock
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addMode, setAddMode] = useState<'catalog' | 'custom'>('catalog');

  // Master Catalog search state
  const [catalogQuery, setCatalogQuery] = useState('');
  const [catalogResults, setCatalogResults] = useState<any[]>([]);
  const [selectedCatalogItem, setSelectedCatalogItem] = useState<any | null>(null);
  const [catalogPrice, setCatalogPrice] = useState<number>(50);
  const [catalogStock, setCatalogStock] = useState<number>(50);
  const [isSearchingCatalog, setIsSearchingCatalog] = useState(false);

  // Custom product form state
  const [name, setName] = useState('');
  const [price, setPrice] = useState<number>(50);
  const [unit, setUnit] = useState('1L Pouch');
  const [category, setCategory] = useState('Dairy');
  const [imageEmoji, setImageEmoji] = useState('🥛');
  const [toast, setToast] = useState<string | null>(null);

  // Inline editing state: { [productId]: price / stock }
  const [inlinePrices, setInlinePrices] = useState<Record<string, number>>({});
  const [inlineStocks, setInlineStocks] = useState<Record<string, number>>({});

  // Search master catalog on query change or modal open
  useEffect(() => {
    let active = true;
    if (isAddModalOpen && addMode === 'catalog') {
      const fetchCatalog = async () => {
        setIsSearchingCatalog(true);
        try {
          const items = await catalogService.searchCatalogWithCategory(catalogQuery);
          if (active) {
            setCatalogResults(items || []);
          }
        } catch {
          // ignore
        } finally {
          if (active) setIsSearchingCatalog(false);
        }
      };
      void fetchCatalog();
    }
    return () => {
      active = false;
    };
  }, [isAddModalOpen, addMode, catalogQuery]);

  const filteredProducts = currentMerchantShop.products.filter(
    (p: Product) =>
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSaveInlinePrice = (productId: string) => {
    const newPrice = inlinePrices[productId];
    if (newPrice !== undefined && newPrice > 0) {
      updateProduct(currentMerchantShop.id, productId, { price: newPrice });
      const updated = { ...inlinePrices };
      delete updated[productId];
      setInlinePrices(updated);
      setToast('Price updated instantly!');
      setTimeout(() => setToast(null), 2000);
    }
  };

  const handleSaveInlineStock = (productId: string) => {
    const newStock = inlineStocks[productId];
    if (newStock !== undefined) {
      updateProduct(currentMerchantShop.id, productId, { stockQuantity: newStock });
      const updated = { ...inlineStocks };
      delete updated[productId];
      setInlineStocks(updated);
      setToast(newStock <= 0 ? 'Stock set to 0 (Auto-marked Out of Stock)' : `Stock updated to ${newStock}!`);
      setTimeout(() => setToast(null), 2000);
    }
  };

  const handleSelectCatalogItem = (item: any) => {
    setSelectedCatalogItem(item);
    setCatalogPrice(item.suggested_price || 50);
    setCatalogStock(50);
  };

  const handleAddCatalogProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCatalogItem) return;

    const newProd: Partial<Product> = {
      catalogProductId: selectedCatalogItem.id,
      name: selectedCatalogItem.name,
      brand: selectedCatalogItem.brand,
      price: Number(catalogPrice),
      stockQuantity: Number(catalogStock),
      unit: selectedCatalogItem.pack_size || selectedCatalogItem.unit || '1 unit',
      category: selectedCatalogItem.category?.name || 'Kirana',
      imageUrl: selectedCatalogItem.image_url,
      imageEmoji: '📦',
      inStock: Number(catalogStock) > 0
    };

    addProduct(currentMerchantShop.id, newProd);
    setIsAddModalOpen(false);
    setSelectedCatalogItem(null);
    setCatalogQuery('');
    setToast(`Added ${selectedCatalogItem.name} at ₹${catalogPrice} to store catalog!`);
    setTimeout(() => setToast(null), 2500);
  };

  const handleCreateCustomProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newProd: Product = {
      id: `p-${Date.now()}`,
      shopId: currentMerchantShop.id,
      shopName: currentMerchantShop.name,
      name,
      price: Number(price),
      unit,
      category,
      imageEmoji: imageEmoji || '📦',
      inStock: true,
      stockQuantity: 50,
      updatedAt: 'Just now'
    };

    addProduct(currentMerchantShop.id, newProd);
    setIsAddModalOpen(false);
    setName('');
    setToast(`Added ${newProd.name} to store catalog!`);
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <MerchantLayout>
      <div className="space-y-6">
        
        {/* Header & Add Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 font-['Outfit']">
              Products & Counter Rates
            </h1>
            <p className="text-xs text-slate-500">
              Manage items, live counter prices, and instant stock availability
            </p>
          </div>

          <button
            onClick={() => {
              setIsAddModalOpen(true);
              setAddMode('catalog');
              setSelectedCatalogItem(null);
            }}
            className="px-4 py-2.5 bg-purple-700 hover:bg-purple-800 text-white font-extrabold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-transform hover:scale-102 cursor-pointer self-start"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Product</span>
          </button>
        </div>

        {/* Toast */}
        {toast && (
          <div className="p-3 bg-purple-700 text-white rounded-2xl text-xs font-bold flex items-center gap-2 shadow-lg animate-in fade-in">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{toast}</span>
          </div>
        )}

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-purple-400" />
          <input
            type="text"
            placeholder="Search items in store catalog..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-purple-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-2xs"
          />
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((product: Product) => {
            const hasInlineEdit = inlinePrices[product.id] !== undefined;
            const hasInlineStockEdit = inlineStocks[product.id] !== undefined;

            return (
              <div
                key={product.id}
                className="bg-white border border-purple-100 rounded-3xl p-4 sm:p-5 space-y-4 shadow-2xs hover:border-purple-200 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      {product.imageUrl ? (
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-10 h-10 object-cover rounded-xl border border-purple-100 shrink-0"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                      ) : (
                        <span className="text-3xl shrink-0">{product.imageEmoji}</span>
                      )}
                      <div>
                        <h3 className="text-sm font-extrabold text-slate-900">
                          {product.name}
                        </h3>
                        <span className="text-xs text-slate-500 font-mono">
                          {product.unit} · {product.category}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => deleteProduct(currentMerchantShop.id, product.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                      title="Delete Product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Price & Stock Control Bar */}
                <div className="pt-3 border-t border-purple-100 space-y-2">
                  <div className="flex items-center justify-between gap-1.5">
                    {/* Inline Price Editor */}
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-mono font-bold text-slate-500">₹</span>
                      <input
                        type="number"
                        defaultValue={product.price}
                        onChange={(e) =>
                          setInlinePrices({
                            ...inlinePrices,
                            [product.id]: Number(e.target.value)
                          })
                        }
                        className="w-16 p-1.5 bg-[#FAF8FF] border border-purple-200 rounded-lg font-mono font-black text-xs text-slate-900 text-center focus:ring-2 focus:ring-purple-500"
                        title="Edit Price"
                      />
                      {hasInlineEdit && (
                        <button
                          onClick={() => handleSaveInlinePrice(product.id)}
                          className="p-1 bg-purple-700 text-white rounded-lg hover:bg-purple-800 cursor-pointer shadow-2xs"
                          title="Save price"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Inline Stock Quantity Editor */}
                    <div className="flex items-center gap-1">
                      <span className="text-[11px] font-bold text-slate-500">Qty:</span>
                      <input
                        type="number"
                        min="0"
                        defaultValue={product.stockQuantity ?? (product.inStock ? 50 : 0)}
                        onChange={(e) =>
                          setInlineStocks({
                            ...inlineStocks,
                            [product.id]: Math.max(0, parseInt(e.target.value) || 0)
                          })
                        }
                        className="w-14 p-1.5 bg-[#FAF8FF] border border-purple-200 rounded-lg font-mono font-bold text-xs text-slate-900 text-center focus:ring-2 focus:ring-purple-500"
                        title="Edit Stock Quantity (0 marks out of stock)"
                      />
                      {hasInlineStockEdit && (
                        <button
                          onClick={() => handleSaveInlineStock(product.id)}
                          className="p-1 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 cursor-pointer shadow-2xs"
                          title="Save stock"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* 1-Tap Stock Toggle */}
                    <button
                      onClick={() => toggleProductStock(currentMerchantShop.id, product.id)}
                      className={`px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer transition-colors border shrink-0 ${
                        product.inStock
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                          : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                      }`}
                    >
                      {product.inStock ? '🟢 In Stock' : '🔴 Out'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Add Product Modal (Master Catalog Picker & Custom Product) */}
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white border border-purple-100 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl animate-in zoom-in-95 text-slate-900 max-h-[90vh] overflow-y-auto">
              
              {/* Header */}
              <div className="flex items-center justify-between pb-2 border-b border-purple-100">
                <div>
                  <h3 className="text-base font-black font-['Outfit']">
                    Add Product to Store
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Pick from 200+ Master Catalogue items or add your own
                  </p>
                </div>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tab Selector: Master Catalogue vs Custom */}
              <div className="flex items-center gap-1 p-1 bg-purple-50 rounded-2xl border border-purple-100 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => {
                    setAddMode('catalog');
                    setSelectedCatalogItem(null);
                  }}
                  className={`flex-1 py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    addMode === 'catalog'
                      ? 'bg-purple-700 text-white shadow-2xs font-extrabold'
                      : 'text-purple-900 hover:bg-purple-100/50'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Search Master Catalogue</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAddMode('custom')}
                  className={`flex-1 py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    addMode === 'custom'
                      ? 'bg-purple-700 text-white shadow-2xs font-extrabold'
                      : 'text-purple-900 hover:bg-purple-100/50'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Custom Item</span>
                </button>
              </div>

              {/* Mode 1: Search Master Catalogue */}
              {addMode === 'catalog' && (
                <div className="space-y-4">
                  {!selectedCatalogItem ? (
                    <div className="space-y-3">
                      {/* Search Bar */}
                      <div className="relative">
                        <Search className="absolute left-3 top-3 w-4 h-4 text-purple-400" />
                        <input
                          type="text"
                          placeholder="Search 200+ FMCG master items (Amul Milk, Salt, Atta, Dal)..."
                          value={catalogQuery}
                          onChange={(e) => setCatalogQuery(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-[#FAF8FF] border border-purple-200 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-purple-500 font-semibold"
                        />
                      </div>

                      {/* Results List */}
                      <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                        {isSearchingCatalog ? (
                          <div className="p-4 text-center text-xs text-slate-400">
                            Searching master catalogue...
                          </div>
                        ) : catalogResults.length === 0 ? (
                          <div className="p-4 text-center text-xs text-slate-400">
                            No matching products found in master catalogue. Try searching "Milk", "Atta", "Ghee" or switch to Custom Item.
                          </div>
                        ) : (
                          catalogResults.map((item) => (
                            <div
                              key={item.id}
                              className="p-3 bg-[#FAF8FF] hover:bg-purple-50/70 border border-purple-100 rounded-2xl flex items-center justify-between gap-3 transition-colors"
                            >
                              <div className="flex items-center gap-2.5">
                                {item.image_url ? (
                                  <img
                                    src={item.image_url}
                                    alt={item.name}
                                    className="w-8 h-8 rounded-lg object-cover border border-purple-100 shrink-0"
                                    onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
                                  />
                                ) : (
                                  <span className="text-xl">📦</span>
                                )}
                                <div>
                                  <h4 className="text-xs font-bold text-slate-900 line-clamp-1">
                                    {item.name}
                                  </h4>
                                  <p className="text-[10px] text-slate-500">
                                    {item.brand} · {item.pack_size || item.unit} · MRP ₹{item.suggested_price}
                                  </p>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => handleSelectCatalogItem(item)}
                                className="px-3 py-1.5 bg-purple-700 hover:bg-purple-800 text-white rounded-lg text-xs font-black shrink-0 cursor-pointer shadow-2xs"
                              >
                                Select
                              </button>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  ) : (
                    /* Selected Product Configuration Form */
                    <form onSubmit={handleAddCatalogProduct} className="space-y-4">
                      <div className="p-3.5 bg-purple-50 rounded-2xl border border-purple-200 flex items-center gap-3">
                        <PackageCheck className="w-6 h-6 text-purple-700 shrink-0" />
                        <div className="flex-1">
                          <h4 className="text-xs font-black text-purple-950">
                            {selectedCatalogItem.name}
                          </h4>
                          <p className="text-[11px] text-purple-700">
                            {selectedCatalogItem.brand} · {selectedCatalogItem.pack_size || selectedCatalogItem.unit} · Suggested MRP ₹{selectedCatalogItem.suggested_price}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedCatalogItem(null)}
                          className="text-[11px] text-purple-700 hover:text-purple-950 font-bold underline cursor-pointer shrink-0"
                        >
                          Change
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <label className="font-bold text-slate-700 block mb-1">
                            Your Counter Price (₹)
                          </label>
                          <input
                            type="number"
                            required
                            value={catalogPrice}
                            onChange={(e) => setCatalogPrice(Number(e.target.value))}
                            className="w-full p-2.5 bg-[#FAF8FF] border border-purple-200 rounded-xl text-slate-900 font-mono font-bold focus:ring-2 focus:ring-purple-500"
                          />
                        </div>

                        <div>
                          <label className="font-bold text-slate-700 block mb-1">
                            Initial Stock (Units)
                          </label>
                          <input
                            type="number"
                            required
                            value={catalogStock}
                            onChange={(e) => setCatalogStock(Number(e.target.value))}
                            className="w-full p-2.5 bg-[#FAF8FF] border border-purple-200 rounded-xl text-slate-900 font-mono font-bold focus:ring-2 focus:ring-purple-500"
                          />
                        </div>
                      </div>

                      <div className="pt-2 flex justify-end gap-2 text-xs">
                        <button
                          type="button"
                          onClick={() => setSelectedCatalogItem(null)}
                          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl cursor-pointer"
                        >
                          Back to List
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white font-black rounded-xl cursor-pointer shadow-md"
                        >
                          Add to Store
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* Mode 2: Custom Product Form */}
              {addMode === 'custom' && (
                <form onSubmit={handleCreateCustomProduct} className="space-y-3 text-xs">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Custom Product Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Homemade Desi Ghee, Fresh Paneer Slab"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full p-2.5 bg-[#FAF8FF] border border-purple-200 rounded-xl text-slate-900 font-semibold focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Counter Price (₹)</label>
                      <input
                        type="number"
                        required
                        value={price}
                        onChange={(e) => setPrice(Number(e.target.value))}
                        className="w-full p-2.5 bg-[#FAF8FF] border border-purple-200 rounded-xl text-slate-900 font-mono font-bold focus:ring-2 focus:ring-purple-500"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Unit / Pack Size</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 500g, 1L, 1kg"
                        value={unit}
                        onChange={(e) => setUnit(e.target.value)}
                        className="w-full p-2.5 bg-[#FAF8FF] border border-purple-200 rounded-xl text-slate-900 font-semibold focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Category</label>
                      <input
                        type="text"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full p-2.5 bg-[#FAF8FF] border border-purple-200 rounded-xl text-slate-900 font-semibold focus:ring-2 focus:ring-purple-500"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Emoji Icon</label>
                      <input
                        type="text"
                        value={imageEmoji}
                        onChange={(e) => setImageEmoji(e.target.value)}
                        className="w-full p-2.5 bg-[#FAF8FF] border border-purple-200 rounded-xl text-slate-900 text-center text-lg focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                  </div>

                  <div className="pt-3 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsAddModalOpen(false)}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white font-black rounded-xl cursor-pointer shadow-md"
                    >
                      Save Custom Product
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>
        )}

      </div>
    </MerchantLayout>
  );
};
