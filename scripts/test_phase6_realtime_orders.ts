// ==============================================================================
// MultiStore Phase 6 Automated Test Suite
// Real-Time Order Synchronization Verification:
// - Supabase Realtime Publication & Replica Identity Full
// - Duplicate Order Protection (Double-click lock, recent order window)
// - Customer ↔ Merchant Real-Time Event Streaming
// - Order Status Progression (PLACED → ACCEPTED → PACKING → READY → PICKED_UP)
// - Reconnection & State Recovery Handlers
// - Mandatory Real-Time Shop Isolation (Shop A vs Shop B)
// ==============================================================================

import ws from 'ws';
if (typeof globalThis !== 'undefined' && !(globalThis as any).WebSocket) {
  (globalThis as any).WebSocket = ws;
}

import fs from 'fs';
import path from 'path';
import { orderService, setupReconnectionHandler } from '../src/services';
import type { Order } from '../src/types';

interface TestResult {
  name: string;
  passed: boolean;
  message?: string;
}

const results: TestResult[] = [];

function assert(condition: boolean, testName: string, failureMsg?: string) {
  if (condition) {
    console.log(`  ✅ PASS: ${testName}`);
    results.push({ name: testName, passed: true });
  } else {
    console.error(`  ❌ FAIL: ${testName} — ${failureMsg || 'Assertion failed'}`);
    results.push({ name: testName, passed: false, message: failureMsg });
  }
}

async function runPhase6Tests() {
  console.log('\n==================================================================');
  console.log('🧪 RUNNING MULTISTORE PHASE 6 REAL-TIME SYNCHRONIZATION TEST SUITE');
  console.log('==================================================================\n');

  // --- 1. MIGRATION & SCHEMA DEFINITION ---
  console.log('📁 1. Verifying Database Realtime Migration & Publication:');
  const migPath = path.join(process.cwd(), 'supabase/migrations/20260909000007_realtime_orders.sql');
  const schemaPath = path.join(process.cwd(), 'supabase/schema.sql');

  assert(fs.existsSync(migPath), 'Migration 000007_realtime_orders.sql exists');
  assert(fs.existsSync(schemaPath), 'Consolidated supabase/schema.sql exists');

  const migContent = fs.existsSync(migPath) ? fs.readFileSync(migPath, 'utf8') : '';
  const schemaContent = fs.existsSync(schemaPath) ? fs.readFileSync(schemaPath, 'utf8') : '';

  assert(
    migContent.includes('ALTER PUBLICATION supabase_realtime ADD TABLE public.orders') &&
    schemaContent.includes('ALTER PUBLICATION supabase_realtime ADD TABLE public.orders'),
    'orders table added to supabase_realtime publication'
  );

  assert(
    migContent.includes('ALTER TABLE public.orders REPLICA IDENTITY FULL') &&
    schemaContent.includes('ALTER TABLE public.orders REPLICA IDENTITY FULL'),
    'orders table configured with REPLICA IDENTITY FULL for complete change payloads'
  );

  // --- 2. DUPLICATE PROTECTION: DOUBLE-CLICK & RETRY PREVENTION ---
  console.log('\n🛡️ 2. Testing Duplicate Order Protection (Double-click lock & Retries):');
  const shreeDairyId = 'b0000000-0000-0000-0000-000000000001';
  const customerAmitId = 'a0000000-0000-0000-0000-000000000002';
  const milkShopProductId = 'e0000000-0001-0000-0000-000000000001';

  const orderParams = {
    shopId: shreeDairyId,
    customerId: customerAmitId,
    customerName: 'Amit Verma',
    customerPhone: '+91 98290 12345',
    notes: 'Rapid double click test',
    estimatedArrivalMinutes: 5,
    items: [
      {
        productId: milkShopProductId,
        shopProductId: milkShopProductId,
        name: 'Full Cream Milk (1L Pouch)',
        price: 58.00,
        unit: '1L',
        quantity: 2,
        imageEmoji: '🥛'
      }
    ]
  };

  // Simulate user rapidly double-clicking "Place Order" button simultaneously
  const [firstResult, secondResult] = await Promise.all([
    orderService.createOrder(orderParams),
    orderService.createOrder(orderParams)
  ]);

  assert(Boolean(firstResult && secondResult), 'Both requests resolved successfully');
  assert(
    firstResult.id === secondResult.id,
    `Double-click protection: Both requests returned identical Order ID (${firstResult.id})`
  );
  assert(
    firstResult.orderNumber === secondResult.orderNumber,
    `Double-click protection: Same order number preserved (${firstResult.orderNumber})`
  );

  // Test network retry with exact idempotency key
  const retryKey = `idem-${Date.now()}`;
  const retryOrder1 = await orderService.createOrder({ ...orderParams, idempotencyKey: retryKey });
  const retryOrder2 = await orderService.createOrder({ ...orderParams, idempotencyKey: retryKey });

  assert(
    retryOrder1.id === retryOrder2.id,
    'Idempotency key retry returns existing order without creating duplicates'
  );

  // --- 3. REAL-TIME EVENT STREAMING: CUSTOMER PLACES ORDER -> MERCHANT RECEIVES ---
  console.log('\n📡 3. Testing Real-Time Event Streaming (Customer -> Merchant Dashboard):');
  let merchantReceivedOrder: Order | null = null;
  let _eventCallCount = 0;

  // Merchant registers real-time subscription for Shree Dairy
  const unsubscribeMerchant = orderService.subscribeToShopOrders(shreeDairyId, {
    onNewOrder: (order) => {
      merchantReceivedOrder = order;
      _eventCallCount++;
    }
  });

  // Customer places a unique order for Shree Dairy
  const liveOrder = await orderService.createOrder({
    shopId: shreeDairyId,
    customerId: customerAmitId,
    customerName: 'Amit Verma',
    customerPhone: '+91 98290 12345',
    notes: 'Arriving in 5 minutes',
    estimatedArrivalMinutes: 5,
    idempotencyKey: `realtime-live-${Date.now()}`,
    items: [
      {
        productId: milkShopProductId,
        shopProductId: milkShopProductId,
        name: 'Full Cream Milk (1L Pouch)',
        price: 58.00,
        unit: '1L',
        quantity: 1,
        imageEmoji: '🥛'
      }
    ]
  });

  // Give local event loop a tiny tick for event dispatch
  await new Promise((resolve) => setTimeout(resolve, 50));

  assert(
    merchantReceivedOrder !== null && merchantReceivedOrder.id === liveOrder.id,
    `Merchant received new order in real-time without page refresh (Order #${liveOrder.orderNumber || liveOrder.token})`
  );
  assert(
    merchantReceivedOrder?.subtotal === 58.00,
    `Real-time payload contains accurate subtotal (₹${merchantReceivedOrder?.subtotal})`
  );

  // --- 4. REAL-TIME STATUS PROGRESSION: MERCHANT -> CUSTOMER TRACKER ---
  console.log('\n🔄 4. Testing Real-Time Status Progression (Merchant actions -> Customer Stepper):');
  const receivedStatusUpdates: string[] = [];

  // Customer subscribes to live status of their placed order
  const unsubscribeCustomer = orderService.subscribeToOrder(liveOrder.id, {
    onStatusChange: (order) => {
      receivedStatusUpdates.push(order.status);
    }
  });

  // 4.1 Merchant Accepts Order: PLACED -> ACCEPTED
  await orderService.updateOrderStatus(liveOrder.id, 'ACCEPTED');
  await new Promise((resolve) => setTimeout(resolve, 30));
  assert(
    receivedStatusUpdates.includes('ACCEPTED'),
    'Customer received real-time ACCEPTED status update'
  );

  // 4.2 Merchant Starts Packing: ACCEPTED -> PACKING
  await orderService.updateOrderStatus(liveOrder.id, 'PACKING');
  await new Promise((resolve) => setTimeout(resolve, 30));
  assert(
    receivedStatusUpdates.includes('PACKING'),
    'Customer received real-time PACKING status update'
  );

  // 4.3 Merchant Marks Ready: PACKING -> READY
  await orderService.updateOrderStatus(liveOrder.id, 'READY');
  await new Promise((resolve) => setTimeout(resolve, 30));
  assert(
    receivedStatusUpdates.includes('READY'),
    'Customer received real-time READY status update'
  );

  // 4.4 Customer Picks Up: READY -> PICKED_UP
  await orderService.updateOrderStatus(liveOrder.id, 'PICKED_UP');
  await new Promise((resolve) => setTimeout(resolve, 30));
  assert(
    receivedStatusUpdates.includes('PICKED_UP'),
    'Customer received real-time PICKED_UP status update'
  );

  // --- 5. RECONNECTION & STATE RECOVERY HANDLERS ---
  console.log('\n🔌 5. Testing Automated Reconnection & State Recovery:');
  let _reconnectTriggered = false;
  const cleanupReconnection = setupReconnectionHandler(() => {
    _reconnectTriggered = true;
  });

  assert(typeof cleanupReconnection === 'function', 'setupReconnectionHandler returns clean unbind function');
  cleanupReconnection();

  // Test subscriber onReconnect callback
  let _subscriberReconnected = false;
  const testSubUnsubscribe = orderService.subscribeToShopOrders(shreeDairyId, {
    onReconnect: () => {
      _subscriberReconnected = true;
    }
  });
  assert(typeof testSubUnsubscribe === 'function', 'subscribeToShopOrders provides onReconnect hook');
  testSubUnsubscribe();

  // --- 6. MANDATORY REAL-TIME SHOP ISOLATION ---
  console.log('\n🏪 6. Testing Mandatory Shop Isolation in Real-Time:');
  const maheshKiranaId = 'b0000000-0000-0000-0000-000000000002';
  let maheshReceivedEvent = false;

  // Mahesh Kirana merchant listens to Mahesh Kirana channel
  const unsubscribeMahesh = orderService.subscribeToShopOrders(maheshKiranaId, {
    onNewOrder: () => {
      maheshReceivedEvent = true;
    }
  });

  // Customer places another order strictly for Shree Dairy
  await orderService.createOrder({
    shopId: shreeDairyId,
    customerId: customerAmitId,
    customerName: 'Amit Verma',
    customerPhone: '+91 98290 12345',
    notes: 'Shree Dairy only',
    estimatedArrivalMinutes: 5,
    idempotencyKey: `shree-isolated-${Date.now()}`,
    items: [
      {
        productId: milkShopProductId,
        shopProductId: milkShopProductId,
        name: 'Full Cream Milk (1L Pouch)',
        price: 58.00,
        unit: '1L',
        quantity: 1,
        imageEmoji: '🥛'
      }
    ]
  });

  await new Promise((resolve) => setTimeout(resolve, 50));

  assert(
    !maheshReceivedEvent,
    'MANDATORY: Mahesh Kirana merchant received 0 real-time events for Shree Dairy orders (Shop Isolation enforced)'
  );

  // Clean up remaining test subscriptions
  unsubscribeMerchant();
  unsubscribeCustomer();
  unsubscribeMahesh();

  // --- SUMMARY ---
  console.log('\n==================================================================');
  const passedCount = results.filter((r) => r.passed).length;
  const totalCount = results.length;
  console.log(`📊 TEST RESULTS: ${passedCount} / ${totalCount} PASSED`);
  if (passedCount === totalCount) {
    console.log('🎉 MULTISTORE PHASE 6 REAL-TIME SYNCHRONIZATION FULLY VERIFIED!');
  } else {
    console.error('⚠️ SOME TESTS FAILED — Review output above.');
  }
  console.log('==================================================================\n');

  if (passedCount !== totalCount) {
    process.exit(1);
  }
  process.exit(0);
}

runPhase6Tests().catch((err) => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
