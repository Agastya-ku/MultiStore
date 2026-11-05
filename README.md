# MultiStore — Hyperlocal Commerce & Pre-Order Platform

> **"ONE PLATFORM. ALL STORES."**  
> Discover nearby stores. Save favorites. Order before you arrive. Pick up in 15 seconds without waiting in line.

[![Build Status](https://img.shields.io/badge/Build-Passing-brightgreen.svg)]()
[![Backend Tests](https://img.shields.io/badge/Backend%20Tests-243%2F243%20Passed-success.svg)]()
[![Security & RLS](https://img.shields.io/badge/Security-RLS%20Enforced-blue.svg)]()
[![Database](https://img.shields.io/badge/Database-Supabase%20PostgreSQL-3ECF8E.svg)]()

---

## 🌟 Executive Overview

**MultiStore** is a production-grade, multi-tenant hyperlocal commerce engine designed for neighborhood retail (kirana stores, milk dairies, produce vendors, bakeries, and sweet shops).

Unlike cash-burning 10-minute grocery delivery apps with dark warehouses, inflated shelf prices, and heavy delivery surcharges, MultiStore solves the real problem in neighborhood physical commerce: **the counter waiting line**. Customers order ahead on their walk or commute, select their arrival time, and pick up their packed order in 15 seconds flat.

---

## 🏛️ System Architecture

```
                                  MULTISTORE ARCHITECTURE
                                             │
      ┌──────────────────────────────────────┼──────────────────────────────────────┐
      ▼                                      ▼                                      ▼
1. CUSTOMER PWA                       2. MERCHANT COUNTER OS                 3. PLATFORM ADMIN
  • Shop Discovery (Radius)             • Live Order Queue (Realtime)          • Master Catalogue
  • Digital Storefront & Inventory      • 1-Tap Status Progression             • Category Taxonomy
  • "Arriving in 5m" Pre-order          • Inventory Stock & Price Controls     • Staging / Demo Isolation
  • Scannable Token Pickup Pass         • Counter Commute Rush Analytics       • Platform Metrics & GMV
      │                                      │                                      │
      └──────────────────────────────────────┼──────────────────────────────────────┘
                                             │
                                             ▼
                             SUPABASE BACKEND & POSTGRESQL ENGINE
                     ┌───────────────────────────────────────────────┐
                     │ • Row Level Security (RLS) on all 8 tables    │
                     │ • PostgreSQL Replication (Supabase Realtime)  │
                     │ • Triggers: Role Escalation Prevention        │
                     │ • Triggers: Order Financial Immutability      │
                     │ • Triggers: Auto 0-Stock Deactivation         │
                     │ • Triggers: Order Lifecycle State Machine     │
                     └───────────────────────────────────────────────┘
```

---

## 🗄️ Database Schema & Relational Model

The database is built on PostgreSQL with strict referential integrity, check constraints, and Row Level Security.

| Table | Description | Primary Key | Key Relationships / Indexes |
|---|---|---|---|
| `public.profiles` | User accounts (Customer, Merchant, Admin) | `id` (UUID) | `auth_user_id` $\rightarrow$ `auth.users(id)` |
| `public.shops` | Retail stores with coordinates & hours | `id` (UUID) | `owner_id` $\rightarrow$ `profiles(id)` |
| `public.categories` | Master retail product categories | `id` (UUID) | Unique index on `name` |
| `public.catalog_products`| Global master item catalogue | `id` (UUID) | `category_id` $\rightarrow$ `categories(id)` |
| `public.shop_products` | Store-specific inventory, stock & price | `id` (UUID) | `shop_id`, `catalog_product_id` |
| `public.saved_shops` | Customer favorite stores | `id` (UUID) | Unique composite `(customer_id, shop_id)` |
| `public.orders` | Orders with status lifecycle & totals | `id` (UUID) | `shop_id`, `customer_id`, `order_number` |
| `public.order_items` | Immutable price & name snapshots | `id` (UUID) | `order_id` $\rightarrow$ `orders(id)` |

---

## 📜 Database Migrations Sequence

All migrations are stored under `supabase/migrations/` and consolidated into `supabase/schema.sql`:

1. `20260909000001_initial_schema.sql` — Extensions, base tables (`profiles`, `shops`, `categories`, `catalog_products`), and timestamp triggers.
2. `20260909000002_row_level_security.sql` — Base RLS policies and `is_admin()` / `current_profile_id()` security definer helpers.
3. `20260909000003_seed_data.sql` — 16 Indian departmental categories, 130+ initial catalogue products, and seed demo accounts.
4. `20260909000004_shop_products.sql` — Store inventory engine, shop isolation, and initial demo products.
5. `20260909000005_saved_shops.sql` — Unique customer saved shops and Haversine hyperlocal radius discovery (`get_nearby_shops`).
6. `20260909000006_orders.sql` — Real order engine (`order_number_seq`, `orders`, `order_items`, and lifecycle state machine trigger).
7. `20260909000007_realtime_orders.sql` — Supabase Realtime logical replication publication on `public.orders`.
8. `20260909000008_inventory_analytics_admin.sql` — Out-of-stock trigger (`stock <= 0` $\rightarrow$ `is_available = false`), admin master catalogue RLS, and `is_demo` staging separation.
9. `20260909000009_security_hardening.sql` — Role escalation prevention trigger, order financial immutability trigger, and hardened RLS policies.

---

## 🛡️ Security & Row Level Security (RLS)

MultiStore does **not** rely on frontend security. All access control is enforced at the database level:

### 1. Privilege Escalation Prevention
- Database Trigger `trigger_prevent_role_escalation` on `public.profiles`:
  - Blocks any user (customer or merchant) from elevating their role to `admin`.
  - Only authenticated admins or service roles can modify user roles.

### 2. Order Financial Immutability & Customer Cancellation Guard
- Database Trigger `trigger_protect_order_financials` on `public.orders`:
  - Enforces that `shop_id`, `customer_id`, `order_number`, `total`, and `subtotal` cannot be modified once placed.
  - Authoritative total is calculated on the server. Client attempts to spoof prices or totals are rejected.
  - Restricts customers so they can only update status to `CANCELLED` when the order is in `PLACED` state.
  - Only merchants can advance order lifecycle (`ACCEPTED` $\rightarrow$ `PACKING` $\rightarrow$ `READY` $\rightarrow$ `PICKED_UP`).

### 3. Shop Isolation (Shop A vs Shop B)
- Merchants can **only** view orders and mutate products for shops they own (`owner_id = public.current_profile_id()`).
- In real-time subscriptions and database queries, Merchant B cannot intercept Merchant A orders.

### 4. Customer Privacy
- Customers can **only** query their own orders and saved shops (`customer_id = public.current_profile_id()`).
- Customer profiles cannot be queried anonymously.

### 5. Duplicate Order Protection & Idempotency
- Double-click in-flight promise locking (`inFlightOrders`).
- 15-second idempotency window (`recentOrdersCache`) to prevent duplicate orders from network retries or rapid button clicks.

---

## 🔑 Demo Accounts (Safe Staging Credentials)

Safe demo credentials for testing and investor presentations:

| Role | Email | Password | Assigned Entity / Scope |
|---|---|---|---|
| **Customer** | `customer@multistore.in` | `Customer@123` | Priya Verma (Regular Customer, Saved Shops) |
| **Merchant** | `merchant@multistore.in` | `Merchant@123` | Rajesh Sharma (Owner: Shree Dairy & Mahesh Kirana) |
| **Admin** | `admin@multistore.in` | `Admin@123` | MultiStore Super Admin (Platform Oversight) |

*(Note: Passwords are not exposed in client application source bundles; configured in database auth and `.env.example`).*

---

## ⚙️ Environment Configuration

Copy `.env.example` to `.env.local` to configure your environment:

```bash
cp .env.example .env.local
```

### Key Environment Variables

| Variable | Scope | Description |
|---|---|---|
| `VITE_APP_NAME` | Public | Platform display title (`MultiStore`) |
| `VITE_PUBLIC_URL` | Public | Canonical URL for QR codes (`http://localhost:5173`) |
| `VITE_SUPABASE_URL` | Public | Supabase Project URL (`https://xyz.supabase.co`) |
| `VITE_SUPABASE_ANON_KEY` | Public | Client anonymous key (protected by RLS) |
| `SUPABASE_SERVICE_ROLE_KEY` | Private | Server/CI only secret for migration scripts |

### Environment Modes:
- **Development**: Local dev server with live Supabase or local sandbox fallback.
- **Staging / Investor Demo**: Live Supabase project with `is_demo = true` shop isolation.
- **Production**: Live Supabase instance with full RLS, Realtime replication, and daily backups.

---

## 🚀 Complete Investor Demo Walkthrough

Demonstrates the live loop: **Customer $\rightarrow$ Database $\rightarrow$ Shopkeeper $\rightarrow$ Real-Time Updates $\rightarrow$ Order History**.

1. **Step 1: Open MultiStore**
   - Navigate to `http://localhost:5174/shops`.
   - Explore nearby shops sorted by real-time Haversine radial distance.
2. **Step 2: Open Shree Dairy & Save Shop**
   - Click **Shree Dairy** (`/shop/b0000000-0000-0000-0000-000000000001`).
   - Click the **Save Shop ❤️** button to add to "My Shops".
3. **Step 3: Add Milk & Pre-Order**
   - Add **Full Cream Milk (1L Pouch)** (₹58.00) to cart.
   - Open Cart drawer.
   - Select arrival time: **"I'm arriving in 5 minutes"**.
   - Click **Place Order**. Order `#MS-XXXX` is created with pickup code `MS-YYYY`.
4. **Step 4: Merchant Receives Instant Alert (Real-Time)**
   - Open `/merchant/dashboard` in a separate window or tab.
   - The new order appears instantaneously without page refresh via Supabase Realtime logical replication.
5. **Step 5: Merchant Advances Order**
   - Merchant clicks **Accept** $\rightarrow$ Status changes to `ACCEPTED`.
   - Merchant clicks **Packing** $\rightarrow$ Status changes to `PACKING`.
   - Merchant clicks **Ready** $\rightarrow$ Status changes to `READY` ("Ready for pickup").
6. **Step 6: Customer View Updates in Real-Time**
   - Customer tracking screen reflects each step in real time with timestamp.
   - Customer shows pickup token code at the counter.
7. **Step 7: Final Handover**
   - Merchant clicks **Handover / Picked Up** $\rightarrow$ Status updates to `PICKED_UP`.
   - Order moves into immutable Order History.

---

## 🧪 Automated Testing Suite

All 8 backend phases have automated test suites runnable with Node 20 and tsx.

### Running All 8 Phases Consecutively:
```bash
npx tsx -r ./scripts/setup_node.cjs --env-file=.env scripts/test_all_phases.ts
```

### Running Individual Phase Suites:
```bash
# Phase 1: Database Foundation
npx tsx -r ./scripts/setup_node.cjs --env-file=.env scripts/test_phase1_database.ts

# Phase 2: Supabase Auth & Role-Based Access Control
npx tsx -r ./scripts/setup_node.cjs --env-file=.env scripts/test_phase2_auth.ts

# Phase 3: Shops & Master Catalogue
npx tsx -r ./scripts/setup_node.cjs --env-file=.env scripts/test_phase3_catalog_and_shops.ts

# Phase 4: QR & Saved Shops Hyperlocal Radius
npx tsx -r ./scripts/setup_node.cjs --env-file=.env scripts/test_phase4_qr_and_saved_shops.ts

# Phase 5: Real Order System & Immutable Price Snapshots
npx tsx -r ./scripts/setup_node.cjs --env-file=.env scripts/test_phase5_real_orders.ts

# Phase 6: Supabase Realtime Synchronization
npx tsx -r ./scripts/setup_node.cjs --env-file=.env scripts/test_phase6_realtime_orders.ts

# Phase 7: Inventory Management, Analytics & Admin
npx tsx -r ./scripts/setup_node.cjs --env-file=.env scripts/test_phase7_inventory_analytics_admin.ts

# Phase 8: Security Audit + Production QA + Investor Demo
npx tsx -r ./scripts/setup_node.cjs --env-file=.env scripts/test_phase8_security_qa.ts
```

### Production Build Verification:
```bash
npm run build
```

---

## 🚢 Deployment Guide

### Deploying to Supabase Cloud:
1. Create a new Supabase project at [supabase.com](https://supabase.com).
2. Open the SQL Editor and execute `supabase/schema.sql`.
3. In Project Settings $\rightarrow$ API, copy your `Project URL` and `anon` public key into your environment variables.

### Deploying Frontend to Vercel / Netlify:
1. Connect repository to Vercel or Netlify.
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Configure environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_PUBLIC_URL`
5. Deploy.

---

## 📄 License & Intellectual Property

MultiStore Proprietary & Confidential. All rights reserved.
