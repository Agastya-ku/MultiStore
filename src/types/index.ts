export type OrderStatus =
  | 'PLACED'
  | 'ACCEPTED'
  | 'PACKING'
  | 'READY'
  | 'PICKED_UP'
  | 'CANCELLED';

export interface Product {
  id: string;
  shopId: string;
  shopName: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  imageEmoji: string;
  imageUrl?: string;
  inStock: boolean;
  stockQuantity?: number;
  catalogProductId?: string | null;
  shopProductId?: string;
  barcode?: string;
  brand?: string;
  popularityTag?: string;
  updatedAt: string;
}

export interface UsualOrder {
  items: string[];
  itemCount: number;
  total: number;
  lastOrderedDate: string;
}

export interface Shop {
  id: string;
  ownerId?: string;
  name: string;
  category: 'Dairy' | 'Kirana' | 'Produce' | 'Bakery' | 'Sweets' | 'Pharmacy' | string;
  address: string;
  distance: string;
  rating: number;
  reviewCount: number;
  isOpen: boolean;
  openingHours: string;
  phone: string;
  qrCodeUrl: string;
  imageEmoji: string;
  imageUrl?: string;
  coverImageUrl?: string;
  latitude?: number | null;
  longitude?: number | null;
  distanceKm?: number;
  isAcceptingOrders?: boolean;
  usualOrder?: UsualOrder;
  products: Product[];
  pauseOrders?: boolean;
  isDemo?: boolean;
}

export interface OrderItem {
  id?: string;
  orderId?: string;
  shopProductId?: string;
  productNameSnapshot?: string;
  priceSnapshot?: number;
  subtotal?: number;
  productId: string;
  productName: string;
  unit: string;
  price: number;
  quantity: number;
  imageEmoji: string;
}

export interface Order {
  id: string;
  orderNumber?: string; // MS-1001, MS-1002, etc.
  token: string; // e.g. MS-1001 or LC-2048
  customerId?: string | null;
  shopId: string;
  shopName: string;
  customerName: string;
  customerPhone: string;
  items: OrderItem[];
  subtotal: number;
  total?: number;
  status: OrderStatus;
  estimatedArrivalMinutes: number;
  pickupCode: string; // MS-4821
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
  acceptedAt?: string | null;
  packingAt?: string | null;
  readyAt?: string | null;
  pickedUpAt?: string | null;
  cancelledAt?: string | null;
}

export interface CartItem {
  productId: string;
  shopId: string;
  shopName: string;
  name: string;
  price: number;
  unit: string;
  quantity: number;
  imageEmoji: string;
}

export interface Cart {
  shopId: string | null;
  shopName: string | null;
  items: CartItem[];
  etaMinutes: number; // 5, 10, 15
}

export interface CustomerInsight {
  id: string;
  name: string;
  phone: string;
  totalOrders: number;
  lastOrderDate: string;
  favoriteBasketSummary: string;
  isRepeat: boolean;
}

export interface MerchantMetrics {
  todayOrders: number;
  todayRevenue: number;
  repeatCustomerRate: number;
  avgPackingTimeMinutes: number;
  activeCustomersCount: number;
}

export interface MerchantAnalytics {
  todayOrdersCount: number;
  todaySalesTotal: number;
  averageOrderValue: number;
  repeatCustomersCount: number;
  repeatCustomersRate: number;
  averagePreparationTimeMinutes: number;
  hourlyDistribution: {
    hour: string;
    orders: number;
    height: string;
    isPeak: boolean;
  }[];
}

export interface InvestorMetrics {
  totalShops: number;
  activeShops: number;
  totalCustomers: number;
  ordersToday: number;
  ordersThisWeek: number;
  gmv: number;
  averageOrderValue: number;
  completedOrders: number;
  repeatOrderRate: number;
  averagePreparationTimeMinutes: number;
}
