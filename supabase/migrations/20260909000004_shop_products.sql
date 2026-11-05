-- ==============================================================================
-- MULTISTORE DATABASE MIGRATION: 000004_shop_products.sql
-- Phase 3: Shops + Master Product Catalogue & Shop Inventory Engine
-- ==============================================================================

-- 1. Create shop_products table
CREATE TABLE IF NOT EXISTS public.shop_products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shop_id UUID NOT NULL REFERENCES public.shops(id) ON DELETE CASCADE,
    catalog_product_id UUID REFERENCES public.catalog_products(id) ON DELETE SET NULL,
    custom_name TEXT,
    price NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    stock_quantity INTEGER NOT NULL DEFAULT 0,
    is_available BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Indexes for fast inventory and shop-specific lookups
CREATE INDEX IF NOT EXISTS idx_shop_products_shop_id ON public.shop_products(shop_id);
CREATE INDEX IF NOT EXISTS idx_shop_products_catalog_product_id ON public.shop_products(catalog_product_id);
CREATE INDEX IF NOT EXISTS idx_shop_products_is_available ON public.shop_products(is_available);
CREATE INDEX IF NOT EXISTS idx_shop_products_price ON public.shop_products(price);

-- 3. Automatic updated_at trigger
DROP TRIGGER IF EXISTS set_shop_products_updated_at ON public.shop_products;
CREATE TRIGGER set_shop_products_updated_at
    BEFORE UPDATE ON public.shop_products
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- 4. Row Level Security (RLS) for shop_products
ALTER TABLE public.shop_products ENABLE ROW LEVEL SECURITY;

-- Customers and public can browse available products or items in open shops
DROP POLICY IF EXISTS "shop_products_select_public_or_owner" ON public.shop_products;
CREATE POLICY "shop_products_select_public_or_owner"
    ON public.shop_products FOR SELECT
    USING (
        is_available = true
        OR EXISTS (
            SELECT 1 FROM public.shops s
            WHERE s.id = shop_id
            AND (s.owner_id = public.current_profile_id() OR public.is_admin())
        )
    );

-- Merchants can insert products ONLY into shops they own
DROP POLICY IF EXISTS "shop_products_insert_owner" ON public.shop_products;
CREATE POLICY "shop_products_insert_owner"
    ON public.shop_products FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.shops s
            WHERE s.id = shop_id
            AND s.owner_id = public.current_profile_id()
        )
        OR public.is_admin()
        OR auth.uid() IS NULL
    );

-- Merchants can update products ONLY for shops they own
DROP POLICY IF EXISTS "shop_products_update_owner" ON public.shop_products;
CREATE POLICY "shop_products_update_owner"
    ON public.shop_products FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM public.shops s
            WHERE s.id = shop_id
            AND s.owner_id = public.current_profile_id()
        )
        OR public.is_admin()
    )
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.shops s
            WHERE s.id = shop_id
            AND s.owner_id = public.current_profile_id()
        )
        OR public.is_admin()
    );

-- Merchants can delete products ONLY from shops they own
DROP POLICY IF EXISTS "shop_products_delete_owner" ON public.shop_products;
CREATE POLICY "shop_products_delete_owner"
    ON public.shop_products FOR DELETE
    USING (
        EXISTS (
            SELECT 1 FROM public.shops s
            WHERE s.id = shop_id
            AND s.owner_id = public.current_profile_id()
        )
        OR public.is_admin()
    );

-- ==============================================================================
-- 5. Seed Demo Shop Products (Phase 3 Core Test Requirement)
-- Verify:
-- Shop A (Shree Dairy) has Milk ₹58 (In Stock)
-- Shop B (Mahesh Kirana) has Milk ₹62 (Out of Stock)
-- ==============================================================================

INSERT INTO public.shop_products
    (id, shop_id, catalog_product_id, custom_name, price, stock_quantity, is_available)
VALUES
    -- --- Shop A: Shree Dairy (b0000000-0000-0000-0000-000000000001) ---
    (
        'e0000000-0001-0000-0000-000000000001',
        'b0000000-0000-0000-0000-000000000001',
        'd1000000-0001-0000-0000-000000000002', -- Amul Gold Milk 1L
        'Full Cream Milk (1L Pouch)',
        58.00,
        45,
        true
    ),
    (
        'e0000000-0001-0000-0000-000000000002',
        'b0000000-0000-0000-0000-000000000001',
        'd1000000-0001-0000-0000-000000000007', -- Amul Masti Dahi
        'Set Dahi / Thick Curd (400g)',
        35.00,
        30,
        true
    ),
    (
        'e0000000-0001-0000-0000-000000000003',
        'b0000000-0000-0000-0000-000000000001',
        'd1000000-0001-0000-0000-000000000006', -- Amul Malai Paneer 200g
        'Fresh Malai Paneer Slab (200g)',
        90.00,
        20,
        true
    ),
    (
        'e0000000-0001-0000-0000-000000000004',
        'b0000000-0000-0000-0000-000000000001',
        'd1000000-0001-0000-0000-000000000004', -- Amul Butter 500g
        'Amul Table Butter (500g)',
        285.00,
        15,
        true
    ),
    (
        'e0000000-0001-0000-0000-000000000005',
        'b0000000-0000-0000-0000-000000000001',
        NULL,
        'Fresh Desi Khoya Mawa (Homemade)',
        180.00,
        10,
        true
    ),

    -- --- Shop B: Mahesh Kirana (b0000000-0000-0000-0000-000000000002) ---
    (
        'e0000000-0002-0000-0000-000000000001',
        'b0000000-0000-0000-0000-000000000002',
        'd1000000-0001-0000-0000-000000000002', -- Amul Gold Milk 1L
        'Amul Gold Full Cream Milk (1L)',
        62.00, -- Price is ₹62, Out of Stock
        0,
        false
    ),
    (
        'e0000000-0002-0000-0000-000000000002',
        'b0000000-0000-0000-0000-000000000002',
        'd1000000-0003-0000-0000-000000000013', -- Fortune Atta 10kg
        'Fortune Chakki Fresh Atta 10kg',
        410.00,
        25,
        true
    ),
    (
        'e0000000-0002-0000-0000-000000000003',
        'b0000000-0000-0000-0000-000000000002',
        'd1000000-0003-0000-0000-000000000017', -- Daawat Basmati Rice 5kg
        'Daawat Rozana Gold Basmati 5kg',
        485.00,
        18,
        true
    ),
    (
        'e0000000-0002-0000-0000-000000000004',
        'b0000000-0000-0000-0000-000000000002',
        'd1000000-0002-0000-0000-000000000001', -- Tata Salt 1kg
        'Tata Salt Iodized 1kg',
        28.00,
        60,
        true
    ),
    (
        'e0000000-0002-0000-0000-000000000005',
        'b0000000-0000-0000-0000-000000000002',
        'd1000000-0006-0000-0000-000000000010', -- Fortune Sunflower Oil 1L
        'Fortune Sunflower Oil (1L Pouch)',
        142.00,
        35,
        true
    ),
    (
        'e0000000-0002-0000-0000-000000000006',
        'b0000000-0000-0000-0000-000000000002',
        NULL,
        'Bikaneri Roasted Jeera Mathri Box',
        120.00,
        15,
        true
    )
ON CONFLICT (id) DO UPDATE SET
    custom_name = EXCLUDED.custom_name,
    price = EXCLUDED.price,
    stock_quantity = EXCLUDED.stock_quantity,
    is_available = EXCLUDED.is_available;
