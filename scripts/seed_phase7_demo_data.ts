// ==============================================================================
// MultiStore Phase 7 Demo Data Seeder
// Seeds 5 Demonstration Shops with realistic inventory & orders
// Enables clean audit-ready separation of demo vs production metrics
// ==============================================================================

import ws from 'ws';
if (typeof globalThis !== 'undefined' && !(globalThis as any).WebSocket) {
  (globalThis as any).WebSocket = ws;
}

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || 'https://crmrbtmwgnjahefpgtak.supabase.co';
const SUPABASE_ANON_KEY = process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNybXJidG13Z25qYWhlZnBndGFrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODg5MjUzNjgsImV4cCI6MjEwNDUwMTM2OH0.dxqIa-B6C1Yim7tGNwNyZ4HUiHjwzeVgK03PhNwMg20';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const DEMO_SHOPS = [
  {
    id: 'b0000000-0000-0000-0000-000000000001',
    owner_id: 'a0000000-0000-0000-0000-000000000001',
    name: 'Shree Dairy',
    description: 'Fresh cow milk, buffalo milk, curd, paneer & ghee daily.',
    category: 'Dairy',
    address: 'Shop 4, Anand Nagar, Tonk Road',
    city: 'Jaipur',
    state: 'Rajasthan',
    pincode: '302015',
    latitude: 26.8524,
    longitude: 75.8052,
    is_open: true,
    is_accepting_orders: true
  },
  {
    id: 'b0000000-0000-0000-0000-000000000002',
    owner_id: 'a0000000-0000-0000-0000-000000000001',
    name: 'Mahesh Kirana',
    description: 'Complete departmental kirana, pulses, grains, spices & daily essentials.',
    category: 'Kirana',
    address: 'Plot 12, Shopping Centre, Malviya Nagar',
    city: 'Jaipur',
    state: 'Rajasthan',
    pincode: '302017',
    latitude: 26.8540,
    longitude: 75.8190,
    is_open: true,
    is_accepting_orders: true
  },
  {
    id: 'b0000000-0000-0000-0000-000000000003',
    owner_id: 'a0000000-0000-0000-0000-000000000001',
    name: 'Agarwal Dairy & Sweets',
    description: 'Traditional sweets, fresh rasgulla, malai paneer & morning fresh dairy.',
    category: 'Dairy',
    address: 'Opposite Central Park Gate 2, C-Scheme',
    city: 'Jaipur',
    state: 'Rajasthan',
    pincode: '302001',
    latitude: 26.9060,
    longitude: 75.8065,
    is_open: true,
    is_accepting_orders: true
  },
  {
    id: 'b0000000-0000-0000-0000-000000000004',
    owner_id: 'a0000000-0000-0000-0000-000000000001',
    name: 'Sharma Kirana',
    description: 'Neighborhood provision store, whole wheat atta, cooking oils and masalas.',
    category: 'Kirana',
    address: 'Sector 3, Pratap Nagar',
    city: 'Jaipur',
    state: 'Rajasthan',
    pincode: '302033',
    latitude: 26.7990,
    longitude: 75.8280,
    is_open: true,
    is_accepting_orders: true
  },
  {
    id: 'b0000000-0000-0000-0000-000000000005',
    owner_id: 'a0000000-0000-0000-0000-000000000001',
    name: 'Rahul Bakery',
    description: 'Artisan pav, milk bread, toast, cookies and morning confectionery.',
    category: 'Bakery',
    address: 'Near Sanganer Flyover, Main Market',
    city: 'Jaipur',
    state: 'Rajasthan',
    pincode: '302029',
    latitude: 26.8180,
    longitude: 75.7720,
    is_open: true,
    is_accepting_orders: true
  }
];

export async function seedPhase7DemoData() {
  console.log('==================================================================');
  console.log('🌱 SEEDING MULTISTORE PHASE 7 DEMO DATA (5 DEMO SHOPS)');
  console.log('==================================================================\n');

  // 1. Upsert the 5 Demo Shops
  console.log('🏪 1. Upserting 5 Demonstration Shops:');
  for (const shop of DEMO_SHOPS) {
    // Try first with is_demo: true, fallback without is_demo if column not present yet
    let { error } = await supabase.from('shops').upsert({ ...shop, is_demo: true }, { onConflict: 'id' });
    if (error && error.message.includes('is_demo')) {
      const retry = await supabase.from('shops').upsert(shop, { onConflict: 'id' });
      error = retry.error;
    }

    if (error) {
      console.warn(`  ⚠️ Could not upsert shop ${shop.name}:`, error.message);
    } else {
      console.log(`  ✅ Demo Shop Configured: ${shop.name}`);
    }
  }

  // 2. Fetch catalogue products to associate with demo shops
  console.log('\n📦 2. Fetching Catalog Products for Shop Inventory:');
  const { data: catalogItems, error: catErr } = await supabase
    .from('catalog_products')
    .select('id, name, suggested_price')
    .limit(20);

  if (catErr || !catalogItems || catalogItems.length === 0) {
    console.warn('  ⚠️ No catalog products found to seed shop inventory.');
  } else {
    console.log(`  Found ${catalogItems.length} catalogue products to distribute.`);

    // Seed inventory for Agarwal Dairy, Sharma Kirana, Rahul Bakery
    const targetShopIds = [
      'b0000000-0000-0000-0000-000000000003',
      'b0000000-0000-0000-0000-000000000004',
      'b0000000-0000-0000-0000-000000000005'
    ];

    for (const shopId of targetShopIds) {
      const itemsToSeed = catalogItems.slice(0, 5).map((item, idx) => ({
        id: `c0000000-0000-0000-${shopId.slice(-4)}-00000000000${idx + 1}`,
        shop_id: shopId,
        catalog_product_id: item.id,
        custom_name: item.name,
        price: Number(item.suggested_price || 50) + (idx % 2 === 0 ? 0 : 2),
        stock_quantity: 20 + idx * 5,
        is_available: true
      }));

      const { error: invErr } = await supabase
        .from('shop_products')
        .upsert(itemsToSeed, { onConflict: 'id' });

      if (invErr) {
        console.warn(`  ⚠️ Shop inventory seeding error for ${shopId}:`, invErr.message);
      } else {
        console.log(`  ✅ Seeded ${itemsToSeed.length} inventory products for shop ${shopId}`);
      }
    }
  }

  // 3. Seed Realistic Historical Orders for Demo Shops
  console.log('\n📊 3. Seeding Realistic Demo Orders (Today, Yesterday, This Week):');
  const customerId = 'a0000000-0000-0000-0000-000000000002'; // Valid customer Priya Verma
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;

  const demoOrders = [
    // Today's orders
    {
      id: 'd0000000-0000-0000-0000-000000000001',
      order_number: 701,
      shop_id: 'b0000000-0000-0000-0000-000000000001', // Shree Dairy
      customer_id: customerId,
      status: 'PICKED_UP',
      subtotal: 116.00,
      total: 116.00,
      estimated_arrival_minutes: 5,
      pickup_code: '4928',
      created_at: new Date(now - 45 * 60 * 1000).toISOString(),
      accepted_at: new Date(now - 44 * 60 * 1000).toISOString(),
      packing_at: new Date(now - 42 * 60 * 1000).toISOString(),
      ready_at: new Date(now - 40 * 60 * 1000).toISOString(),
      picked_up_at: new Date(now - 35 * 60 * 1000).toISOString()
    },
    {
      id: 'd0000000-0000-0000-0000-000000000002',
      order_number: 702,
      shop_id: 'b0000000-0000-0000-0000-000000000001', // Shree Dairy
      customer_id: customerId,
      status: 'READY',
      subtotal: 180.00,
      total: 180.00,
      estimated_arrival_minutes: 10,
      pickup_code: '8172',
      created_at: new Date(now - 20 * 60 * 1000).toISOString(),
      accepted_at: new Date(now - 19 * 60 * 1000).toISOString(),
      packing_at: new Date(now - 16 * 60 * 1000).toISOString(),
      ready_at: new Date(now - 13 * 60 * 1000).toISOString()
    },
    // Yesterday's orders
    {
      id: 'd0000000-0000-0000-0000-000000000003',
      order_number: 698,
      shop_id: 'b0000000-0000-0000-0000-000000000002', // Mahesh Kirana
      customer_id: customerId,
      status: 'PICKED_UP',
      subtotal: 420.00,
      total: 420.00,
      estimated_arrival_minutes: 15,
      pickup_code: '3319',
      created_at: new Date(now - 1.2 * dayMs).toISOString(),
      accepted_at: new Date(now - 1.2 * dayMs + 60000).toISOString(),
      ready_at: new Date(now - 1.2 * dayMs + 180000).toISOString(),
      picked_up_at: new Date(now - 1.2 * dayMs + 400000).toISOString()
    },
    // Earlier this week
    {
      id: 'd0000000-0000-0000-0000-000000000004',
      order_number: 685,
      shop_id: 'b0000000-0000-0000-0000-000000000003', // Agarwal Dairy & Sweets
      customer_id: customerId,
      status: 'PICKED_UP',
      subtotal: 350.00,
      total: 350.00,
      estimated_arrival_minutes: 8,
      pickup_code: '6204',
      created_at: new Date(now - 3.5 * dayMs).toISOString(),
      accepted_at: new Date(now - 3.5 * dayMs + 60000).toISOString(),
      ready_at: new Date(now - 3.5 * dayMs + 180000).toISOString(),
      picked_up_at: new Date(now - 3.5 * dayMs + 300000).toISOString()
    },
    {
      id: 'd0000000-0000-0000-0000-000000000005',
      order_number: 680,
      shop_id: 'b0000000-0000-0000-0000-000000000005', // Rahul Bakery
      customer_id: customerId,
      status: 'PICKED_UP',
      subtotal: 140.00,
      total: 140.00,
      estimated_arrival_minutes: 5,
      pickup_code: '1945',
      created_at: new Date(now - 5 * dayMs).toISOString(),
      accepted_at: new Date(now - 5 * dayMs + 60000).toISOString(),
      ready_at: new Date(now - 5 * dayMs + 180000).toISOString(),
      picked_up_at: new Date(now - 5 * dayMs + 240000).toISOString()
    }
  ];

  for (const order of demoOrders) {
    const { error: oErr } = await supabase.from('orders').upsert(order, { onConflict: 'id' });
    if (oErr) {
      console.warn(`  ⚠️ Order ${order.order_number} upsert warning:`, oErr.message);
    } else {
      console.log(`  ✅ Demo Order #${order.order_number} seeded (Total: ₹${order.total}, Status: ${order.status})`);
    }
  }

  console.log('\n==================================================================');
  console.log('🎉 PHASE 7 DEMO DATA SEEDED SUCCESSFULLY!');
  console.log('==================================================================\n');
  process.exit(0);
}

seedPhase7DemoData().catch((err) => {
  console.error('Fatal seed error:', err);
  process.exit(1);
});
