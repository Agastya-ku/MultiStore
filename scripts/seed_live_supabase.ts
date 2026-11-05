// ==============================================================================
// MultiStore Live Supabase Database Seeder
// Seeds 16 Categories, 134 Realistic Products, Demo Profiles & Multi-Shop Data
// ==============================================================================

import { supabase } from '../src/lib/supabase/client';
import fs from 'fs';
import path from 'path';

async function seed() {
  console.log('🚀 Starting live database seeding to Supabase...');

  // 1. Categories
  const allCategories = [
    { id: 'c1000000-0000-0000-0000-000000000001', name: 'Dairy', description: 'Fresh milk, butter, cheese, curd, paneer, and milk products', image_url: '/categories/dairy.png', is_active: true },
    { id: 'c1000000-0000-0000-0000-000000000002', name: 'Grocery', description: 'Salt, sugar, jaggery, cooking essentials, sauces, and seasonings', image_url: '/categories/grocery.png', is_active: true },
    { id: 'c1000000-0000-0000-0000-000000000003', name: 'Staples', description: 'Atta, rice, basmati, maida, sooji, besan, and whole grains', image_url: '/categories/staples.png', is_active: true },
    { id: 'c1000000-0000-0000-0000-000000000004', name: 'Pulses', description: 'Toor dal, moong dal, chana dal, rajma, and chickpeas', image_url: '/categories/pulses.png', is_active: true },
    { id: 'c1000000-0000-0000-0000-000000000005', name: 'Spices', description: 'Whole & blended spices, turmeric, chilli, garam masala, cumin', image_url: '/categories/spices.png', is_active: true },
    { id: 'c1000000-0000-0000-0000-000000000006', name: 'Oil', description: 'Refined sunflower oil, mustard oil, groundnut oil, and pure desi ghee', image_url: '/categories/oil.png', is_active: true },
    { id: 'c1000000-0000-0000-0000-000000000007', name: 'Beverages', description: 'Tea leaves, instant coffee, health food drinks, and juices', image_url: '/categories/beverages.png', is_active: true },
    { id: 'c1000000-0000-0000-0000-000000000008', name: 'Snacks', description: 'Namkeen, bhujia, potato chips, extruded snacks, and sweets', image_url: '/categories/snacks.png', is_active: true },
    { id: 'c1000000-0000-0000-0000-000000000009', name: 'Biscuits', description: 'Glucose biscuits, butter cookies, cream biscuits, and rusks', image_url: '/categories/biscuits.png', is_active: true },
    { id: 'c1000000-0000-0000-0000-000000000010', name: 'Breakfast', description: 'Cereals, oats, instant idli/dosa mixes, honey, and jams', image_url: '/categories/breakfast.png', is_active: true },
    { id: 'c1000000-0000-0000-0000-000000000011', name: 'Personal Care', description: 'Bathing soaps, toothpastes, shampoos, hair oils, creams', image_url: '/categories/personal_care.png', is_active: true },
    { id: 'c1000000-0000-0000-0000-000000000012', name: 'Home Care', description: 'Air fresheners, mosquito repellents, sprays, and incense sticks', image_url: '/categories/home_care.png', is_active: true },
    { id: 'c1000000-0000-0000-0000-000000000013', name: 'Cleaning', description: 'Detergent powders, dishwash liquids, toilet & surface cleaners', image_url: '/categories/cleaning.png', is_active: true },
    { id: 'c1000000-0000-0000-0000-000000000014', name: 'Baby Care', description: 'Diapers, gentle baby shampoo, wipes, baby food, and powder', image_url: '/categories/baby_care.png', is_active: true },
    { id: 'c1000000-0000-0000-0000-000000000015', name: 'Bakery', description: 'Fresh bread, pav, burger buns, dry fruit cakes, and rusks', image_url: '/categories/bakery.png', is_active: true },
    { id: 'c1000000-0000-0000-0000-000000000016', name: 'Household', description: 'Batteries, kitchen tissues, aluminum foil, and cleaning cloths', image_url: '/categories/household.png', is_active: true }
  ];

  console.log('1️⃣ Checking existing categories in live DB...');
  const { data: existingCats } = await supabase.from('categories').select('id');
  const existingCatIds = new Set((existingCats || []).map((c: any) => c.id));
  const newCats = allCategories.filter((c) => !existingCatIds.has(c.id));

  if (newCats.length > 0) {
    console.log(`Inserting ${newCats.length} categories...`);
    const { error: catErr } = await supabase.from('categories').insert(newCats);
    if (catErr) {
      console.error('❌ Error seeding categories:', catErr);
    } else {
      console.log('✅ Categories successfully inserted!');
    }
  } else {
    console.log('✅ All categories already present in database.');
  }

  // 2. Parse products from 000003_seed_data.sql
  console.log('2️⃣ Parsing catalog products from migration...');
  const seedSql = fs.readFileSync(path.join(process.cwd(), 'supabase/migrations/20260909000003_seed_data.sql'), 'utf8');
  
  const productSection = seedSql.split('INSERT INTO public.catalog_products')[1]?.split('ON CONFLICT (id) DO UPDATE SET')[0];
  const rowRegex = /\(\s*'(d1000000-[^']+)',\s*'(c1000000-[^']+)',\s*'([^']+)',\s*'([^']+)',\s*'([^']+)',\s*'([^']+)',\s*'([^']+)',\s*'([^']+)',\s*([0-9.]+),\s*(true|false)\s*\)/g;

  const allProducts: any[] = [];
  let match;
  while ((match = rowRegex.exec(productSection || '')) !== null) {
    allProducts.push({
      id: match[1],
      category_id: match[2],
      name: match[3].replace(/''/g, "'"),
      brand: match[4].replace(/''/g, "'"),
      description: match[5].replace(/''/g, "'"),
      unit: match[6],
      pack_size: match[7],
      barcode: match[8],
      suggested_price: parseFloat(match[9]),
      is_active: match[10] === 'true'
    });
  }

  const { data: existingProds } = await supabase.from('catalog_products').select('id');
  const existingProdIds = new Set((existingProds || []).map((p: any) => p.id));
  const newProducts = allProducts.filter((p) => !existingProdIds.has(p.id));

  console.log(`📦 Seeding ${newProducts.length} catalog products...`);
  for (let i = 0; i < newProducts.length; i += 30) {
    const chunk = newProducts.slice(i, i + 30);
    const { error: prodErr } = await supabase.from('catalog_products').insert(chunk);
    if (prodErr) {
      console.error(`❌ Error inserting batch ${Math.floor(i / 30) + 1}:`, prodErr);
    } else {
      console.log(`  ✅ Seeded products ${i + 1} to ${Math.min(i + 30, newProducts.length)}`);
    }
  }

  // 3. Demo Profiles
  console.log('3️⃣ Seeding Demo Profiles...');
  const allProfiles = [
    {
      id: 'a0000000-0000-0000-0000-000000000001',
      auth_user_id: null,
      full_name: 'Rajesh Sharma',
      phone: '+91 98290 12345',
      email: 'rajesh.merchant@multistore.in',
      role: 'merchant' as const,
      avatar_url: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=200&fit=crop'
    },
    {
      id: 'a0000000-0000-0000-0000-000000000002',
      auth_user_id: null,
      full_name: 'Priya Verma',
      phone: '+91 98290 54321',
      email: 'priya.customer@multistore.in',
      role: 'customer' as const,
      avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&fit=crop'
    },
    {
      id: 'a0000000-0000-0000-0000-000000000003',
      auth_user_id: null,
      full_name: 'MultiStore Super Admin',
      phone: '+91 98290 99999',
      email: 'admin@multistore.in',
      role: 'admin' as const,
      avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&fit=crop'
    }
  ];

  const { data: existingProfiles } = await supabase.from('profiles').select('id');
  const existingProfIds = new Set((existingProfiles || []).map((p: any) => p.id));
  const newProfiles = allProfiles.filter((p) => !existingProfIds.has(p.id));

  if (newProfiles.length > 0) {
    const { error: profErr } = await supabase.from('profiles').insert(newProfiles);
    if (profErr) {
      console.error('❌ Error seeding profiles:', profErr);
    } else {
      console.log('✅ Profiles successfully inserted!');
    }
  } else {
    console.log('✅ Profiles already present in database.');
  }

  // 4. Multi-Shop Data (1 Merchant -> Multiple Shops)
  console.log('4️⃣ Seeding Multi-Shop Demo Data...');
  const allShops = [
    {
      id: 'b0000000-0000-0000-0000-000000000001',
      owner_id: 'a0000000-0000-0000-0000-000000000001',
      name: 'Shree Dairy & Fresh Mart',
      description: 'Pure pasteurised milk, daily fresh paneer, dahi, and morning bakery staples',
      category: 'Dairy',
      phone: '+91 98290 12345',
      address: 'Shop 4, Market Complex, Sector 7',
      area: 'Sector 7',
      city: 'Jodhpur',
      state: 'Rajasthan',
      pincode: '342001',
      latitude: 26.2389,
      longitude: 73.0243,
      opening_time: '06:30:00',
      closing_time: '22:00:00',
      is_open: true,
      is_accepting_orders: true,
      logo_url: '/shops/shree-dairy-logo.png',
      cover_image_url: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=800&fit=crop'
    },
    {
      id: 'b0000000-0000-0000-0000-000000000002',
      owner_id: 'a0000000-0000-0000-0000-000000000001',
      name: 'Mahesh Kirana & Super Market',
      description: 'Complete range of daily groceries, pulses, spices, edible oils, and personal care',
      category: 'Kirana',
      phone: '+91 98290 67890',
      address: 'Corner Plot 12, Main Bazaar Road, Shastri Nagar',
      area: 'Shastri Nagar',
      city: 'Jodhpur',
      state: 'Rajasthan',
      pincode: '342003',
      latitude: 26.2718,
      longitude: 73.0189,
      opening_time: '07:30:00',
      closing_time: '22:30:00',
      is_open: true,
      is_accepting_orders: true,
      logo_url: '/shops/mahesh-kirana-logo.png',
      cover_image_url: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800&fit=crop'
    }
  ];

  const { data: existingShops } = await supabase.from('shops').select('id');
  const existingShopIds = new Set((existingShops || []).map((s: any) => s.id));
  const newShops = allShops.filter((s) => !existingShopIds.has(s.id));

  if (newShops.length > 0) {
    const { error: shopErr } = await supabase.from('shops').insert(newShops);
    if (shopErr) {
      console.error('❌ Error seeding shops:', shopErr);
    } else {
      console.log('✅ Multi-Shop demo data successfully inserted!');
    }
  } else {
    console.log('✅ Shops already present in database.');
  }

  // 5. Final Verification Count
  console.log('\n🔍 Final Live Database Row Counts:');
  const catCount = await supabase.from('categories').select('*', { count: 'exact', head: true });
  const prodCount = await supabase.from('catalog_products').select('*', { count: 'exact', head: true });
  const profCount = await supabase.from('profiles').select('*', { count: 'exact', head: true });
  const shopCount = await supabase.from('shops').select('*', { count: 'exact', head: true });

  console.log(`  📁 Categories: ${catCount.count}`);
  console.log(`  📦 Catalog Products: ${prodCount.count}`);
  console.log(`  👤 Profiles: ${profCount.count}`);
  console.log(`  🏪 Shops: ${shopCount.count}`);

  console.log('\n🎉 ALL LIVE DATABASE SEEDING COMPLETED SUCCESSFULLY!');
}

seed().catch(console.error);
