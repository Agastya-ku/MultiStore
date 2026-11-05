export interface ProductItem {
  id: string;
  name: string;
  category: 'Dairy' | 'Kirana' | 'Produce' | 'Bakery' | 'Beverages';
  unit: string;
  shopName: string;
  shopId: string;
  shopDistance: string;
  price: number;
  inStock: boolean;
  lastUpdated: string;
  popularityTag?: string;
  imageEmoji: string;
}

export const PRODUCTS_CATALOG: ProductItem[] = [
  // Milk 1L comparison items
  {
    id: 'prod-milk-shree',
    name: 'Full Cream Milk (1 Litre)',
    category: 'Dairy',
    unit: '1L Pouch',
    shopName: 'Shree Dairy',
    shopId: 'shree-dairy',
    shopDistance: '250m',
    price: 58,
    inStock: true,
    lastUpdated: 'Updated today',
    popularityTag: 'Most Ordered',
    imageEmoji: '🥛'
  },
  {
    id: 'prod-milk-mahesh',
    name: 'Full Cream Milk (1 Litre)',
    category: 'Dairy',
    unit: '1L Pouch',
    shopName: 'Mahesh Kirana',
    shopId: 'mahesh-kirana',
    shopDistance: '500m',
    price: 62,
    inStock: false,
    lastUpdated: 'Updated 1h ago',
    popularityTag: 'Out of Stock',
    imageEmoji: '🥛'
  },
  {
    id: 'prod-milk-gupta',
    name: 'Standard Toned Milk (1 Litre)',
    category: 'Dairy',
    unit: '1L Pouch',
    shopName: 'Gupta Dairy & Kirana',
    shopId: 'gupta-grocers',
    shopDistance: '600m',
    price: 54,
    inStock: true,
    lastUpdated: 'Updated 2h ago',
    imageEmoji: '🥛'
  },
  {
    id: 'prod-milk-sharma',
    name: 'Cow Fresh Milk (1 Litre)',
    category: 'Dairy',
    unit: '1L Bottle',
    shopName: 'Sharma Dairy',
    shopId: 'sharma-dairy',
    shopDistance: '150m',
    price: 58,
    inStock: true,
    lastUpdated: 'Updated today',
    imageEmoji: '🥛'
  },
  // Paneer comparison
  {
    id: 'prod-paneer-shree',
    name: 'Fresh Malai Paneer (200g)',
    category: 'Dairy',
    unit: '200g block',
    shopName: 'Shree Dairy',
    shopId: 'shree-dairy',
    shopDistance: '250m',
    price: 90,
    inStock: true,
    lastUpdated: 'Updated 3h ago',
    popularityTag: 'Fresh Batch',
    imageEmoji: '🧀'
  },
  {
    id: 'prod-paneer-sharma',
    name: 'Handcrafted Paneer (200g)',
    category: 'Dairy',
    unit: '200g block',
    shopName: 'Sharma Dairy',
    shopId: 'sharma-dairy',
    shopDistance: '150m',
    price: 95,
    inStock: true,
    lastUpdated: 'Updated today',
    imageEmoji: '🧀'
  },
  // Atta / Flour comparison
  {
    id: 'prod-atta-gupta',
    name: 'Aashirvaad Sharbati Atta 5kg',
    category: 'Kirana',
    unit: '5kg Bag',
    shopName: 'Gupta Grocers',
    shopId: 'gupta-grocers',
    shopDistance: '800m',
    price: 245,
    inStock: true,
    lastUpdated: 'Updated today',
    imageEmoji: '🌾'
  },
  {
    id: 'prod-atta-mahesh',
    name: 'Freshly Ground Wheat Atta 5kg',
    category: 'Kirana',
    unit: '5kg Pack',
    shopName: 'Mahesh Kirana',
    shopId: 'mahesh-kirana',
    shopDistance: '600m',
    price: 235,
    inStock: true,
    lastUpdated: 'Updated 4h ago',
    imageEmoji: '🌾'
  },
  // Eggs 6-pack comparison
  {
    id: 'prod-eggs-mahesh',
    name: 'Farm Fresh Brown Eggs (6 pcs)',
    category: 'Produce',
    unit: '6 pcs Tray',
    shopName: 'Mahesh Kirana',
    shopId: 'mahesh-kirana',
    shopDistance: '600m',
    price: 48,
    inStock: true,
    lastUpdated: 'Updated 1h ago',
    imageEmoji: '🥚'
  },
  {
    id: 'prod-eggs-fresh',
    name: 'Organic Table Eggs (6 pcs)',
    category: 'Produce',
    unit: '6 pcs Tray',
    shopName: 'Fresh Basket',
    shopId: 'fresh-basket',
    shopDistance: '500m',
    price: 52,
    inStock: true,
    lastUpdated: 'Updated today',
    imageEmoji: '🥚'
  },
  // Curd & Butter
  {
    id: 'prod-curd-shree',
    name: 'Thick Set Curd / Dahi (500g)',
    category: 'Dairy',
    unit: '500g Tub',
    shopName: 'Shree Dairy',
    shopId: 'shree-dairy',
    shopDistance: '250m',
    price: 40,
    inStock: true,
    lastUpdated: 'Updated today',
    imageEmoji: '🥣'
  },
  {
    id: 'prod-butter-shree',
    name: 'Desi White Makkhan / Butter (250g)',
    category: 'Dairy',
    unit: '250g Block',
    shopName: 'Shree Dairy',
    shopId: 'shree-dairy',
    shopDistance: '250m',
    price: 130,
    inStock: false,
    lastUpdated: 'Updated today',
    imageEmoji: '🧈'
  }
];

export const SEARCH_SAMPLE_QUERIES = [
  'Milk 1L',
  'Fresh Paneer',
  'Sharbati Atta 5kg',
  'Farm Eggs (6 pcs)',
  'Thick Dahi'
];
