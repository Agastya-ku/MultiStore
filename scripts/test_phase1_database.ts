// ==============================================================================
// MultiStore Phase 1: Database Foundation Verification Suite
// ==============================================================================

import fs from 'fs';
import path from 'path';
import { isSupabaseConfigured } from '../src/lib/supabase/client';
import { authService, shopService, catalogService, categoryService } from '../src/services';

const ROOT_DIR = process.cwd();
let testsPassed = 0;
let testsFailed = 0;

function assert(condition: boolean, message: string) {
  if (condition) {
    console.log(`  ✅ PASS: ${message}`);
    testsPassed++;
  } else {
    console.error(`  ❌ FAIL: ${message}`);
    testsFailed++;
  }
}

console.log('\n==================================================================');
console.log('🧪 RUNNING MULTISTORE PHASE 1 DATABASE FOUNDATION TEST SUITE');
console.log('==================================================================\n');

// ------------------------------------------------------------------------------
// Test 1: Migration Files Existence & Integrity
// ------------------------------------------------------------------------------
console.log('📂 1. Verifying Database Migration Files:');
const migrationDir = path.join(ROOT_DIR, 'supabase', 'migrations');
const schemaFile = path.join(ROOT_DIR, 'supabase', 'schema.sql');

assert(fs.existsSync(migrationDir), 'supabase/migrations directory exists');
assert(fs.existsSync(schemaFile), 'supabase/schema.sql consolidated script exists');

const m1 = path.join(migrationDir, '20260909000001_initial_schema.sql');
const m2 = path.join(migrationDir, '20260909000002_row_level_security.sql');
const m3 = path.join(migrationDir, '20260909000003_seed_data.sql');

assert(fs.existsSync(m1), 'Migration 000001_initial_schema.sql exists');
assert(fs.existsSync(m2), 'Migration 000002_row_level_security.sql exists');
assert(fs.existsSync(m3), 'Migration 000003_seed_data.sql exists');

// ------------------------------------------------------------------------------
// Test 2: Schema & Tables Verification
// ------------------------------------------------------------------------------
console.log('\n🏛️ 2. Verifying Table Definitions & Schema Constraints:');
const m1Content = fs.readFileSync(m1, 'utf8');

// profiles
assert(m1Content.includes('CREATE TABLE IF NOT EXISTS profiles'), 'profiles table defined');
assert(m1Content.includes('auth_user_id UUID UNIQUE REFERENCES auth.users(id)'), 'profiles references auth.users(id)');
assert(m1Content.includes("CHECK (role IN ('customer', 'merchant', 'admin'))"), 'profiles role check constraint valid');

// shops
assert(m1Content.includes('CREATE TABLE IF NOT EXISTS shops'), 'shops table defined');
assert(m1Content.includes('owner_id UUID NOT NULL REFERENCES profiles(id)'), 'shops references profiles(id)');
assert(!m1Content.includes('owner_id UUID UNIQUE REFERENCES'), 'shops.owner_id is NOT unique (allows 1 merchant -> multiple shops)');

// categories
assert(m1Content.includes('CREATE TABLE IF NOT EXISTS categories'), 'categories table defined');
assert(m1Content.includes('name TEXT NOT NULL UNIQUE'), 'categories name is unique');

// catalog_products
assert(m1Content.includes('CREATE TABLE IF NOT EXISTS catalog_products'), 'catalog_products table defined');
assert(m1Content.includes('category_id UUID NOT NULL REFERENCES categories(id)'), 'catalog_products references categories(id)');
assert(m1Content.includes('barcode TEXT'), 'catalog_products has barcode field');
assert(m1Content.includes('suggested_price NUMERIC(10, 2)'), 'catalog_products has suggested_price field');

// ------------------------------------------------------------------------------
// Test 3: Row Level Security (RLS) Policies
// ------------------------------------------------------------------------------
console.log('\n🔒 3. Verifying Row Level Security (RLS) Policies:');
const m2Content = fs.readFileSync(m2, 'utf8');

assert(m2Content.includes('ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;'), 'RLS enabled on profiles');
assert(m2Content.includes('ALTER TABLE public.shops ENABLE ROW LEVEL SECURITY;'), 'RLS enabled on shops');
assert(m2Content.includes('ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;'), 'RLS enabled on categories');
assert(m2Content.includes('ALTER TABLE public.catalog_products ENABLE ROW LEVEL SECURITY;'), 'RLS enabled on catalog_products');

assert(m2Content.includes('shops_select_public_or_owner'), 'shops public discovery and owner read policy defined');
assert(m2Content.includes('shops_insert_merchant'), 'shops merchant insert policy defined');
assert(m2Content.includes('shops_update_owner'), 'shops merchant update policy defined');
assert(m2Content.includes('is_admin()'), 'is_admin() security helper function defined');

// ------------------------------------------------------------------------------
// Test 4: Seed Data Counts & Quality
// ------------------------------------------------------------------------------
console.log('\n🌾 4. Verifying Seed Data Counts:');
const m3Content = fs.readFileSync(m3, 'utf8');

// Categories check
const categoryNames = [
  'Dairy', 'Grocery', 'Staples', 'Pulses', 'Spices', 'Oil', 'Beverages', 'Snacks',
  'Biscuits', 'Breakfast', 'Personal Care', 'Home Care', 'Cleaning', 'Baby Care',
  'Bakery', 'Household'
];

let allCategoriesPresent = true;
for (const cat of categoryNames) {
  if (!m3Content.includes(`'${cat}'`)) {
    allCategoriesPresent = false;
    console.error(`Missing category in seed: ${cat}`);
  }
}
assert(allCategoriesPresent, `All 16 specified categories are present in seed migration`);

// Count catalog product entries in seed
const productInsertMatches = m3Content.match(/'d1000000-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}'/g);
const productCount = productInsertMatches ? productInsertMatches.length : 0;
assert(productCount >= 100 && productCount <= 200, `Catalogue product count is in recommended 100-200 range (Actual: ${productCount} items)`);

// Check Multi-Shop Seed: One merchant owns multiple shops
const merchantProfileId = 'a0000000-0000-0000-0000-000000000001';
const shopOccurrences = (m3Content.match(new RegExp(merchantProfileId, 'g')) || []).length;
// Appears in profile definition + 2 shop owner_id references = at least 3 times
assert(shopOccurrences >= 3, `Multi-shop demonstration verified: Merchant ${merchantProfileId} owns multiple shops in seed data`);

// ------------------------------------------------------------------------------
// Test 5: Service Layer Functionality & Graceful Fallback
// ------------------------------------------------------------------------------
console.log('\n⚙️ 5. Verifying Service Layer & Graceful Fallback:');

async function testServices() {
  assert(typeof isSupabaseConfigured === 'function', 'isSupabaseConfigured() is exported and callable');
  const configured = isSupabaseConfigured();
  console.log(`  ℹ️ Live Supabase Project Configured: ${configured}`);

  // Test catalog service methods
  const products = await catalogService.getCatalogProducts(10, 0);
  assert(Array.isArray(products), 'catalogService.getCatalogProducts returns array without throwing');

  const categories = await categoryService.getCategories();
  assert(Array.isArray(categories), 'categoryService.getCategories returns array without throwing');

  const publicShops = await shopService.getPublicShops();
  assert(Array.isArray(publicShops), 'shopService.getPublicShops returns array without throwing');

  const merchantShops = await shopService.getMerchantShops('dummy-owner-id');
  assert(Array.isArray(merchantShops), 'shopService.getMerchantShops returns array without throwing');

  // Test auth service methods
  const profile = await authService.getProfileById('dummy-id');
  assert(profile === null, 'authService.getProfileById handles dummy id cleanly without throwing');

  const currentUser = await authService.getCurrentUser();
  assert(currentUser === null, 'authService.getCurrentUser handles unauthenticated state gracefully');
}

testServices().then(() => {
  console.log('\n==================================================================');
  console.log(`🏁 TEST SUITE COMPLETED: ${testsPassed} passed, ${testsFailed} failed`);
  console.log('==================================================================\n');

  if (testsFailed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}).catch((err) => {
  console.error('Unexpected test failure:', err);
  process.exit(1);
});
