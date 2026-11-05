export interface OrderItem {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEta: string;
  shopName: string;
  items: { name: string; quantity: number; price: number }[];
  totalAmount: number;
  status: 'received' | 'packing' | 'ready' | 'collected';
  timestamp: string;
  pickupCode: string;
  isUrgent?: boolean;
}

export const SAMPLE_MERCHANT_ORDERS: OrderItem[] = [
  {
    id: 'ord-1048',
    orderNumber: '#1048',
    customerName: 'Agastya Sharma',
    customerEta: 'Arriving in ~5 min',
    shopName: 'Shree Dairy',
    items: [
      { name: 'Full Cream Milk 1L', quantity: 2, price: 56 },
      { name: 'Thick Dahi 500g', quantity: 1, price: 40 },
      { name: 'Multigrain Bread', quantity: 1, price: 45 },
      { name: 'Fresh Paneer 200g', quantity: 1, price: 76 }
    ],
    totalAmount: 273,
    status: 'received',
    timestamp: 'Just now',
    pickupCode: 'LC-2048',
    isUrgent: true
  },
  {
    id: 'ord-1047',
    orderNumber: '#1047',
    customerName: 'Priya Mehta',
    customerEta: 'Arriving in 12 min',
    shopName: 'Shree Dairy',
    items: [
      { name: 'Fresh Cow Milk 1L', quantity: 1, price: 58 },
      { name: 'Cow Desi Ghee 500ml', quantity: 1, price: 380 }
    ],
    totalAmount: 438,
    status: 'packing',
    timestamp: '4 min ago',
    pickupCode: 'LC-1822'
  },
  {
    id: 'ord-1046',
    orderNumber: '#1046',
    customerName: 'Rohan Verma',
    customerEta: 'At store counter',
    shopName: 'Shree Dairy',
    items: [
      { name: 'Sweet Lassi 250ml', quantity: 2, price: 35 },
      { name: 'Malai Paneer 500g', quantity: 1, price: 180 }
    ],
    totalAmount: 250,
    status: 'ready',
    timestamp: '9 min ago',
    pickupCode: 'LC-9031'
  }
];

export const MERCHANT_STORE_METRICS = {
  storeName: 'Shree Dairy',
  merchantName: 'Ramesh Patel',
  location: 'Sector 7 Market, Shop #4',
  todayOrders: 17,
  todayCustomers: 13,
  repeatCustomersRate: '68%',
  todaySales: 4380,
  avgPackingTime: '2.4 min',
  activeCatalogCount: 38
};
