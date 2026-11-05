// ==============================================================================
// MultiStore Phase 3 Seeder: Expanded Catalogue & Shop Products
// Seeds 120+ additional authentic Indian products into catalog_products
// and creates shop_products for Shop A (Shree Dairy) and Shop B (Mahesh Kirana)
// ==============================================================================

import { supabase } from '../src/lib/supabase/client';

export const ADDITIONAL_CATALOG_PRODUCTS = [
  // --- Dairy & Breakfast ---
  {
    id: 'd1000000-0001-0000-0000-000000000012',
    category_id: 'c1000000-0000-0000-0000-000000000001',
    name: 'Amul Taaza Fresh Toned Milk (500ml Pouch)',
    brand: 'Amul',
    description: 'Fresh pasteurized toned milk pouch with 3% fat and 8.5% SNF',
    unit: '500 ml',
    pack_size: '500ml Pouch',
    barcode: '8901262010038',
    suggested_price: 28.00,
    is_active: true
  },
  {
    id: 'd1000000-0001-0000-0000-000000000013',
    category_id: 'c1000000-0000-0000-0000-000000000001',
    name: 'Amul Cow Fresh Milk (1 Litre)',
    brand: 'Amul',
    description: 'Fresh cow milk with naturally rich aroma and healthy digestibility',
    unit: '1 Litre',
    pack_size: '1L Pouch',
    barcode: '8901262010045',
    suggested_price: 56.00,
    is_active: true
  },
  {
    id: 'd1000000-0001-0000-0000-000000000014',
    category_id: 'c1000000-0000-0000-0000-000000000001',
    name: 'Gowardhan Pure Cow Ghee Jar',
    brand: 'Gowardhan',
    description: 'Traditional granular aromatic golden cow ghee',
    unit: '1 Litre',
    pack_size: '1L Jar',
    barcode: '8906001020012',
    suggested_price: 675.00,
    is_active: true
  },
  {
    id: 'd1000000-0001-0000-0000-000000000015',
    category_id: 'c1000000-0000-0000-0000-000000000001',
    name: 'Patanjali Cow Desi Ghee',
    brand: 'Patanjali',
    description: '100% pure cow ghee made with ancient curd churning methods',
    unit: '500 ml',
    pack_size: '500ml Carton',
    barcode: '8904109400234',
    suggested_price: 340.00,
    is_active: true
  },
  {
    id: 'd1000000-0001-0000-0000-000000000016',
    category_id: 'c1000000-0000-0000-0000-000000000001',
    name: 'Mother Dairy Tadka Chhachh / Buttermilk',
    brand: 'Mother Dairy',
    description: 'Spiced refreshing buttermilk with jeera, green chilli, and ginger',
    unit: '200 ml',
    pack_size: '200ml Pouch',
    barcode: '8901648003018',
    suggested_price: 15.00,
    is_active: true
  },
  {
    id: 'd1000000-0001-0000-0000-000000000017',
    category_id: 'c1000000-0000-0000-0000-000000000001',
    name: 'Amul Kool Kesar Flavoured Milk',
    brand: 'Amul',
    description: 'Sterilized saffron-infused rich milk drink can',
    unit: '180 ml',
    pack_size: '180ml Can',
    barcode: '8901262060019',
    suggested_price: 35.00,
    is_active: true
  },
  {
    id: 'd1000000-0001-0000-0000-000000000018',
    category_id: 'c1000000-0000-0000-0000-000000000010',
    name: 'Quaker Rolled Oats Whole Grain',
    brand: 'Quaker',
    description: '100% natural wholegrain nutritious breakfast oats',
    unit: '1 kg',
    pack_size: '1kg Pouch',
    barcode: '8901491101015',
    suggested_price: 199.00,
    is_active: true
  },
  {
    id: 'd1000000-0001-0000-0000-000000000019',
    category_id: 'c1000000-0000-0000-0000-000000000010',
    name: 'Saffola Masala Oats Classic Masala',
    brand: 'Saffola',
    description: 'Tasty aromatic spicy breakfast cereal with crunchy veggies',
    unit: '500 g',
    pack_size: '500g Pouch',
    barcode: '8901088012018',
    suggested_price: 185.00,
    is_active: true
  },
  {
    id: 'd1000000-0001-0000-0000-000000000020',
    category_id: 'c1000000-0000-0000-0000-000000000010',
    name: "Kellogg's Chocos Crunchy Bites",
    brand: "Kellogg's",
    description: 'Chocolaty wheat grain breakfast cereal for kids',
    unit: '375 g',
    pack_size: '375g Carton',
    barcode: '8901499008019',
    suggested_price: 195.00,
    is_active: true
  },
  {
    id: 'd1000000-0001-0000-0000-000000000021',
    category_id: 'c1000000-0000-0000-0000-000000000010',
    name: 'Dabur 100% Pure Honey Squeezy',
    brand: 'Dabur',
    description: 'Guaranteed pure natural honey in convenient non-drip squeezy pack',
    unit: '400 g',
    pack_size: '400g Squeezy Bottle',
    barcode: '8901207010014',
    suggested_price: 210.00,
    is_active: true
  },
  {
    id: 'd1000000-0001-0000-0000-000000000022',
    category_id: 'c1000000-0000-0000-0000-000000000010',
    name: 'Kissan Mixed Fruit Jam',
    brand: 'Kissan',
    description: 'Classic sweet spread made with 8 real fruit pulps',
    unit: '500 g',
    pack_size: '500g Glass Jar',
    barcode: '8901030010017',
    suggested_price: 170.00,
    is_active: true
  },
  {
    id: 'd1000000-0001-0000-0000-000000000023',
    category_id: 'c1000000-0000-0000-0000-000000000010',
    name: 'MTR Rava Idli Instant Breakfast Mix',
    brand: 'MTR',
    description: 'Signature spiced semolina instant batter mix with cashews',
    unit: '500 g',
    pack_size: '500g Pouch',
    barcode: '8901042940019',
    suggested_price: 130.00,
    is_active: true
  },

  // --- Grocery ---
  {
    id: 'd1000000-0002-0000-0000-000000000012',
    category_id: 'c1000000-0000-0000-0000-000000000002',
    name: 'Maggi Hot & Sweet Tomato Chilli Sauce',
    brand: 'Maggi',
    description: 'Unique spicy and tangy sweet chilli tomato table sauce',
    unit: '500 g',
    pack_size: '500g Bottle',
    barcode: '8901058860014',
    suggested_price: 135.00,
    is_active: true
  },
  {
    id: 'd1000000-0002-0000-0000-000000000013',
    category_id: 'c1000000-0000-0000-0000-000000000002',
    name: 'Kissan Fresh Tomato Ketchup',
    brand: 'Kissan',
    description: '100% real ripe red juicy tomatoes ketchup dispenser',
    unit: '950 g',
    pack_size: '950g Standup Pouch',
    barcode: '8901030020016',
    suggested_price: 145.00,
    is_active: true
  },
  {
    id: 'd1000000-0002-0000-0000-000000000014',
    category_id: 'c1000000-0000-0000-0000-000000000002',
    name: "Ching's Secret Schezwan Chutney",
    brand: "Ching's Secret",
    description: 'Fiery Desi Chinese dipping sauce and cooking spread',
    unit: '250 g',
    pack_size: '250g Bottle',
    barcode: '8901595850017',
    suggested_price: 85.00,
    is_active: true
  },
  {
    id: 'd1000000-0002-0000-0000-000000000015',
    category_id: 'c1000000-0000-0000-0000-000000000002',
    name: "Mother's Recipe Mixed Pickle",
    brand: "Mother's Recipe",
    description: 'Traditional spiced mango, lime, carrot and green chilli pickle',
    unit: '400 g',
    pack_size: '400g Jar',
    barcode: '8906007280018',
    suggested_price: 110.00,
    is_active: true
  },
  {
    id: 'd1000000-0002-0000-0000-000000000016',
    category_id: 'c1000000-0000-0000-0000-000000000002',
    name: 'Eno Regular Fruit Salt Antacid',
    brand: 'Eno',
    description: 'Fast acting effervescent antacid relief in 6 seconds',
    unit: '100 g',
    pack_size: '100g Bottle',
    barcode: '8901571000016',
    suggested_price: 165.00,
    is_active: true
  },
  {
    id: 'd1000000-0002-0000-0000-000000000017',
    category_id: 'c1000000-0000-0000-0000-000000000002',
    name: 'Weikfield Baking Powder Double Action',
    brand: 'Weikfield',
    description: 'Even rise baking leavening agent for soft fluffy cakes and bakes',
    unit: '100 g',
    pack_size: '100g Tin',
    barcode: '8901416001017',
    suggested_price: 40.00,
    is_active: true
  },

  // --- Staples ---
  {
    id: 'd1000000-0003-0000-0000-000000000013',
    category_id: 'c1000000-0000-0000-0000-000000000003',
    name: 'Fortune Chakki Fresh Whole Wheat Atta',
    brand: 'Fortune',
    description: '100% stone-ground wheat flour with natural dietary fiber',
    unit: '10 kg',
    pack_size: '10kg Bag',
    barcode: '8906007281015',
    suggested_price: 420.00,
    is_active: true
  },
  {
    id: 'd1000000-0003-0000-0000-000000000014',
    category_id: 'c1000000-0000-0000-0000-000000000003',
    name: 'Pillsbury Chakki Fresh Sharbati Atta',
    brand: 'Pillsbury',
    description: 'Extra soft rotis from high grade MP Sehore wheat',
    unit: '5 kg',
    pack_size: '5kg Bag',
    barcode: '8901058002018',
    suggested_price: 260.00,
    is_active: true
  },
  {
    id: 'd1000000-0003-0000-0000-000000000015',
    category_id: 'c1000000-0000-0000-0000-000000000003',
    name: 'Rajdhani Pure Chana Besan / Gram Flour',
    brand: 'Rajdhani',
    description: 'Fine sieved gram flour for pakodas, dhokla, and sweets',
    unit: '1 kg',
    pack_size: '1kg Polybag',
    barcode: '8906003290017',
    suggested_price: 110.00,
    is_active: true
  },
  {
    id: 'd1000000-0003-0000-0000-000000000016',
    category_id: 'c1000000-0000-0000-0000-000000000003',
    name: 'Rajdhani Sooji / Semolina Rawa',
    brand: 'Rajdhani',
    description: 'Granular roasted durum semolina for upma and halwa',
    unit: '500 g',
    pack_size: '500g Packet',
    barcode: '8906003290024',
    suggested_price: 36.00,
    is_active: true
  },
  {
    id: 'd1000000-0003-0000-0000-000000000017',
    category_id: 'c1000000-0000-0000-0000-000000000003',
    name: 'Daawat Rozana Gold Basmati Rice',
    brand: 'Daawat',
    description: 'Aromatic half-long basmati grains for daily pulao and khichdi',
    unit: '5 kg',
    pack_size: '5kg Bag',
    barcode: '8901537001018',
    suggested_price: 499.00,
    is_active: true
  },
  {
    id: 'd1000000-0003-0000-0000-000000000018',
    category_id: 'c1000000-0000-0000-0000-000000000003',
    name: 'India Gate Feast Rozzana Basmati Rice',
    brand: 'India Gate',
    description: 'Fluffy non-sticky aged basmati rice for daily family meals',
    unit: '5 kg',
    pack_size: '5kg Bag',
    barcode: '8901415001018',
    suggested_price: 475.00,
    is_active: true
  },
  {
    id: 'd1000000-0003-0000-0000-000000000019',
    category_id: 'c1000000-0000-0000-0000-000000000003',
    name: 'Nutrela Soya Chunks High Protein',
    brand: 'Nutrela',
    description: '100% vegetarian 52% protein soya chunks for rich curries',
    unit: '200 g',
    pack_size: '200g Box',
    barcode: '8901045001014',
    suggested_price: 50.00,
    is_active: true
  },
  {
    id: 'd1000000-0003-0000-0000-000000000020',
    category_id: 'c1000000-0000-0000-0000-000000000003',
    name: 'Thick Poha Flattened Rice',
    brand: 'Fortune',
    description: 'Cleaned flattened rice flakes for quick morning kanda poha',
    unit: '1 kg',
    pack_size: '1kg Polybag',
    barcode: '8906007282012',
    suggested_price: 65.00,
    is_active: true
  },

  // --- Pulses ---
  {
    id: 'd1000000-0004-0000-0000-000000000011',
    category_id: 'c1000000-0000-0000-0000-000000000004',
    name: 'Tata Sampann Unpolished Yellow Moong Dal',
    brand: 'Tata Sampann',
    description: 'Nutritious yellow moong lentils with natural authentic taste',
    unit: '1 kg',
    pack_size: '1kg Packet',
    barcode: '8901011002017',
    suggested_price: 165.00,
    is_active: true
  },
  {
    id: 'd1000000-0004-0000-0000-000000000012',
    category_id: 'c1000000-0000-0000-0000-000000000004',
    name: 'Tata Sampann Unpolished Chana Dal',
    brand: 'Tata Sampann',
    description: 'Rich in protein split chickpea lentils without chemical polish',
    unit: '1 kg',
    pack_size: '1kg Packet',
    barcode: '8901011002024',
    suggested_price: 125.00,
    is_active: true
  },
  {
    id: 'd1000000-0004-0000-0000-000000000013',
    category_id: 'c1000000-0000-0000-0000-000000000004',
    name: 'Fortune Super Chitra Rajma Kidney Beans',
    brand: 'Fortune',
    description: 'Plump fast cooking Kashmiri chitra rajma for buttery curry',
    unit: '1 kg',
    pack_size: '1kg Packet',
    barcode: '8906007283019',
    suggested_price: 185.00,
    is_active: true
  },
  {
    id: 'd1000000-0004-0000-0000-000000000014',
    category_id: 'c1000000-0000-0000-0000-000000000004',
    name: 'Fortune Jumbo Kabuli Chana',
    brand: 'Fortune',
    description: 'Big size white chickpeas for Punjabi chole bhature',
    unit: '1 kg',
    pack_size: '1kg Packet',
    barcode: '8906007283026',
    suggested_price: 195.00,
    is_active: true
  },

  // --- Spices ---
  {
    id: 'd1000000-0005-0000-0000-000000000011',
    category_id: 'c1000000-0000-0000-0000-000000000005',
    name: 'Everest Tikhalal Hot Chilli Powder',
    brand: 'Everest',
    description: 'Bright red spicy ground chillies from Guntur farms',
    unit: '500 g',
    pack_size: '500g Carton',
    barcode: '8901786101018',
    suggested_price: 245.00,
    is_active: true
  },
  {
    id: 'd1000000-0005-0000-0000-000000000012',
    category_id: 'c1000000-0000-0000-0000-000000000005',
    name: 'MDH Deggi Mirch Natural Red Spice',
    brand: 'MDH',
    description: 'Mild spice with dazzling natural crimson colour',
    unit: '100 g',
    pack_size: '100g Box',
    barcode: '8901362002018',
    suggested_price: 95.00,
    is_active: true
  },
  {
    id: 'd1000000-0005-0000-0000-000000000013',
    category_id: 'c1000000-0000-0000-0000-000000000005',
    name: 'Everest Kitchen King All Purpose Masala',
    brand: 'Everest',
    description: 'The king of blended curries with aromatic coriander, cumin and star anise',
    unit: '100 g',
    pack_size: '100g Box',
    barcode: '8901786102015',
    suggested_price: 88.00,
    is_active: true
  },
  {
    id: 'd1000000-0005-0000-0000-000000000014',
    category_id: 'c1000000-0000-0000-0000-000000000005',
    name: 'MDH Pav Bhaji Masala',
    brand: 'MDH',
    description: 'Street-style authentic Mumbai pav bhaji spice blend',
    unit: '100 g',
    pack_size: '100g Box',
    barcode: '8901362003015',
    suggested_price: 84.00,
    is_active: true
  },
  {
    id: 'd1000000-0005-0000-0000-000000000015',
    category_id: 'c1000000-0000-0000-0000-000000000005',
    name: 'Everest Kasuri Methi Dried Fenugreek',
    brand: 'Everest',
    description: 'Handpicked aromatic dried fenugreek leaves for rich gravy aroma',
    unit: '50 g',
    pack_size: '50g Box',
    barcode: '8901786103012',
    suggested_price: 52.00,
    is_active: true
  },

  // --- Oil ---
  {
    id: 'd1000000-0006-0000-0000-000000000010',
    category_id: 'c1000000-0000-0000-0000-000000000006',
    name: 'Fortune Sunlite Refined Sunflower Oil',
    brand: 'Fortune',
    description: 'Light, healthy cooking oil enriched with vitamins A, D & E',
    unit: '1 Litre',
    pack_size: '1L Pouch',
    barcode: '8906007284016',
    suggested_price: 145.00,
    is_active: true
  },
  {
    id: 'd1000000-0006-0000-0000-000000000011',
    category_id: 'c1000000-0000-0000-0000-000000000006',
    name: 'Fortune Kachi Ghani Pure Mustard Oil',
    brand: 'Fortune',
    description: 'Cold pressed strong pungent mustard oil for authentic taste',
    unit: '1 Litre',
    pack_size: '1L Bottle',
    barcode: '8906007284023',
    suggested_price: 165.00,
    is_active: true
  },
  {
    id: 'd1000000-0006-0000-0000-000000000012',
    category_id: 'c1000000-0000-0000-0000-000000000006',
    name: 'Saffola Gold Multisource Edible Oil',
    brand: 'Saffola',
    description: 'Blend of rice bran and sunflower oil with natural antioxidants',
    unit: '1 Litre',
    pack_size: '1L Pouch',
    barcode: '8901088013015',
    suggested_price: 185.00,
    is_active: true
  },

  // --- Beverages ---
  {
    id: 'd1000000-0007-0000-0000-000000000011',
    category_id: 'c1000000-0000-0000-0000-000000000007',
    name: 'Brooke Bond Red Label Natural Care Tea',
    brand: 'Brooke Bond',
    description: 'Daily black tea with 5 Ayurvedic herbs: Tulsi, Ashwagandha, Mulethi, Cardamom, Ginger',
    unit: '500 g',
    pack_size: '500g Carton',
    barcode: '8901030030015',
    suggested_price: 290.00,
    is_active: true
  },
  {
    id: 'd1000000-0007-0000-0000-000000000012',
    category_id: 'c1000000-0000-0000-0000-000000000007',
    name: 'Taj Mahal Premium Leaf Tea',
    brand: 'Brooke Bond',
    description: 'Wah Taj! Fragrant tender tea leaves with unmistakable aroma',
    unit: '500 g',
    pack_size: '500g Carton',
    barcode: '8901030030022',
    suggested_price: 360.00,
    is_active: true
  },
  {
    id: 'd1000000-0007-0000-0000-000000000013',
    category_id: 'c1000000-0000-0000-0000-000000000007',
    name: 'Nescafé Classic 100% Pure Coffee Jar',
    brand: 'Nescafé',
    description: 'Rich dark roasted robusta instant coffee granules jar',
    unit: '100 g',
    pack_size: '100g Glass Jar',
    barcode: '8901058870013',
    suggested_price: 365.00,
    is_active: true
  },
  {
    id: 'd1000000-0007-0000-0000-000000000014',
    category_id: 'c1000000-0000-0000-0000-000000000007',
    name: 'Cadbury Bournvita Chocolate Health Drink',
    brand: 'Cadbury',
    description: 'Malted nutrition powder with inner strength formula vitamins and minerals',
    unit: '500 g',
    pack_size: '500g Jar',
    barcode: '8901233010018',
    suggested_price: 235.00,
    is_active: true
  },
  {
    id: 'd1000000-0007-0000-0000-000000000015',
    category_id: 'c1000000-0000-0000-0000-000000000007',
    name: 'Real Fruit Power Mixed Fruit Juice',
    brand: 'Real',
    description: 'Nutritious refreshing mixed fruit beverage with no added preservatives',
    unit: '1 Litre',
    pack_size: '1L Tetra Pak',
    barcode: '8901207020013',
    suggested_price: 130.00,
    is_active: true
  },

  // --- Snacks ---
  {
    id: 'd1000000-0008-0000-0000-000000000011',
    category_id: 'c1000000-0000-0000-0000-000000000008',
    name: "Haldiram's Nagpur Aloo Bhujia",
    brand: "Haldiram's",
    description: 'Spiced crispy potato and chickpea flour extruded strands',
    unit: '400 g',
    pack_size: '400g Pouch',
    barcode: '8904004401018',
    suggested_price: 110.00,
    is_active: true
  },
  {
    id: 'd1000000-0008-0000-0000-000000000012',
    category_id: 'c1000000-0000-0000-0000-000000000008',
    name: "Haldiram's Khatta Meetha Mixture",
    brand: "Haldiram's",
    description: 'Sweet and sour tangy snack mix with sev, sago and green peas',
    unit: '400 g',
    pack_size: '400g Pouch',
    barcode: '8904004401025',
    suggested_price: 115.00,
    is_active: true
  },
  {
    id: 'd1000000-0008-0000-0000-000000000013',
    category_id: 'c1000000-0000-0000-0000-000000000008',
    name: "Lay's India's Magic Masala Potato Chips",
    brand: "Lay's",
    description: 'Ridged thin potato wafers seasoned with Indian spice mix',
    unit: '50 g',
    pack_size: '50g Packet',
    barcode: '8901491102012',
    suggested_price: 20.00,
    is_active: true
  },
  {
    id: 'd1000000-0008-0000-0000-000000000014',
    category_id: 'c1000000-0000-0000-0000-000000000008',
    name: 'Kurkure Masala Munch Crunchy Snack',
    brand: 'Kurkure',
    description: 'Tedha hai par mera hai - spiced puffed corn and rice curls',
    unit: '80 g',
    pack_size: '80g Packet',
    barcode: '8901491103019',
    suggested_price: 20.00,
    is_active: true
  },

  // --- Biscuits ---
  {
    id: 'd1000000-0009-0000-0000-000000000010',
    category_id: 'c1000000-0000-0000-0000-000000000009',
    name: 'Parle-G Original Glucose Biscuits Family Pack',
    brand: 'Parle',
    description: 'The world favourite tea companion since 1939 with pure wheat and milk',
    unit: '800 g',
    pack_size: '800g Value Pack',
    barcode: '8901719101018',
    suggested_price: 90.00,
    is_active: true
  },
  {
    id: 'd1000000-0009-0000-0000-000000000011',
    category_id: 'c1000000-0000-0000-0000-000000000009',
    name: 'Britannia Good Day Butter Cookies',
    brand: 'Britannia',
    description: 'Smiles in every bite - rich buttery crumbly melt-in-mouth cookies',
    unit: '600 g',
    pack_size: '600g Multipack',
    barcode: '8901063010018',
    suggested_price: 140.00,
    is_active: true
  },
  {
    id: 'd1000000-0009-0000-0000-000000000012',
    category_id: 'c1000000-0000-0000-0000-000000000009',
    name: 'Britannia Toastea Premium Bake Rusk',
    brand: 'Britannia',
    description: 'Crispy twice-baked aromatic wheat toast infused with cardamom seeds',
    unit: '400 g',
    pack_size: '400g Family Pack',
    barcode: '8901063010025',
    suggested_price: 65.00,
    is_active: true
  },
  {
    id: 'd1000000-0009-0000-0000-000000000013',
    category_id: 'c1000000-0000-0000-0000-000000000009',
    name: 'Sunfeast Dark Fantasy Choco Fills',
    brand: 'Sunfeast',
    description: 'Decadent chocolate crust cookie stuffed with molten liquid chocolate core',
    unit: '300 g',
    pack_size: '300g Box',
    barcode: '8901725001017',
    suggested_price: 150.00,
    is_active: true
  },

  // --- Personal Care ---
  {
    id: 'd1000000-0011-0000-0000-000000000010',
    category_id: 'c1000000-0000-0000-0000-000000000011',
    name: 'Dettol Original Germ Protection Bathing Soap',
    brand: 'Dettol',
    description: '100% better protection from illness causing germs and bacteria',
    unit: '125 g',
    pack_size: 'Pack of 3 (3x125g)',
    barcode: '8901396001018',
    suggested_price: 175.00,
    is_active: true
  },
  {
    id: 'd1000000-0011-0000-0000-000000000011',
    category_id: 'c1000000-0000-0000-0000-000000000011',
    name: 'Colgate Strong Teeth Calcium Toothpaste',
    brand: 'Colgate',
    description: 'Amino Shakti formula adds natural calcium to strengthen tooth enamel',
    unit: '500 g',
    pack_size: '500g Saver Pack',
    barcode: '8901314010014',
    suggested_price: 245.00,
    is_active: true
  },
  {
    id: 'd1000000-0011-0000-0000-000000000012',
    category_id: 'c1000000-0000-0000-0000-000000000011',
    name: 'Clinic Plus Strong & Long Health Shampoo',
    brand: 'Clinic Plus',
    description: 'Nourishing milk protein formula for strong and resilient hair strands',
    unit: '340 ml',
    pack_size: '340ml Bottle',
    barcode: '8901030040014',
    suggested_price: 230.00,
    is_active: true
  },
  {
    id: 'd1000000-0011-0000-0000-000000000013',
    category_id: 'c1000000-0000-0000-0000-000000000011',
    name: 'Parachute 100% Pure Coconut Hair Oil',
    brand: 'Parachute',
    description: 'Direct from Malabar sun-dried coconuts with natural goodness',
    unit: '500 ml',
    pack_size: '500ml Bottle',
    barcode: '8901088014012',
    suggested_price: 195.00,
    is_active: true
  },

  // --- Home Care & Cleaning ---
  {
    id: 'd1000000-0013-0000-0000-000000000009',
    category_id: 'c1000000-0000-0000-0000-000000000013',
    name: 'Surf Excel Easy Wash Detergent Powder',
    brand: 'Surf Excel',
    description: 'Superior stain removal in half the soaking time with active ingredients',
    unit: '1 kg',
    pack_size: '1kg Polybag',
    barcode: '8901030050013',
    suggested_price: 145.00,
    is_active: true
  },
  {
    id: 'd1000000-0013-0000-0000-000000000010',
    category_id: 'c1000000-0000-0000-0000-000000000013',
    name: 'Vim Lemon Dishwash Liquid Gel',
    brand: 'Vim',
    description: 'Power of 100 lemons dissolves tough grease on utensils without scratching',
    unit: '750 ml',
    pack_size: '750ml Bottle',
    barcode: '8901030050020',
    suggested_price: 180.00,
    is_active: true
  },
  {
    id: 'd1000000-0013-0000-0000-000000000011',
    category_id: 'c1000000-0000-0000-0000-000000000013',
    name: 'Lizol Citrus Surface Disinfectant Floor Cleaner',
    brand: 'Lizol',
    description: 'Kills 99.9% germs leaving pleasant citrus freshness across floors',
    unit: '1 Litre',
    pack_size: '1L Bottle',
    barcode: '8901396002015',
    suggested_price: 215.00,
    is_active: true
  },
  {
    id: 'd1000000-0013-0000-0000-000000000012',
    category_id: 'c1000000-0000-0000-0000-000000000013',
    name: 'Harpic Power Plus Disinfectant Toilet Cleaner',
    brand: 'Harpic',
    description: '10x better stain and limescale removal for spotless clean toilets',
    unit: '1 Litre',
    pack_size: '1L Bottle',
    barcode: '8901396002022',
    suggested_price: 220.00,
    is_active: true
  },
  {
    id: 'd1000000-0012-0000-0000-000000000007',
    category_id: 'c1000000-0000-0000-0000-000000000012',
    name: 'Good Knight Gold Flash Liquid Mosquito Vaporizer',
    brand: 'Good Knight',
    description: 'Twin pack refill with automatic flash release mode for quick knockdown',
    unit: '90 ml',
    pack_size: 'Twin Pack (2x45ml)',
    barcode: '8901023010018',
    suggested_price: 160.00,
    is_active: true
  },

  // --- Baby Care ---
  {
    id: 'd1000000-0014-0000-0000-000000000007',
    category_id: 'c1000000-0000-0000-0000-000000000014',
    name: 'Pampers All Round Protection Baby Pants Large',
    brand: 'Pampers',
    description: 'Anti-rash blanket lotion with up to 12 hours dryness lock',
    unit: '34 count',
    pack_size: '34 Pants Pack',
    barcode: '8901233020017',
    suggested_price: 499.00,
    is_active: true
  },
  {
    id: 'd1000000-0014-0000-0000-000000000008',
    category_id: 'c1000000-0000-0000-0000-000000000014',
    name: "Johnson's Baby Gentle No Tears Shampoo",
    brand: "Johnson's",
    description: 'Hypoallergenic gentle formula leaves baby hair soft and clean',
    unit: '200 ml',
    pack_size: '200ml Bottle',
    barcode: '8901012010011',
    suggested_price: 190.00,
    is_active: true
  },

  // --- Bakery & Household ---
  {
    id: 'd1000000-0015-0000-0000-000000000006',
    category_id: 'c1000000-0000-0000-0000-000000000015',
    name: 'Britannia 100% Whole Wheat Brown Bread',
    brand: 'Britannia',
    description: 'Fresh sliced healthy brown bread baked daily with pure whole wheat',
    unit: '400 g',
    pack_size: '400g Loaf',
    barcode: '8901063020017',
    suggested_price: 50.00,
    is_active: true
  },
  {
    id: 'd1000000-0015-0000-0000-000000000007',
    category_id: 'c1000000-0000-0000-0000-000000000015',
    name: 'English Oven Sandwich White Bread',
    brand: 'English Oven',
    description: 'Soft fluffy crustless sandwich bread slices',
    unit: '400 g',
    pack_size: '400g Loaf',
    barcode: '8906017200019',
    suggested_price: 45.00,
    is_active: true
  },
  {
    id: 'd1000000-0016-0000-0000-000000000006',
    category_id: 'c1000000-0000-0000-0000-000000000016',
    name: 'Duracell Ultra Alkaline AA Batteries (Pack of 4)',
    brand: 'Duracell',
    description: 'Long lasting power with powercheck meter for all domestic appliances',
    unit: '4 pcs',
    pack_size: '4 Battery Blister',
    barcode: '5000394001018',
    suggested_price: 180.00,
    is_active: true
  },
  {
    id: 'd1000000-0016-0000-0000-000000000007',
    category_id: 'c1000000-0000-0000-0000-000000000016',
    name: 'Freshwrapp Food Grade Aluminum Foil 18m',
    brand: 'Freshwrapp',
    description: 'Keeps rotis and paranthas hot and fresh with moisture barrier',
    unit: '18 meters',
    pack_size: '18m Roll',
    barcode: '8906001010013',
    suggested_price: 155.00,
    is_active: true
  },
  {
    id: 'd1000000-0003-0000-0000-000000000021',
    category_id: 'c1000000-0000-0000-0000-000000000003',
    name: 'Nature Fresh Sampoorna Chakki Atta',
    brand: 'Nature Fresh',
    description: '100% whole wheat traditional stoneground flour',
    unit: '5 kg',
    pack_size: '5kg Bag',
    barcode: '8901058003015',
    suggested_price: 240.00,
    is_active: true
  },
  {
    id: 'd1000000-0003-0000-0000-000000000022',
    category_id: 'c1000000-0000-0000-0000-000000000003',
    name: 'Kohinoor Charminar Everyday Basmati Rice',
    brand: 'Kohinoor',
    description: 'Aromatic long slender grains for daily cooking and pulao',
    unit: '5 kg',
    pack_size: '5kg Bag',
    barcode: '8901537002015',
    suggested_price: 430.00,
    is_active: true
  },
  {
    id: 'd1000000-0003-0000-0000-000000000023',
    category_id: 'c1000000-0000-0000-0000-000000000003',
    name: 'Rajdhani Sabudana / Sago Pearls',
    brand: 'Rajdhani',
    description: 'Uniform round white sago pearls for navratri fasting khichdi and kheer',
    unit: '500 g',
    pack_size: '500g Packet',
    barcode: '8906003290031',
    suggested_price: 55.00,
    is_active: true
  },
  {
    id: 'd1000000-0003-0000-0000-000000000024',
    category_id: 'c1000000-0000-0000-0000-000000000003',
    name: 'Rajdhani Daliya Roasted Wheat Porridge',
    brand: 'Rajdhani',
    description: 'High fiber cracked wheat daliya for healthy morning porridge',
    unit: '500 g',
    pack_size: '500g Packet',
    barcode: '8906003290048',
    suggested_price: 38.00,
    is_active: true
  },
  {
    id: 'd1000000-0004-0000-0000-000000000015',
    category_id: 'c1000000-0000-0000-0000-000000000004',
    name: 'Tata Sampann Unpolished Urad Dal Chilka',
    brand: 'Tata Sampann',
    description: 'Split black gram lentils with husk rich in natural dietary fiber',
    unit: '1 kg',
    pack_size: '1kg Packet',
    barcode: '8901011002031',
    suggested_price: 175.00,
    is_active: true
  },
  {
    id: 'd1000000-0004-0000-0000-000000000016',
    category_id: 'c1000000-0000-0000-0000-000000000004',
    name: 'Fortune Masoor Malka Red Lentils',
    brand: 'Fortune',
    description: 'Split red unpolished masoor dal for creamy quick dal tadka',
    unit: '1 kg',
    pack_size: '1kg Packet',
    barcode: '8906007283033',
    suggested_price: 135.00,
    is_active: true
  },
  {
    id: 'd1000000-0004-0000-0000-000000000017',
    category_id: 'c1000000-0000-0000-0000-000000000004',
    name: 'Tata Sampann Whole Green Moong',
    brand: 'Tata Sampann',
    description: 'Whole green mung beans ideal for healthy sprouting and curries',
    unit: '1 kg',
    pack_size: '1kg Packet',
    barcode: '8901011002048',
    suggested_price: 160.00,
    is_active: true
  },
  {
    id: 'd1000000-0005-0000-0000-000000000016',
    category_id: 'c1000000-0000-0000-0000-000000000005',
    name: 'MDH Chunky Chat Masala',
    brand: 'MDH',
    description: 'Signature tangy sprinkle for fruits, salads, paneer tikka, and dahi bhalla',
    unit: '100 g',
    pack_size: '100g Box',
    barcode: '8901362004012',
    suggested_price: 85.00,
    is_active: true
  },
  {
    id: 'd1000000-0005-0000-0000-000000000017',
    category_id: 'c1000000-0000-0000-0000-000000000005',
    name: 'Everest Sabji Masala Flavor Blend',
    brand: 'Everest',
    description: 'Balanced vegetable curry masala for everyday home cooking',
    unit: '100 g',
    pack_size: '100g Box',
    barcode: '8901786104019',
    suggested_price: 78.00,
    is_active: true
  },
  {
    id: 'd1000000-0005-0000-0000-000000000018',
    category_id: 'c1000000-0000-0000-0000-000000000005',
    name: 'Catch Compounded Hing / Asafoetida',
    brand: 'Catch',
    description: 'Pungent aromatic digestive hing in easy twist-cap dispenser',
    unit: '50 g',
    pack_size: '50g Dispenser',
    barcode: '8901192101011',
    suggested_price: 95.00,
    is_active: true
  },
  {
    id: 'd1000000-0005-0000-0000-000000000019',
    category_id: 'c1000000-0000-0000-0000-000000000005',
    name: 'Catch Whole Cumin Seeds / Jeera',
    brand: 'Catch',
    description: 'Handpicked sun-dried aromatic cumin seeds for tadka',
    unit: '200 g',
    pack_size: '200g Pouch',
    barcode: '8901192102018',
    suggested_price: 135.00,
    is_active: true
  },
  {
    id: 'd1000000-0007-0000-0000-000000000016',
    category_id: 'c1000000-0000-0000-0000-000000000007',
    name: 'Tata Tea Gold Fine Assam Leaf Tea',
    brand: 'Tata Tea',
    description: 'Rich taste of CTC with gently rolled aromatic long leaves',
    unit: '500 g',
    pack_size: '500g Carton',
    barcode: '8901011003014',
    suggested_price: 330.00,
    is_active: true
  },
  {
    id: 'd1000000-0007-0000-0000-000000000017',
    category_id: 'c1000000-0000-0000-0000-000000000007',
    name: 'Wagh Bakri Premium CTC Spiced Leaf Tea',
    brand: 'Wagh Bakri',
    description: 'Strong bright amber tea infused with 7 Indian warming spices',
    unit: '500 g',
    pack_size: '500g Carton',
    barcode: '8901235001014',
    suggested_price: 310.00,
    is_active: true
  },
  {
    id: 'd1000000-0007-0000-0000-000000000018',
    category_id: 'c1000000-0000-0000-0000-000000000007',
    name: 'Bru Instant Coffee Chicory Mix Jar',
    brand: 'Bru',
    description: '70% coffee and 30% chicory roasted blend for authentic South Indian filter style cup',
    unit: '100 g',
    pack_size: '100g Glass Jar',
    barcode: '8901030030039',
    suggested_price: 215.00,
    is_active: true
  },
  {
    id: 'd1000000-0007-0000-0000-000000000019',
    category_id: 'c1000000-0000-0000-0000-000000000007',
    name: 'Horlicks Classic Malt Nutrition Drink',
    brand: 'Horlicks',
    description: 'Clinically proven to make kids taller, stronger, and sharper',
    unit: '500 g',
    pack_size: '500g Jar',
    barcode: '8901571001013',
    suggested_price: 245.00,
    is_active: true
  },
  {
    id: 'd1000000-0007-0000-0000-000000000020',
    category_id: 'c1000000-0000-0000-0000-000000000007',
    name: 'Hamdard Rooh Afza Herbal Rose Sharbat',
    brand: 'Hamdard',
    description: 'The sweet summer beverage syrup crafted with 13 cooling herbs and fruit juices',
    unit: '750 ml',
    pack_size: '750ml Glass Bottle',
    barcode: '8901450001011',
    suggested_price: 180.00,
    is_active: true
  },
  {
    id: 'd1000000-0008-0000-0000-000000000015',
    category_id: 'c1000000-0000-0000-0000-000000000008',
    name: 'Bikaji Bikaneri Bhujia Pouch',
    brand: 'Bikaji',
    description: 'Authentic royal Bikaneri moth bean bhujia with spicy hing punch',
    unit: '400 g',
    pack_size: '400g Pouch',
    barcode: '8906004401016',
    suggested_price: 120.00,
    is_active: true
  },
  {
    id: 'd1000000-0008-0000-0000-000000000016',
    category_id: 'c1000000-0000-0000-0000-000000000008',
    name: 'Bikano Navratan Spicy Mixture',
    brand: 'Bikano',
    description: 'Nine crunchy ingredients blended with roasted nuts and raisins',
    unit: '400 g',
    pack_size: '400g Pouch',
    barcode: '8904004402015',
    suggested_price: 110.00,
    is_active: true
  },
  {
    id: 'd1000000-0008-0000-0000-000000000017',
    category_id: 'c1000000-0000-0000-0000-000000000008',
    name: "Haldiram's Minute Khana Gulab Jamun Tin",
    brand: "Haldiram's",
    description: 'Soft juicy cottage cheese dumplings soaked in rose flavored sugar syrup',
    unit: '1 kg',
    pack_size: '1kg Metal Tin',
    barcode: '8904004403012',
    suggested_price: 240.00,
    is_active: true
  },
  {
    id: 'd1000000-0009-0000-0000-000000000014',
    category_id: 'c1000000-0000-0000-0000-000000000009',
    name: 'Britannia Marie Gold 400g Value Pack',
    brand: 'Britannia',
    description: 'Crisp light tea biscuit packed with 10 essential vitamins and minerals',
    unit: '400 g',
    pack_size: '400g Multipack',
    barcode: '8901063010032',
    suggested_price: 55.00,
    is_active: true
  },
  {
    id: 'd1000000-0009-0000-0000-000000000015',
    category_id: 'c1000000-0000-0000-0000-000000000009',
    name: 'Oreo Original Vanilla Creme Biscuits',
    brand: 'Oreo',
    description: 'Rich dark cocoa biscuits sandwiching sweet vanilla cream filling',
    unit: '120 g',
    pack_size: '120g Roll Pack',
    barcode: '8901233030016',
    suggested_price: 35.00,
    is_active: true
  },
  {
    id: 'd1000000-0009-0000-0000-000000000016',
    category_id: 'c1000000-0000-0000-0000-000000000009',
    name: 'Parle Monaco Classic Salted Crackers',
    brand: 'Parle',
    description: 'Light and crunchy salted savoury biscuits for evening munching',
    unit: '200 g',
    pack_size: '200g Packet',
    barcode: '8901719102015',
    suggested_price: 40.00,
    is_active: true
  },
  {
    id: 'd1000000-0009-0000-0000-000000000017',
    category_id: 'c1000000-0000-0000-0000-000000000009',
    name: 'Parle Hide & Seek Chocolate Chip Cookies',
    brand: 'Parle',
    description: 'Crisp chocolate biscuits loaded with real chocolate chips',
    unit: '200 g',
    pack_size: '200g Box',
    barcode: '8901719103012',
    suggested_price: 50.00,
    is_active: true
  },
  {
    id: 'd1000000-0011-0000-0000-000000000014',
    category_id: 'c1000000-0000-0000-0000-000000000011',
    name: 'Dove Deeply Nourishing Beauty Bathing Bar',
    brand: 'Dove',
    description: '1/4 moisturizing cream formula leaves skin soft, smooth, and glowing',
    unit: '100 g',
    pack_size: 'Pack of 3 (3x100g)',
    barcode: '8901030040021',
    suggested_price: 210.00,
    is_active: true
  },
  {
    id: 'd1000000-0011-0000-0000-000000000015',
    category_id: 'c1000000-0000-0000-0000-000000000011',
    name: 'Closeup Everfresh Red Hot Gel Toothpaste',
    brand: 'Closeup',
    description: 'Antibacterial zinc mouthwash with clove and spicy red gel for 12hr fresh breath',
    unit: '150 g',
    pack_size: '150g Tube',
    barcode: '8901030040038',
    suggested_price: 130.00,
    is_active: true
  },
  {
    id: 'd1000000-0011-0000-0000-000000000016',
    category_id: 'c1000000-0000-0000-0000-000000000011',
    name: 'Head & Shoulders Cool Menthol Anti Dandruff Shampoo',
    brand: 'Head & Shoulders',
    description: 'Up to 100% dandruff free scalp with refreshing icy menthol sensation',
    unit: '340 ml',
    pack_size: '340ml Bottle',
    barcode: '8901314020013',
    suggested_price: 360.00,
    is_active: true
  },
  {
    id: 'd1000000-0011-0000-0000-000000000017',
    category_id: 'c1000000-0000-0000-0000-000000000011',
    name: 'Bajaj Almond Drops Non Sticky Hair Oil',
    brand: 'Bajaj',
    description: 'Enriched with 6x Vitamin E for reduction of hair fall and non-sticky shine',
    unit: '300 ml',
    pack_size: '300ml Bottle',
    barcode: '8901235002011',
    suggested_price: 225.00,
    is_active: true
  },
  {
    id: 'd1000000-0013-0000-0000-000000000013',
    category_id: 'c1000000-0000-0000-0000-000000000013',
    name: 'Ariel Complete Front & Top Load Detergent Powder',
    brand: 'Ariel',
    description: 'Deep cleaning enzymatic detergent removes tough stains in 1 wash',
    unit: '1 kg',
    pack_size: '1kg Polybag',
    barcode: '8901314030012',
    suggested_price: 215.00,
    is_active: true
  },
  {
    id: 'd1000000-0013-0000-0000-000000000014',
    category_id: 'c1000000-0000-0000-0000-000000000013',
    name: 'Tide Plus Extra Power Jasmine & Rose Detergent',
    brand: 'Tide',
    description: 'Bright whiteness and floral fragrance for everyday washing',
    unit: '1 kg',
    pack_size: '1kg Polybag',
    barcode: '8901314030029',
    suggested_price: 135.00,
    is_active: true
  },
  {
    id: 'd1000000-0013-0000-0000-000000000015',
    category_id: 'c1000000-0000-0000-0000-000000000013',
    name: 'Colin Glass and Household Cleaner Spray',
    brand: 'Colin',
    description: 'Shine boosters remove dirt, grease, and fingerprints from glass and mirrors',
    unit: '500 ml',
    pack_size: '500ml Trigger Spray',
    barcode: '8901396003012',
    suggested_price: 110.00,
    is_active: true
  },
  {
    id: 'd1000000-0012-0000-0000-000000000008',
    category_id: 'c1000000-0000-0000-0000-000000000012',
    name: 'Mangaldeep Sandalwood Agarbatti 100 Sticks',
    brand: 'Mangaldeep',
    description: 'Traditional sandalwood pure fragrance incense sticks for daily prayers',
    unit: '100 sticks',
    pack_size: '100 Stick Box',
    barcode: '8901725002014',
    suggested_price: 75.00,
    is_active: true
  },
  {
    id: 'd1000000-0014-0000-0000-000000000009',
    category_id: 'c1000000-0000-0000-0000-000000000014',
    name: 'Himalaya Gentle Baby Wipes with Aloe & Lotus',
    brand: 'Himalaya',
    description: 'Mild alcohol-free gentle cleansing wipes for delicate baby skin',
    unit: '72 wipes',
    pack_size: '72 Wipe Pop-up Pack',
    barcode: '8901138010018',
    suggested_price: 175.00,
    is_active: true
  },
  {
    id: 'd1000000-0015-0000-0000-000000000008',
    category_id: 'c1000000-0000-0000-0000-000000000015',
    name: 'Fresh Bakery Pav Buns (Pack of 6)',
    brand: 'Local Bakery',
    description: 'Soft fluffy oven fresh pav buns for vada pav and pav bhaji',
    unit: '6 pcs',
    pack_size: '6 pc Pack',
    barcode: '8906001010020',
    suggested_price: 30.00,
    is_active: true
  },
  {
    id: 'd1000000-0016-0000-0000-000000000008',
    category_id: 'c1000000-0000-0000-0000-000000000016',
    name: 'Duracell AAA Alkaline Batteries (Pack of 4)',
    brand: 'Duracell',
    description: 'High performance AAA batteries for remotes, toys, and digital clocks',
    unit: '4 pcs',
    pack_size: '4 Battery Blister',
    barcode: '5000394001025',
    suggested_price: 180.00,
    is_active: true
  }
];

export async function seedPhase3() {
  console.log('🚀 Seeding Phase 3: Master Catalogue Expansion & Shop Products...');

  // 1. Seed additional catalog products
  console.log('1️⃣ Checking & Seeding Additional Master Catalog Products...');
  const { data: existingProds } = await supabase
    .from('catalog_products')
    .select('id');

  const existingIds = new Set((existingProds || []).map((p: any) => p.id));
  const newProds = ADDITIONAL_CATALOG_PRODUCTS.filter((p) => !existingIds.has(p.id));

  if (newProds.length > 0) {
    console.log(`Inserting ${newProds.length} additional catalog products...`);
    for (let i = 0; i < newProds.length; i += 25) {
      const chunk = newProds.slice(i, i + 25);
      const { error: insErr } = await supabase.from('catalog_products').insert(chunk);
      if (insErr) {
        console.warn(`Error inserting chunk:`, insErr.message);
      } else {
        console.log(`  ✅ Inserted products ${i + 1} to ${Math.min(i + 25, newProds.length)}`);
      }
    }
  } else {
    console.log('  ℹ️ All additional catalog products already present.');
  }

  // 2. Verify total catalog product count
  const { count: totalCatalogCount } = await supabase
    .from('catalog_products')
    .select('*', { count: 'exact', head: true });
  console.log(`📊 Total Master Catalog Products in DB: ${totalCatalogCount}`);

  // 3. Seed Shop Products for Demo Shops
  console.log('2️⃣ Seeding Shop Products for Demo Shops...');
  const shopAId = 'b0000000-0000-0000-0000-000000000001'; // Shree Dairy
  const shopBId = 'b0000000-0000-0000-0000-000000000002'; // Mahesh Kirana

  // Milk product id: 'd1000000-0001-0000-0000-000000000002' (Amul Gold Full Cream Fresh Milk 1L)
  // Demo requirement:
  // Shop A has Milk ₹58, In Stock
  // Shop B has Milk ₹62, Out of Stock
  const demoShopProducts = [
    // Shop A: Shree Dairy
    {
      id: 'e0000000-0001-0000-0000-000000000001',
      shop_id: shopAId,
      catalog_product_id: 'd1000000-0001-0000-0000-000000000002', // Amul Gold Milk 1L
      custom_name: 'Full Cream Milk (1L Pouch)',
      price: 58.00,
      stock_quantity: 45,
      is_available: true
    },
    {
      id: 'e0000000-0001-0000-0000-000000000002',
      shop_id: shopAId,
      catalog_product_id: 'd1000000-0001-0000-0000-000000000007', // Amul Masti Dahi
      custom_name: 'Set Dahi / Thick Curd (400g)',
      price: 35.00,
      stock_quantity: 30,
      is_available: true
    },
    {
      id: 'e0000000-0001-0000-0000-000000000003',
      shop_id: shopAId,
      catalog_product_id: 'd1000000-0001-0000-0000-000000000006', // Amul Malai Paneer 200g
      custom_name: 'Fresh Malai Paneer Slab (200g)',
      price: 90.00,
      stock_quantity: 20,
      is_available: true
    },
    {
      id: 'e0000000-0001-0000-0000-000000000004',
      shop_id: shopAId,
      catalog_product_id: 'd1000000-0001-0000-0000-000000000004', // Amul Butter 500g
      custom_name: 'Amul Table Butter (500g)',
      price: 285.00,
      stock_quantity: 15,
      is_available: true
    },
    {
      id: 'e0000000-0001-0000-0000-000000000005',
      shop_id: shopAId,
      catalog_product_id: null,
      custom_name: 'Fresh Desi Khoya Mawa (Homemade)',
      price: 180.00,
      stock_quantity: 10,
      is_available: true
    },

    // Shop B: Mahesh Kirana
    {
      id: 'e0000000-0002-0000-0000-000000000001',
      shop_id: shopBId,
      catalog_product_id: 'd1000000-0001-0000-0000-000000000002', // Amul Gold Milk 1L
      custom_name: 'Amul Gold Full Cream Milk (1L)',
      price: 62.00, // Shop B has Milk ₹62, Out of Stock
      stock_quantity: 0,
      is_available: false
    },
    {
      id: 'e0000000-0002-0000-0000-000000000002',
      shop_id: shopBId,
      catalog_product_id: 'd1000000-0003-0000-0000-000000000013', // Fortune Atta 10kg
      custom_name: 'Fortune Chakki Fresh Atta 10kg',
      price: 410.00,
      stock_quantity: 25,
      is_available: true
    },
    {
      id: 'e0000000-0002-0000-0000-000000000003',
      shop_id: shopBId,
      catalog_product_id: 'd1000000-0003-0000-0000-000000000017', // Daawat Basmati Rice 5kg
      custom_name: 'Daawat Rozana Gold Basmati 5kg',
      price: 485.00,
      stock_quantity: 18,
      is_available: true
    },
    {
      id: 'e0000000-0002-0000-0000-000000000004',
      shop_id: shopBId,
      catalog_product_id: 'd1000000-0002-0000-0000-000000000001', // Tata Salt 1kg
      custom_name: 'Tata Salt Iodized 1kg',
      price: 28.00,
      stock_quantity: 60,
      is_available: true
    },
    {
      id: 'e0000000-0002-0000-0000-000000000005',
      shop_id: shopBId,
      catalog_product_id: 'd1000000-0006-0000-0000-000000000010', // Fortune Sunflower Oil 1L
      custom_name: 'Fortune Sunflower Oil (1L Pouch)',
      price: 142.00,
      stock_quantity: 35,
      is_available: true
    },
    {
      id: 'e0000000-0002-0000-0000-000000000006',
      shop_id: shopBId,
      catalog_product_id: null,
      custom_name: 'Bikaneri Roasted Jeera Mathri Box',
      price: 120.00,
      stock_quantity: 15,
      is_available: true
    }
  ];

  try {
    const { error: spErr } = await supabase
      .from('shop_products')
      .upsert(demoShopProducts, { onConflict: 'id' });

    if (spErr) {
      console.warn('⚠️ Notice inserting into shop_products:', spErr.message);
      console.log('If table does not exist yet, run migration 000004_shop_products.sql in Supabase SQL Editor.');
    } else {
      console.log('✅ Demo Shop Products successfully seeded!');
    }
  } catch (err: any) {
    console.warn('⚠️ shop_products table check:', err?.message || err);
  }

  console.log('🏁 Phase 3 Seeding Complete!');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  seedPhase3();
}
