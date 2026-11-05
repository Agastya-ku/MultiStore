export interface ShopItem {
  id: string;
  name: string;
  category: 'Dairy' | 'Kirana' | 'Bakery' | 'Vegetables' | 'Sweets';
  distance: string;
  walkTime: string;
  status: 'Open' | 'Closed';
  rating: number;
  reviewsCount: number;
  address: string;
  landmark: string;
  qrCode: string;
  isSaved?: boolean;
  featuredProduct?: {
    name: string;
    price: number;
    unit: string;
    lastUpdated: string;
  };
  usualOrder?: {
    items: string[];
    total: number;
    itemCount: number;
  };
  tags: string[];
  bannerGradient: string;
}

export const SHOPS_DATA: ShopItem[] = [
  {
    id: 'shree-dairy',
    name: 'Shree Dairy',
    category: 'Dairy',
    distance: '250m',
    walkTime: '3 min',
    status: 'Open',
    rating: 4.8,
    reviewsCount: 342,
    address: 'Shop 4, Market Complex, Sector 7',
    landmark: 'Opposite Central Park Gate 2',
    qrCode: 'MULTISTORE-SHREE-01',
    isSaved: true,
    featuredProduct: {
      name: 'Pasteurized Full Cream Milk',
      price: 56,
      unit: '1 Litre',
      lastUpdated: 'Updated today'
    },
    usualOrder: {
      items: ['Full Cream Milk 1L ×1', 'Set Dahi / Curd 500g ×1', 'Multigrain Bread ×1'],
      total: 138,
      itemCount: 3
    },
    tags: ['Fresh Milk', 'Daily Dahi', 'Paneer', 'Organic Eggs'],
    bannerGradient: 'from-emerald-600 to-teal-800'
  },
  {
    id: 'mahesh-kirana',
    name: 'Mahesh Kirana & General Store',
    category: 'Kirana',
    distance: '600m',
    walkTime: '7 min',
    status: 'Open',
    rating: 4.7,
    reviewsCount: 512,
    address: 'Corner Plot 12, Main Bazaar Road',
    landmark: 'Near SBI Bank Branch',
    qrCode: 'MULTISTORE-MAHESH-02',
    isSaved: true,
    featuredProduct: {
      name: 'Premium Basmati Rice',
      price: 110,
      unit: '1 kg',
      lastUpdated: 'Updated 2h ago'
    },
    usualOrder: {
      items: ['Basmati Rice 1kg ×1', 'Toor Dal 500g ×1', 'Sunflower Oil 1L ×1', 'Chai Masala ×1'],
      total: 438,
      itemCount: 4
    },
    tags: ['Spices & Pulses', 'Oils & Ghee', 'Snacks', 'Pooja Needs'],
    bannerGradient: 'from-amber-600 to-orange-800'
  },
  {
    id: 'sharma-dairy',
    name: 'Sharma Dairy & Paneer Bhandar',
    category: 'Dairy',
    distance: '150m',
    walkTime: '2 min',
    status: 'Open',
    rating: 4.7,
    reviewsCount: 189,
    address: 'Shop 8, Shiv Mandir Galli',
    landmark: 'Near Community Center',
    qrCode: 'MULTISTORE-SHARMA-03',
    isSaved: false,
    featuredProduct: {
      name: 'Fresh Cow Milk',
      price: 58,
      unit: '1 Litre',
      lastUpdated: 'Updated today'
    },
    usualOrder: {
      items: ['Fresh Cow Milk 1L ×2', 'Malai Paneer 250g ×1'],
      total: 216,
      itemCount: 2
    },
    tags: ['Cow Milk', 'Fresh Malai Paneer', 'Desi Ghee'],
    bannerGradient: 'from-cyan-600 to-blue-800'
  },
  {
    id: 'fresh-basket',
    name: 'Fresh Basket Daily Greens',
    category: 'Vegetables',
    distance: '500m',
    walkTime: '6 min',
    status: 'Open',
    rating: 4.6,
    reviewsCount: 278,
    address: 'Kiosk 3, Green Avenue Road',
    landmark: 'Near Metro Pillar 42',
    qrCode: 'MULTISTORE-FRESHBASKET-04',
    isSaved: false,
    featuredProduct: {
      name: 'Farm Fresh Tomatoes & Coriander',
      price: 40,
      unit: '1 kg combo',
      lastUpdated: 'Updated 1h ago'
    },
    usualOrder: {
      items: ['Hydroponic Spinach ×1', 'Red Tomatoes 1kg ×1', 'Green Chillies 100g ×1'],
      total: 95,
      itemCount: 3
    },
    tags: ['Organic Greens', 'Fresh Fruits', 'Seasonal Herbs'],
    bannerGradient: 'from-green-600 to-emerald-800'
  },
  {
    id: 'gupta-grocers',
    name: 'Gupta Provisions & Super Store',
    category: 'Kirana',
    distance: '800m',
    walkTime: '9 min',
    status: 'Open',
    rating: 4.5,
    reviewsCount: 420,
    address: 'Plot 88, New Housing Colony',
    landmark: 'Beside Post Office',
    qrCode: 'MULTISTORE-GUPTA-05',
    isSaved: false,
    featuredProduct: {
      name: 'Chakki Fresh Sharbati Atta',
      price: 215,
      unit: '5 kg',
      lastUpdated: 'Updated 3h ago'
    },
    usualOrder: {
      items: ['Sharbati Atta 5kg ×1', 'Tata Salt 1kg ×1'],
      total: 243,
      itemCount: 2
    },
    tags: ['Atta & Flour', 'Dry Fruits', 'Beverages'],
    bannerGradient: 'from-yellow-600 to-amber-800'
  },
  {
    id: 'verma-sweets',
    name: 'Verma Sweets & Namkeen',
    category: 'Sweets',
    distance: '400m',
    walkTime: '5 min',
    status: 'Open',
    rating: 4.9,
    reviewsCount: 680,
    address: '14, Clock Tower Chowk',
    landmark: 'Opposite Heritage Gate',
    qrCode: 'MULTISTORE-VERMA-06',
    isSaved: false,
    featuredProduct: {
      name: 'Hot Samosa & Jalebi Plate',
      price: 50,
      unit: '2 pcs combo',
      lastUpdated: 'Updated 20m ago'
    },
    usualOrder: {
      items: ['Fresh Dhokla 250g ×1', 'Kaju Katli 250g ×1'],
      total: 340,
      itemCount: 2
    },
    tags: ['Hot Farsan', 'Bengali Sweets', 'Evening Snacks'],
    bannerGradient: 'from-rose-600 to-red-800'
  }
];
