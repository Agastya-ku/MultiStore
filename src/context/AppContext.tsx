import React, { createContext, useContext, useState, useEffect } from 'react';
import type {
  Shop,
  Product,
  Order,
  OrderStatus,
  Cart,
  CartItem,
  CustomerInsight,
  MerchantMetrics
} from '../types';
import {
  shopService,
  shopProductService,
  savedShopService,
  orderService,
  setupReconnectionHandler,
  calculateHaversineKm
} from '../services';
import { isSupabaseConfigured } from '../lib/supabase/client';
import { useAuth } from './AuthContext';

interface AppContextType {
  shops: Shop[];
  savedShopIds: string[];
  cart: Cart;
  orders: Order[];
  currentMerchantShopId: string;
  currentMerchantShop: Shop;
  setCurrentMerchantShopId: (shopId: string) => void;
  
  // Customer Actions
  saveShop: (shopId: string) => void;
  unsaveShop: (shopId: string) => void;
  isShopSaved: (shopId: string) => boolean;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  setCartEta: (minutes: number) => void;
  clearCart: () => void;
  repeatUsualOrder: (shopId: string) => Order | null;
  placeOrder: (customerName?: string, customerPhone?: string, notes?: string) => Promise<Order | null> | Order | null;
  
  // Merchant Actions
  updateOrderStatus: (orderId: string, newStatus: OrderStatus) => Promise<void> | void;
  updateProductStock: (shopId: string, productId: string, inStock: boolean) => void;
  toggleProductStock: (shopId: string, productId: string) => void;
  updateProductPrice: (shopId: string, productId: string, newPrice: number) => void;
  updateProduct: (shopId: string, productId: string, updates: Partial<Product>) => void;
  addProduct: (shopId: string, productData: Partial<Product>) => void;
  deleteProduct: (shopId: string, productId: string) => void;
  toggleStoreOpen: (shopId: string) => void;
  updateShopStatus: (shopId: string, isOpen: boolean) => void;
  togglePauseOrders: (shopId: string) => void;
  addShop: (newShop: Shop) => void;
  onboardNewShop: (shopData: Partial<Shop>) => Shop;
  updateShopDetails: (shopId: string, updates: Partial<Shop>) => void;
  
  // Insights & Metrics
  getMerchantMetrics: (shopId: string) => MerchantMetrics;
  getMerchantCustomers: (shopId: string) => CustomerInsight[];
}

const INITIAL_SHOPS: Shop[] = [
  {
    id: 'shree-dairy',
    name: 'Shree Dairy',
    category: 'Dairy',
    address: 'Shop #4, Sector 7 Market Complex, Near Jodhpur Circle',
    distance: '250m',
    rating: 4.8,
    reviewCount: 342,
    isOpen: true,
    openingHours: '6:30 AM – 10:00 PM',
    phone: '+91 98290 12345',
    qrCodeUrl: '/qr/shree-dairy.svg',
    imageEmoji: '🥛',
    usualOrder: {
      items: ['Full Cream Milk 1L', 'Set Dahi 500g', 'Multigrain Bread'],
      itemCount: 3,
      total: 138,
      lastOrderedDate: 'Yesterday at 6:35 PM'
    },
    products: [
      {
        id: 'sd-1',
        shopId: 'shree-dairy',
        shopName: 'Shree Dairy',
        name: 'Full Cream Milk (1L Pouch)',
        category: 'Dairy',
        price: 58,
        unit: '1L',
        imageEmoji: '🥛',
        inStock: true,
        stockQuantity: 45,
        popularityTag: 'Daily Habit',
        updatedAt: 'Today, 6:00 AM'
      },
      {
        id: 'sd-2',
        shopId: 'shree-dairy',
        shopName: 'Shree Dairy',
        name: 'Set Dahi / Thick Curd (500g)',
        category: 'Dairy',
        price: 40,
        unit: '500g',
        imageEmoji: '🥣',
        inStock: true,
        popularityTag: 'Fresh Batch',
        updatedAt: 'Today, 6:30 AM'
      },
      {
        id: 'sd-3',
        shopId: 'shree-dairy',
        shopName: 'Shree Dairy',
        name: 'Fresh Malai Paneer (250g)',
        category: 'Dairy',
        price: 110,
        unit: '250g',
        imageEmoji: '🧀',
        inStock: true,
        popularityTag: 'Top Rated',
        updatedAt: 'Today, 7:15 AM'
      },
      {
        id: 'sd-4',
        shopId: 'shree-dairy',
        shopName: 'Shree Dairy',
        name: 'Multigrain Sandwich Bread',
        category: 'Bakery',
        price: 42,
        unit: '400g',
        imageEmoji: '🍞',
        inStock: true,
        popularityTag: 'Morning Stock',
        updatedAt: 'Today, 7:00 AM'
      },
      {
        id: 'sd-5',
        shopId: 'shree-dairy',
        shopName: 'Shree Dairy',
        name: 'Salted Table Butter (100g)',
        category: 'Dairy',
        price: 58,
        unit: '100g',
        imageEmoji: '🧈',
        inStock: false,
        popularityTag: 'Out of Stock',
        updatedAt: 'Today, 9:00 AM'
      },
      {
        id: 'sd-6',
        shopId: 'shree-dairy',
        shopName: 'Shree Dairy',
        name: 'Desi Cow Ghee (500ml Jar)',
        category: 'Dairy',
        price: 360,
        unit: '500ml',
        imageEmoji: '🍯',
        inStock: true,
        updatedAt: 'Yesterday'
      }
    ]
  },
  {
    id: 'mahesh-kirana',
    name: 'Mahesh Kirana & General Store',
    category: 'Kirana',
    address: '12, Main Bazaar Road, Opp. SBI Bank',
    distance: '500m',
    rating: 4.6,
    reviewCount: 512,
    isOpen: true,
    openingHours: '7:30 AM – 10:30 PM',
    phone: '+91 98291 54321',
    qrCodeUrl: '/qr/mahesh-kirana.svg',
    imageEmoji: '🛒',
    usualOrder: {
      items: ['Sharbati Atta 5kg', 'Farm Fresh Eggs (6)', 'Premium CTC Tea 250g', 'Toor Dal 1kg'],
      itemCount: 4,
      total: 438,
      lastOrderedDate: '3 days ago'
    },
    products: [
      {
        id: 'mk-milk',
        shopId: 'mahesh-kirana',
        shopName: 'Mahesh Kirana',
        name: 'Full Cream Milk (1L Pouch)',
        category: 'Dairy',
        price: 62,
        unit: '1L',
        imageEmoji: '🥛',
        inStock: false,
        stockQuantity: 0,
        popularityTag: 'Out of Stock',
        updatedAt: 'Today, 8:00 AM'
      },
      {
        id: 'mk-1',
        shopId: 'mahesh-kirana',
        shopName: 'Mahesh Kirana',
        name: 'Sharbati Wheat Atta (5kg Bag)',
        category: 'Kirana',
        price: 215,
        unit: '5kg',
        imageEmoji: '🌾',
        inStock: true,
        popularityTag: 'Popular',
        updatedAt: 'Today, 8:00 AM'
      },
      {
        id: 'mk-2',
        shopId: 'mahesh-kirana',
        shopName: 'Mahesh Kirana',
        name: 'Farm Fresh White Eggs (6 pcs)',
        category: 'Kirana',
        price: 45,
        unit: '6 pcs',
        imageEmoji: '🥚',
        inStock: true,
        popularityTag: 'Fresh Lot',
        updatedAt: 'Today, 8:30 AM'
      },
      {
        id: 'mk-3',
        shopId: 'mahesh-kirana',
        shopName: 'Mahesh Kirana',
        name: 'Premium CTC Chai Leaf (250g)',
        category: 'Kirana',
        price: 90,
        unit: '250g',
        imageEmoji: '☕',
        inStock: true,
        updatedAt: 'Yesterday'
      },
      {
        id: 'mk-4',
        shopId: 'mahesh-kirana',
        shopName: 'Mahesh Kirana',
        name: 'Unpolished Toor Dal (1kg)',
        category: 'Kirana',
        price: 155,
        unit: '1kg',
        imageEmoji: '🥘',
        inStock: true,
        updatedAt: 'Yesterday'
      }
    ]
  },
  {
    id: 'fresh-basket',
    name: 'Fresh Basket Daily Greens',
    category: 'Produce',
    address: 'Corner Stall #2, Sabzi Mandi Gate 1',
    distance: '700m',
    rating: 4.9,
    reviewCount: 189,
    isOpen: true,
    openingHours: '6:00 AM – 9:00 PM',
    phone: '+91 98292 98765',
    qrCodeUrl: '/qr/fresh-basket.svg',
    imageEmoji: '🥬',
    products: [
      {
        id: 'fb-1',
        shopId: 'fresh-basket',
        shopName: 'Fresh Basket',
        name: 'Hybrid Farm Tomatoes (1kg)',
        category: 'Produce',
        price: 28,
        unit: '1kg',
        imageEmoji: '🍅',
        inStock: true,
        updatedAt: 'Today, 6:00 AM'
      },
      {
        id: 'fb-2',
        shopId: 'fresh-basket',
        shopName: 'Fresh Basket',
        name: 'Fresh Coriander / Dhaniya',
        category: 'Produce',
        price: 20,
        unit: 'Bunch',
        imageEmoji: '🌿',
        inStock: true,
        updatedAt: 'Today, 6:15 AM'
      },
      {
        id: 'fb-3',
        shopId: 'fresh-basket',
        shopName: 'Fresh Basket',
        name: 'Mountain Potatoes (1kg)',
        category: 'Produce',
        price: 32,
        unit: '1kg',
        imageEmoji: '🥔',
        inStock: true,
        updatedAt: 'Today, 6:30 AM'
      }
    ]
  },
  {
    id: 'sharma-dairy',
    name: 'Sharma Dairy & Sweets',
    category: 'Dairy',
    address: 'Lane 2, Sector 7 Market',
    distance: '150m',
    rating: 4.7,
    reviewCount: 220,
    isOpen: true,
    openingHours: '6:00 AM – 10:30 PM',
    phone: '+91 98293 45678',
    qrCodeUrl: '/qr/sharma-dairy.svg',
    imageEmoji: '🐮',
    products: [
      {
        id: 'shd-1',
        shopId: 'sharma-dairy',
        shopName: 'Sharma Dairy & Sweets',
        name: 'Standard Toned Milk (1L)',
        category: 'Dairy',
        price: 54,
        unit: '1L',
        imageEmoji: '🥛',
        inStock: true,
        updatedAt: 'Today, 6:00 AM'
      },
      {
        id: 'shd-2',
        shopId: 'sharma-dairy',
        shopName: 'Sharma Dairy & Sweets',
        name: 'Fresh Cow Milk (1L Bottle)',
        category: 'Dairy',
        price: 58,
        unit: '1L',
        imageEmoji: '🥛',
        inStock: true,
        updatedAt: 'Today, 6:00 AM'
      }
    ]
  }
];

const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-1048',
    token: 'LC-2048',
    shopId: 'shree-dairy',
    shopName: 'Shree Dairy',
    customerName: 'Rahul Sharma',
    customerPhone: '+91 98290 12345',
    items: [
      { productId: 'sd-1', productName: 'Full Cream Milk (1L Pouch)', unit: '1L', price: 56, quantity: 1, imageEmoji: '🥛' },
      { productId: 'sd-2', productName: 'Set Dahi / Thick Curd (500g)', unit: '500g', price: 40, quantity: 1, imageEmoji: '🥣' }
    ],
    subtotal: 96,
    status: 'PACKING',
    estimatedArrivalMinutes: 5,
    createdAt: '6:32 PM',
    updatedAt: '6:34 PM',
    pickupCode: 'LC-2048'
  },
  {
    id: 'ord-1047',
    token: 'LC-1822',
    shopId: 'shree-dairy',
    shopName: 'Shree Dairy',
    customerName: 'Priya Joshi',
    customerPhone: '+91 98290 54321',
    items: [
      { productId: 'sd-3', productName: 'Fresh Malai Paneer (250g)', unit: '250g', price: 110, quantity: 1, imageEmoji: '🧀' }
    ],
    subtotal: 110,
    status: 'READY',
    estimatedArrivalMinutes: 2,
    createdAt: '6:25 PM',
    updatedAt: '6:28 PM',
    pickupCode: 'LC-1822'
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

// Sector 7, Jodhpur baseline coordinates for hyperlocal distance calculation
const DEFAULT_USER_LOCATION = {
  latitude: 26.2389,
  longitude: 73.0243
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [shops, setShops] = useState<Shop[]>(() => {
    try {
      const saved = localStorage.getItem('multistore_shops') || localStorage.getItem('localy_shops');
      return saved ? JSON.parse(saved) : INITIAL_SHOPS;
    } catch {
      return INITIAL_SHOPS;
    }
  });

  const [savedShopIds, setSavedShopIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('multistore_saved_shop_ids') || localStorage.getItem('localy_saved_shop_ids');
      return saved ? JSON.parse(saved) : ['shree-dairy', 'mahesh-kirana'];
    } catch {
      return ['shree-dairy', 'mahesh-kirana'];
    }
  });

  const [cart, setCart] = useState<Cart>(() => {
    try {
      const saved = localStorage.getItem('multistore_cart') || localStorage.getItem('localy_cart');
      return saved ? JSON.parse(saved) : { shopId: null, shopName: null, items: [], etaMinutes: 5 };
    } catch {
      return { shopId: null, shopName: null, items: [], etaMinutes: 5 };
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('multistore_orders') || localStorage.getItem('localy_orders');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const { user, profile } = useAuth();
  const customerId = profile?.id || user?.id || null;

  const [currentMerchantShopId, setCurrentMerchantShopId] = useState<string>('shree-dairy');

  const currentMerchantShop: Shop = shops.find((s) =>
    s.id === currentMerchantShopId ||
    (currentMerchantShopId === 'shree-dairy' && (s.name.toLowerCase().includes('shree') || s.id === 'b0000000-0000-0000-0000-000000000001')) ||
    (currentMerchantShopId === 'mahesh-kirana' && (s.name.toLowerCase().includes('mahesh') || s.id === 'b0000000-0000-0000-0000-000000000002'))
  ) || shops[0] || INITIAL_SHOPS[0];

  // Synchronize customer's saved shops with Supabase when authenticated
  useEffect(() => {
    let isMounted = true;
    async function loadCustomerSavedShops() {
      if (!customerId || !isSupabaseConfigured()) return;
      try {
        const liveSavedIds = await savedShopService.getSavedShopIds(customerId);
        if (isMounted && liveSavedIds.length > 0) {
          setSavedShopIds(liveSavedIds);
        }
      } catch (err) {
        console.warn('Notice loading saved shops from Supabase:', err);
      }
    }
    loadCustomerSavedShops();
    return () => {
      isMounted = false;
    };
  }, [customerId]);

  // Synchronize orders with Supabase (Shop-isolated for merchants, user-filtered for customers)
  useEffect(() => {
    let isMounted = true;
    async function loadLiveOrders() {
      if (!isSupabaseConfigured()) return;
      try {
        const liveShopOrders = currentMerchantShop?.id
          ? await orderService.getShopOrders(currentMerchantShop.id)
          : [];
        const liveCustomerOrders = customerId
          ? await orderService.getCustomerOrders(customerId)
          : [];

        if (isMounted && (liveShopOrders.length > 0 || liveCustomerOrders.length > 0)) {
          setOrders((prev) => {
            const map = new Map<string, Order>();
            prev.forEach((o) => map.set(o.id, o));
            liveShopOrders.forEach((o) => map.set(o.id, o));
            liveCustomerOrders.forEach((o) => map.set(o.id, o));
            return Array.from(map.values());
          });
        }
      } catch (err) {
        console.warn('Notice loading live orders from Supabase:', err);
      }
    }

    loadLiveOrders();

    // 1. Subscribe to Realtime Shop Orders for Merchant
    const unsubscribeShop = currentMerchantShop?.id
      ? orderService.subscribeToShopOrders(currentMerchantShop.id, {
          onNewOrder: (newOrder) => {
            if (!isMounted) return;
            setOrders((prev) => {
              if (prev.some((o) => o.id === newOrder.id)) return prev;
              return [newOrder, ...prev];
            });
          },
          onOrderUpdated: (updatedOrder) => {
            if (!isMounted) return;
            setOrders((prev) =>
              prev.map((o) => (o.id === updatedOrder.id ? { ...o, ...updatedOrder } : o))
            );
          },
          onReconnect: () => {
            loadLiveOrders();
          }
        })
      : () => {};

    // 2. Setup Reconnection Handler (reconnects on network resumption or window focus)
    const cleanupReconnection = setupReconnectionHandler(() => {
      if (isMounted) {
        loadLiveOrders();
      }
    });

    return () => {
      isMounted = false;
      unsubscribeShop();
      cleanupReconnection();
    };
  }, [currentMerchantShop?.id, customerId]);

  // Synchronize live shops and inventory with Supabase
  useEffect(() => {
    let isMounted = true;
    async function loadLiveBackendData() {
      if (!isSupabaseConfigured()) return;
      try {
        const publicShops = await shopService.getPublicShops();
        if (publicShops && publicShops.length > 0 && isMounted) {
          const enrichedShops: Shop[] = await Promise.all(
            publicShops.map(async (dbShop) => {
              const liveProducts = await shopProductService.getShopProducts(dbShop.id);
              const matchingInitial = INITIAL_SHOPS.find(
                (s) => s.id === dbShop.id || s.name.toLowerCase() === dbShop.name.toLowerCase()
              );

              // Calculate real-time walking distance from customer coordinates
              const distKm =
                dbShop.latitude != null && dbShop.longitude != null
                  ? calculateHaversineKm(
                      DEFAULT_USER_LOCATION.latitude,
                      DEFAULT_USER_LOCATION.longitude,
                      dbShop.latitude,
                      dbShop.longitude
                    )
                  : null;
              const distanceFormatted =
                distKm != null
                  ? (distKm < 1 ? `${Math.round(distKm * 1000)}m` : `${distKm.toFixed(1)}km`)
                  : (matchingInitial?.distance || '300m');

              return {
                id: dbShop.id,
                ownerId: dbShop.owner_id,
                name: dbShop.name,
                category: (dbShop.category as any) || 'Kirana',
                address: dbShop.address,
                latitude: dbShop.latitude,
                longitude: dbShop.longitude,
                distance: distanceFormatted,
                distanceKm: distKm ?? undefined,
                rating: matchingInitial?.rating || 4.8,
                reviewCount: matchingInitial?.reviewCount || 120,
                isOpen: dbShop.is_open,
                openingHours: matchingInitial?.openingHours || '7:00 AM – 10:00 PM',
                phone: dbShop.phone || '+91 98290 12345',
                qrCodeUrl: `/qr/${dbShop.id}.svg`,
                imageEmoji: matchingInitial?.imageEmoji || '🏪',
                imageUrl: dbShop.cover_image_url || undefined,
                coverImageUrl: dbShop.cover_image_url || undefined,
                isAcceptingOrders: dbShop.is_accepting_orders,
                usualOrder: matchingInitial?.usualOrder,
                products: liveProducts.length > 0 ? liveProducts : (matchingInitial?.products || [])
              };
            })
          );
          if (isMounted && enrichedShops.length > 0) {
            setShops((prev) => {
              const dbIds = new Set(enrichedShops.map((s) => s.id));
              const dbNames = new Set(enrichedShops.map((s) => s.name.toLowerCase()));
              const preservedLocal = prev.filter(
                (s) => !dbIds.has(s.id) && !dbNames.has(s.name.toLowerCase())
              );
              return [...enrichedShops, ...preservedLocal];
            });
          }
        }
      } catch (err) {
        console.warn('Notice syncing with live Supabase:', err);
      }
    }
    loadLiveBackendData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Persistence
  useEffect(() => {
    try {
      localStorage.setItem('multistore_shops', JSON.stringify(shops));
    } catch {}
  }, [shops]);

  useEffect(() => {
    try {
      localStorage.setItem('multistore_saved_shop_ids', JSON.stringify(savedShopIds));
    } catch {}
  }, [savedShopIds]);

  useEffect(() => {
    try {
      localStorage.setItem('multistore_cart', JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('multistore_orders', JSON.stringify(orders));
    } catch {}
  }, [orders]);

  // Customer Actions
  const saveShop = (shopId: string) => {
    setSavedShopIds((prev) => {
      if (!prev.includes(shopId)) {
        return [...prev, shopId];
      }
      return prev;
    });

    if (customerId && isSupabaseConfigured()) {
      savedShopService.saveShop(customerId, shopId).catch((err) => {
        console.warn('Notice saving shop to Supabase:', err);
      });
    }
  };

  const unsaveShop = (shopId: string) => {
    setSavedShopIds((prev) => prev.filter((id) => id !== shopId));

    if (customerId && isSupabaseConfigured()) {
      savedShopService.unsaveShop(customerId, shopId).catch((err) => {
        console.warn('Notice unsaving shop from Supabase:', err);
      });
    }
  };

  const isShopSaved = (shopId: string) => savedShopIds.includes(shopId);

  const addToCart = (product: Product, quantity = 1) => {
    // Check if store is open and product is in stock
    const targetShop = shops.find((s) => s.id === product.shopId);
    if (targetShop && !targetShop.isOpen) return;
    if (!product.inStock) return;

    setCart((prev) => {
      // If adding from a different shop, replace cart with the new shop's item
      if (prev.shopId && prev.shopId !== product.shopId && prev.items.length > 0) {
        return {
          shopId: product.shopId,
          shopName: product.shopName,
          etaMinutes: prev.etaMinutes || 5,
          items: [
            {
              productId: product.id,
              shopId: product.shopId,
              shopName: product.shopName,
              name: product.name,
              price: product.price,
              unit: product.unit,
              quantity,
              imageEmoji: product.imageEmoji
            }
          ]
        };
      }

      const existingIndex = prev.items.findIndex((item) => item.productId === product.id);
      let updatedItems: CartItem[];

      if (existingIndex >= 0) {
        updatedItems = [...prev.items];
        updatedItems[existingIndex] = {
          ...updatedItems[existingIndex],
          quantity: updatedItems[existingIndex].quantity + quantity
        };
      } else {
        updatedItems = [
          ...prev.items,
          {
            productId: product.id,
            shopId: product.shopId,
            shopName: product.shopName,
            name: product.name,
            price: product.price,
            unit: product.unit,
            quantity,
            imageEmoji: product.imageEmoji
          }
        ];
      }

      return {
        shopId: product.shopId,
        shopName: product.shopName,
        etaMinutes: prev.etaMinutes || 5,
        items: updatedItems
      };
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => {
      const updated = prev.items.filter((item) => item.productId !== productId);
      return {
        ...prev,
        shopId: updated.length === 0 ? null : prev.shopId,
        shopName: updated.length === 0 ? null : prev.shopName,
        items: updated
      };
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      )
    }));
  };

  const setCartEta = (minutes: number) => {
    setCart((prev) => ({ ...prev, etaMinutes: minutes }));
  };

  const clearCart = () => {
    setCart({ shopId: null, shopName: null, items: [], etaMinutes: 5 });
  };

  const repeatUsualOrder = (shopId: string): Order | null => {
    const shop = shops.find((s) => s.id === shopId);
    if (!shop || !shop.usualOrder) return null;

    const matchingProducts = shop.products.filter((p) => p.inStock).slice(0, 3);
    const newItems: CartItem[] = matchingProducts.map((p) => ({
      productId: p.id,
      shopId: shop.id,
      shopName: shop.name,
      name: p.name,
      price: p.price,
      unit: p.unit,
      quantity: 1,
      imageEmoji: p.imageEmoji
    }));

    setCart({
      shopId: shop.id,
      shopName: shop.name,
      items: newItems,
      etaMinutes: 5
    });

    return null;
  };

  const placeOrder = async (
    customerName = 'Rahul Sharma',
    customerPhone = '+91 98290 12345',
    notes?: string
  ): Promise<Order | null> => {
    if (!cart.shopId || cart.items.length === 0) return null;

    // Check store open status
    const targetShop = shops.find((s) => s.id === cart.shopId);
    if (targetShop && !targetShop.isOpen) return null;

    try {
      const createdOrder = await orderService.createOrder({
        shopId: cart.shopId,
        customerId: customerId || null,
        customerName: profile?.full_name || customerName,
        customerPhone: profile?.phone || customerPhone,
        notes: notes || `Arriving in ${cart.etaMinutes || 5} minutes`,
        estimatedArrivalMinutes: cart.etaMinutes || 5,
        items: cart.items.map((i) => ({
          productId: i.productId,
          shopProductId: (i as any).shopProductId,
          catalogProductId: (i as any).catalogProductId,
          name: i.name,
          price: i.price,
          unit: i.unit,
          quantity: i.quantity,
          imageEmoji: i.imageEmoji
        }))
      });

      if (createdOrder) {
        if (!createdOrder.shopName && (targetShop?.name || cart.shopName)) {
          createdOrder.shopName = targetShop?.name || cart.shopName || 'Local Shop';
        }
        setOrders((prev) => [createdOrder, ...prev.filter((o) => o.id !== createdOrder.id)]);
        clearCart();
        return createdOrder;
      }
    } catch (err) {
      console.warn('Backend order creation failed, falling back locally:', err);
    }

    const tokenNum = Math.floor(1000 + Math.random() * 9000);
    const pickupCode = `MS-${tokenNum}`;
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Store exact snapshot of price at order creation time
    const subtotal = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: `MS-${tokenNum}`,
      token: pickupCode,
      customerId: customerId || null,
      shopId: cart.shopId,
      shopName: cart.shopName || targetShop?.name || 'Local Shop',
      customerName,
      customerPhone,
      items: cart.items.map((i) => ({
        productId: i.productId,
        productName: i.name,
        unit: i.unit,
        price: i.price, // Immutable price snapshot
        quantity: i.quantity,
        imageEmoji: i.imageEmoji,
        productNameSnapshot: i.name,
        priceSnapshot: i.price,
        subtotal: i.price * i.quantity
      })),
      subtotal,
      total: subtotal,
      status: 'PLACED',
      estimatedArrivalMinutes: cart.etaMinutes || 5,
      createdAt: timeStr,
      updatedAt: timeStr,
      pickupCode,
      notes: notes || `Arriving in ${cart.etaMinutes || 5} minutes`
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  // Merchant Actions & State Machine Guards
  const updateOrderStatus = async (orderId: string, newStatus: OrderStatus) => {
    const existing = orders.find((o) => o.id === orderId);
    if (existing && !orderService.validateStatusTransition(existing.status, newStatus)) {
      console.warn(`Blocked invalid status transition from ${existing.status} to ${newStatus}`);
      return;
    }

    try {
      await orderService.updateOrderStatus(orderId, newStatus);
    } catch (err) {
      console.warn('Could not update order status in backend:', err);
    }

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        return { ...o, status: newStatus, updatedAt: timeStr };
      })
    );
  };

  const updateProductStock = (shopId: string, productId: string, inStock: boolean) => {
    const now = new Date();
    const timeStr = `Today, ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;

    setShops((prev) =>
      prev.map((s) => {
        if (s.id !== shopId) return s;
        return {
          ...s,
          products: s.products.map((p) =>
            p.id === productId
              ? {
                  ...p,
                  inStock,
                  stockQuantity: inStock ? (p.stockQuantity && p.stockQuantity > 0 ? p.stockQuantity : 25) : 0,
                  updatedAt: timeStr
                }
              : p
          )
        };
      })
    );

    if (isSupabaseConfigured() && productId.includes('-') && productId.length > 15) {
      shopProductService.toggleAvailability(productId, inStock).catch((err) => {
        console.warn('Error syncing stock update to Supabase:', err);
      });
    }
  };

  const toggleProductStock = (shopId: string, productId: string) => {
    const now = new Date();
    const timeStr = `Today, ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    let targetInStock = false;

    setShops((prev) =>
      prev.map((s) => {
        if (s.id !== shopId) return s;
        return {
          ...s,
          products: s.products.map((p) => {
            if (p.id === productId) {
              targetInStock = !p.inStock;
              return {
                ...p,
                inStock: targetInStock,
                stockQuantity: targetInStock ? (p.stockQuantity && p.stockQuantity > 0 ? p.stockQuantity : 25) : 0,
                updatedAt: timeStr
              };
            }
            return p;
          })
        };
      })
    );

    if (isSupabaseConfigured() && productId.includes('-') && productId.length > 15) {
      shopProductService.toggleAvailability(productId, targetInStock).catch((err) => {
        console.warn('Error syncing toggle stock to Supabase:', err);
      });
    }
  };

  const updateProductPrice = (shopId: string, productId: string, newPrice: number) => {
    const now = new Date();
    const timeStr = `Today, ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;

    setShops((prev) =>
      prev.map((s) => {
        if (s.id !== shopId && !s.name.toLowerCase().includes(shopId.toLowerCase())) return s;
        return {
          ...s,
          products: s.products.map((p) =>
            p.id === productId ? { ...p, price: newPrice, updatedAt: timeStr } : p
          )
        };
      })
    );

    if (isSupabaseConfigured() && productId.includes('-') && productId.length > 15) {
      shopProductService.updatePrice(productId, newPrice).catch((err) => {
        console.warn('Error syncing price update to Supabase:', err);
      });
    }
  };

  const updateProduct = (shopId: string, productId: string, updates: Partial<Product>) => {
    const now = new Date();
    const timeStr = `Today, ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;

    // CRITICAL: When stock becomes 0, automatically mark unavailable
    const adjustedUpdates = { ...updates };
    if (adjustedUpdates.stockQuantity !== undefined && adjustedUpdates.stockQuantity <= 0) {
      adjustedUpdates.inStock = false;
      adjustedUpdates.stockQuantity = 0;
    } else if (
      adjustedUpdates.stockQuantity !== undefined &&
      adjustedUpdates.stockQuantity > 0 &&
      adjustedUpdates.inStock === undefined
    ) {
      adjustedUpdates.inStock = true;
    }

    setShops((prev) =>
      prev.map((s) => {
        if (s.id !== shopId && !s.name.toLowerCase().includes(shopId.toLowerCase())) return s;
        return {
          ...s,
          products: s.products.map((p) =>
            p.id === productId ? { ...p, ...adjustedUpdates, updatedAt: timeStr } : p
          )
        };
      })
    );

    if (isSupabaseConfigured() && productId.includes('-') && productId.length > 15) {
      shopProductService
        .updateShopProduct(productId, {
          price: adjustedUpdates.price,
          stock_quantity: adjustedUpdates.stockQuantity,
          is_available: adjustedUpdates.inStock,
          custom_name: adjustedUpdates.name
        })
        .catch((err) => {
          console.warn('Error syncing product update to Supabase:', err);
        });
    }
  };

  const addProduct = (shopId: string, productData: Partial<Product>) => {
    const targetShop = shops.find((s) => s.id === shopId || s.name.toLowerCase().includes(shopId.toLowerCase()));
    const newId = `p-${Date.now()}`;
    const newProd: Product = {
      id: newId,
      shopId: targetShop?.id || shopId,
      shopName: targetShop?.name || 'Local Shop',
      name: productData.name || 'Fresh Item',
      price: productData.price || 50,
      unit: productData.unit || '1 pc',
      category: productData.category || 'General',
      imageEmoji: productData.imageEmoji || '📦',
      imageUrl: productData.imageUrl,
      inStock: productData.inStock !== false,
      stockQuantity: productData.stockQuantity || 50,
      catalogProductId: productData.catalogProductId,
      updatedAt: 'Just now'
    };

    setShops((prev) =>
      prev.map((s) => {
        if (s.id !== shopId && s.id !== targetShop?.id) return s;
        return {
          ...s,
          products: [newProd, ...s.products]
        };
      })
    );

    if (isSupabaseConfigured() && targetShop && targetShop.id.includes('-') && targetShop.id.length > 15) {
      if (productData.catalogProductId) {
        shopProductService.addCatalogProductToShop({
          shopId: targetShop.id,
          catalogProductId: productData.catalogProductId,
          customName: productData.name,
          price: productData.price || 50,
          stockQuantity: productData.stockQuantity || 50,
          isAvailable: productData.inStock !== false
        }).catch((err) => {
          console.warn('Error syncing new catalog product to Supabase:', err);
        });
      } else {
        shopProductService.addCustomProductToShop({
          shopId: targetShop.id,
          customName: productData.name || 'Custom Product',
          price: productData.price || 50,
          stockQuantity: productData.stockQuantity || 50,
          isAvailable: productData.inStock !== false
        }).catch((err) => {
          console.warn('Error syncing new custom product to Supabase:', err);
        });
      }
    }
  };

  const deleteProduct = (shopId: string, productId: string) => {
    setShops((prev) =>
      prev.map((s) => {
        if (s.id !== shopId && !s.name.toLowerCase().includes(shopId.toLowerCase())) return s;
        return {
          ...s,
          products: s.products.filter((p) => p.id !== productId)
        };
      })
    );

    if (isSupabaseConfigured() && productId.includes('-') && productId.length > 15) {
      shopProductService.deleteShopProduct(productId).catch((err) => {
        console.warn('Error syncing product deletion to Supabase:', err);
      });
    }
  };

  const toggleStoreOpen = (shopId: string) => {
    let targetNewOpen = true;
    setShops((prev) =>
      prev.map((s) => {
        if (s.id === shopId || s.name.toLowerCase().includes(shopId.toLowerCase())) {
          targetNewOpen = !s.isOpen;
          return { ...s, isOpen: targetNewOpen };
        }
        return s;
      })
    );

    if (isSupabaseConfigured()) {
      const targetShop = shops.find((s) => s.id === shopId || s.name.toLowerCase().includes(shopId.toLowerCase()));
      if (targetShop && targetShop.id.includes('-') && targetShop.id.length > 15) {
        shopService.toggleShopStatus(targetShop.id, targetNewOpen).catch((err) => {
          console.warn('Error syncing store open status to Supabase:', err);
        });
      }
    }
  };

  const updateShopStatus = (shopId: string, isOpen: boolean) => {
    setShops((prev) =>
      prev.map((s) => (s.id === shopId || s.name.toLowerCase().includes(shopId.toLowerCase()) ? { ...s, isOpen } : s))
    );

    if (isSupabaseConfigured()) {
      const targetShop = shops.find((s) => s.id === shopId || s.name.toLowerCase().includes(shopId.toLowerCase()));
      if (targetShop && targetShop.id.includes('-') && targetShop.id.length > 15) {
        shopService.toggleShopStatus(targetShop.id, isOpen).catch((err) => {
          console.warn('Error syncing shop status to Supabase:', err);
        });
      }
    }
  };

  const updateShopDetails = (shopId: string, updates: Partial<Shop>) => {
    setShops((prev) =>
      prev.map((s) => (s.id === shopId || s.name.toLowerCase().includes(shopId.toLowerCase()) ? { ...s, ...updates } : s))
    );

    if (isSupabaseConfigured()) {
      const targetShop = shops.find((s) => s.id === shopId || s.name.toLowerCase().includes(shopId.toLowerCase()));
      if (targetShop && targetShop.id.includes('-') && targetShop.id.length > 15) {
        shopService.updateShop(targetShop.id, {
          name: updates.name,
          address: updates.address,
          phone: updates.phone,
          is_open: updates.isOpen,
          is_accepting_orders: updates.isAcceptingOrders,
          cover_image_url: updates.coverImageUrl
        }).catch((err) => {
          console.warn('Error syncing shop details to Supabase:', err);
        });
      }
    }
  };

  const togglePauseOrders = (shopId: string) => {
    let targetNewPause = false;
    setShops((prev) =>
      prev.map((s) => {
        if (s.id === shopId || s.name.toLowerCase().includes(shopId.toLowerCase())) {
          targetNewPause = !s.pauseOrders;
          return { ...s, pauseOrders: targetNewPause };
        }
        return s;
      })
    );

    if (isSupabaseConfigured()) {
      const targetShop = shops.find((s) => s.id === shopId || s.name.toLowerCase().includes(shopId.toLowerCase()));
      if (targetShop && targetShop.id.includes('-') && targetShop.id.length > 15) {
        shopService.toggleAcceptingOrders(targetShop.id, !targetNewPause).catch((err) => {
          console.warn('Error syncing accepting orders to Supabase:', err);
        });
      }
    }
  };

  const addShop = (newShop: Shop) => {
    setShops((prev) => [newShop, ...prev]);
    setCurrentMerchantShopId(newShop.id);
  };

  const onboardNewShop = (shopData: Partial<Shop>): Shop => {
    const shopId = `shop-${Date.now()}`;
    const newShop: Shop = {
      id: shopId,
      name: shopData.name || 'New Local Shop',
      category: (shopData.category as any) || 'Kirana',
      address: shopData.address || 'Sector 7, Jodhpur',
      distance: '300m',
      rating: 5.0,
      reviewCount: 1,
      isOpen: true,
      openingHours: shopData.openingHours || '7:00 AM – 10:00 PM',
      phone: shopData.phone || '+91 98290 00000',
      qrCodeUrl: `/qr/${shopId}.svg`,
      imageEmoji: shopData.imageEmoji || '🏪',
      products: shopData.products || []
    };

    setShops((prev) => [newShop, ...prev]);
    setCurrentMerchantShopId(newShop.id);
    return newShop;
  };

  const getMerchantMetrics = (shopId: string): MerchantMetrics => {
    const shopOrders = orders.filter((o) => o.shopId === shopId);
    const todayOrders = shopOrders.length;
    const todayRevenue = shopOrders
      .filter((o) => o.status === 'READY' || o.status === 'PICKED_UP')
      .reduce((sum, o) => sum + o.subtotal, 0);

    return {
      todayOrders,
      todayRevenue,
      repeatCustomerRate: 74,
      avgPackingTimeMinutes: 2.4,
      activeCustomersCount: 48
    };
  };

  const getMerchantCustomers = (_shopId: string): CustomerInsight[] => {
    return [
      {
        id: 'c-1',
        name: 'Rahul Sharma',
        phone: '+91 98290 12345',
        totalOrders: 18,
        lastOrderDate: 'Today, 8:40 AM',
        favoriteBasketSummary: '1× Full Cream Milk (1L) + 1× Set Dahi (500g)',
        isRepeat: true
      },
      {
        id: 'c-2',
        name: 'Priya Joshi',
        phone: '+91 98290 54321',
        totalOrders: 12,
        lastOrderDate: 'Yesterday, 7:15 PM',
        favoriteBasketSummary: '2× Cow Milk (1L) + 1× Malai Paneer (250g)',
        isRepeat: true
      }
    ];
  };

  return (
    <AppContext.Provider
      value={{
        shops,
        savedShopIds,
        cart,
        orders,
        currentMerchantShopId,
        currentMerchantShop,
        setCurrentMerchantShopId,
        saveShop,
        unsaveShop,
        isShopSaved,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        setCartEta,
        clearCart,
        repeatUsualOrder,
        placeOrder,
        updateOrderStatus,
        updateProductStock,
        toggleProductStock,
        updateProductPrice,
        updateProduct,
        addProduct,
        deleteProduct,
        toggleStoreOpen,
        updateShopStatus,
        updateShopDetails,
        togglePauseOrders,
        addShop,
        onboardNewShop,
        getMerchantMetrics,
        getMerchantCustomers
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
