-- ==============================================================================
-- MULTISTORE BACKEND — PHASE 1: DATABASE FOUNDATION
-- Consolidated Single-File Production SQL Setup
-- Run this in your Supabase SQL Editor or via supabase db push
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. HELPER FUNCTIONS
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 3. TABLES

-- PROFILES (Customers, Merchants, Admins)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    auth_user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    phone TEXT,
    email TEXT,
    role TEXT NOT NULL CHECK (role IN ('customer', 'merchant', 'admin')) DEFAULT 'customer',
    avatar_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_profiles_auth_user_id ON public.profiles(auth_user_id);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_phone ON public.profiles(phone);

DROP TRIGGER IF EXISTS set_profiles_updated_at ON public.profiles;
CREATE TRIGGER set_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- SHOPS (Multi-Shop: 1 Merchant Profile -> Many Shops)
CREATE TABLE IF NOT EXISTS public.shops (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL,
    phone TEXT,
    address TEXT NOT NULL,
    area TEXT,
    city TEXT NOT NULL DEFAULT 'Jodhpur',
    state TEXT NOT NULL DEFAULT 'Rajasthan',
    pincode TEXT,
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    opening_time TIME,
    closing_time TIME,
    is_open BOOLEAN NOT NULL DEFAULT true,
    is_accepting_orders BOOLEAN NOT NULL DEFAULT true,
    logo_url TEXT,
    cover_image_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_shops_owner_id ON public.shops(owner_id);
CREATE INDEX IF NOT EXISTS idx_shops_category ON public.shops(category);
CREATE INDEX IF NOT EXISTS idx_shops_is_open ON public.shops(is_open);
CREATE INDEX IF NOT EXISTS idx_shops_city ON public.shops(city);

DROP TRIGGER IF EXISTS set_shops_updated_at ON public.shops;
CREATE TRIGGER set_shops_updated_at
    BEFORE UPDATE ON public.shops
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- CATEGORIES (Product master categories)
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    description TEXT,
    image_url TEXT,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_categories_is_active ON public.categories(is_active);
CREATE INDEX IF NOT EXISTS idx_categories_name ON public.categories(name);

DROP TRIGGER IF EXISTS set_categories_updated_at ON public.categories;
CREATE TRIGGER set_categories_updated_at
    BEFORE UPDATE ON public.categories
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- CATALOG_PRODUCTS (Master product catalogue with barcodes and prices)
CREATE TABLE IF NOT EXISTS public.catalog_products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id UUID NOT NULL REFERENCES public.categories(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    brand TEXT NOT NULL,
    description TEXT,
    unit TEXT NOT NULL,
    pack_size TEXT,
    image_url TEXT,
    barcode TEXT,
    suggested_price NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_catalog_products_category_id ON public.catalog_products(category_id);
CREATE INDEX IF NOT EXISTS idx_catalog_products_barcode ON public.catalog_products(barcode);
CREATE INDEX IF NOT EXISTS idx_catalog_products_brand ON public.catalog_products(brand);
CREATE INDEX IF NOT EXISTS idx_catalog_products_is_active ON public.catalog_products(is_active);

DROP TRIGGER IF EXISTS set_catalog_products_updated_at ON public.catalog_products;
CREATE TRIGGER set_catalog_products_updated_at
    BEFORE UPDATE ON public.catalog_products
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- SHOP_PRODUCTS (Shop-specific inventory with independent price, stock & availability)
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

CREATE INDEX IF NOT EXISTS idx_shop_products_shop_id ON public.shop_products(shop_id);
CREATE INDEX IF NOT EXISTS idx_shop_products_catalog_product_id ON public.shop_products(catalog_product_id);
CREATE INDEX IF NOT EXISTS idx_shop_products_is_available ON public.shop_products(is_available);
CREATE INDEX IF NOT EXISTS idx_shop_products_price ON public.shop_products(price);

DROP TRIGGER IF EXISTS set_shop_products_updated_at ON public.shop_products;
CREATE TRIGGER set_shop_products_updated_at
    BEFORE UPDATE ON public.shop_products
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- SAVED_SHOPS (Customer-curated list of local favorite shops with duplicate prevention)
CREATE TABLE IF NOT EXISTS public.saved_shops (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    shop_id UUID NOT NULL REFERENCES public.shops(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_saved_shops_customer_shop UNIQUE (customer_id, shop_id)
);

CREATE INDEX IF NOT EXISTS idx_saved_shops_customer_id ON public.saved_shops(customer_id);
CREATE INDEX IF NOT EXISTS idx_saved_shops_shop_id ON public.saved_shops(shop_id);

-- 4. ROW LEVEL SECURITY (RLS)

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.profiles
        WHERE auth_user_id = auth.uid()
        AND role = 'admin'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.current_profile_id()
RETURNS UUID AS $$
DECLARE
    pid UUID;
BEGIN
    SELECT id INTO pid FROM public.profiles WHERE auth_user_id = auth.uid();
    RETURN pid;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.catalog_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shop_products ENABLE ROW LEVEL SECURITY;

-- Profiles policies
DROP POLICY IF EXISTS "profiles_select_own_or_admin" ON public.profiles;
CREATE POLICY "profiles_select_own_or_admin"
    ON public.profiles FOR SELECT
    USING (
        auth.uid() = auth_user_id
        OR public.is_admin()
        OR role = 'merchant'
    );

DROP POLICY IF EXISTS "profiles_insert_own" ON public.profiles;
CREATE POLICY "profiles_insert_own"
    ON public.profiles FOR INSERT
    WITH CHECK (
        auth.uid() = auth_user_id
        OR auth.uid() IS NULL
    );

DROP POLICY IF EXISTS "profiles_update_own_or_admin" ON public.profiles;
CREATE POLICY "profiles_update_own_or_admin"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = auth_user_id OR public.is_admin())
    WITH CHECK (auth.uid() = auth_user_id OR public.is_admin());

DROP POLICY IF EXISTS "profiles_delete_admin" ON public.profiles;
CREATE POLICY "profiles_delete_admin"
    ON public.profiles FOR DELETE
    USING (public.is_admin());

-- Shops policies
DROP POLICY IF EXISTS "shops_select_public_or_owner" ON public.shops;
CREATE POLICY "shops_select_public_or_owner"
    ON public.shops FOR SELECT
    USING (
        is_open = true
        OR owner_id = public.current_profile_id()
        OR public.is_admin()
    );

DROP POLICY IF EXISTS "shops_insert_merchant" ON public.shops;
CREATE POLICY "shops_insert_merchant"
    ON public.shops FOR INSERT
    WITH CHECK (
        owner_id = public.current_profile_id()
        OR public.is_admin()
        OR auth.uid() IS NULL
    );

DROP POLICY IF EXISTS "shops_update_owner" ON public.shops;
CREATE POLICY "shops_update_owner"
    ON public.shops FOR UPDATE
    USING (owner_id = public.current_profile_id() OR public.is_admin())
    WITH CHECK (owner_id = public.current_profile_id() OR public.is_admin());

DROP POLICY IF EXISTS "shops_delete_owner" ON public.shops;
CREATE POLICY "shops_delete_owner"
    ON public.shops FOR DELETE
    USING (owner_id = public.current_profile_id() OR public.is_admin());

-- Categories policies
DROP POLICY IF EXISTS "categories_select_active" ON public.categories;
CREATE POLICY "categories_select_active"
    ON public.categories FOR SELECT
    USING (is_active = true OR public.is_admin());

DROP POLICY IF EXISTS "categories_insert_admin" ON public.categories;
CREATE POLICY "categories_insert_admin"
    ON public.categories FOR INSERT
    WITH CHECK (public.is_admin() OR auth.uid() IS NULL);

DROP POLICY IF EXISTS "categories_update_admin" ON public.categories;
CREATE POLICY "categories_update_admin"
    ON public.categories FOR UPDATE
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "categories_delete_admin" ON public.categories;
CREATE POLICY "categories_delete_admin"
    ON public.categories FOR DELETE
    USING (public.is_admin());

-- Catalog products policies
DROP POLICY IF EXISTS "catalog_products_select_active" ON public.catalog_products;
CREATE POLICY "catalog_products_select_active"
    ON public.catalog_products FOR SELECT
    USING (is_active = true OR public.is_admin());

DROP POLICY IF EXISTS "catalog_products_insert_admin" ON public.catalog_products;
CREATE POLICY "catalog_products_insert_admin"
    ON public.catalog_products FOR INSERT
    WITH CHECK (public.is_admin() OR auth.uid() IS NULL);

DROP POLICY IF EXISTS "catalog_products_update_admin" ON public.catalog_products;
CREATE POLICY "catalog_products_update_admin"
    ON public.catalog_products FOR UPDATE
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "catalog_products_delete_admin" ON public.catalog_products;
CREATE POLICY "catalog_products_delete_admin"
    ON public.catalog_products FOR DELETE
    USING (public.is_admin());

-- Shop products policies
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

-- Saved shops policies
ALTER TABLE public.saved_shops ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "saved_shops_select_own" ON public.saved_shops;
CREATE POLICY "saved_shops_select_own"
    ON public.saved_shops FOR SELECT
    USING (
        customer_id = public.current_profile_id()
        OR public.is_admin()
    );

DROP POLICY IF EXISTS "saved_shops_insert_own" ON public.saved_shops;
CREATE POLICY "saved_shops_insert_own"
    ON public.saved_shops FOR INSERT
    WITH CHECK (
        customer_id = public.current_profile_id()
        OR public.is_admin()
        OR auth.uid() IS NULL
    );

DROP POLICY IF EXISTS "saved_shops_delete_own" ON public.saved_shops;
CREATE POLICY "saved_shops_delete_own"
    ON public.saved_shops FOR DELETE
    USING (
        customer_id = public.current_profile_id()
        OR public.is_admin()
    );

-- Hyperlocal Discovery Function (Haversine Formula)
CREATE OR REPLACE FUNCTION public.get_nearby_shops(
    user_lat DOUBLE PRECISION,
    user_lng DOUBLE PRECISION,
    radius_km DOUBLE PRECISION DEFAULT 10.0
)
RETURNS TABLE (
    id UUID,
    name TEXT,
    category TEXT,
    address TEXT,
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    distance_km DOUBLE PRECISION
)
LANGUAGE sql
STABLE
AS $$
    SELECT 
        s.id,
        s.name,
        s.category,
        s.address,
        s.latitude,
        s.longitude,
        (6371 * acos(
            least(1.0, greatest(-1.0, 
                cos(radians(user_lat)) * cos(radians(s.latitude)) * cos(radians(s.longitude) - radians(user_lng)) + 
                sin(radians(user_lat)) * sin(radians(s.latitude))
            ))
        )) AS distance_km
    FROM public.shops s
    WHERE s.is_open = true
      AND s.latitude IS NOT NULL
      AND s.longitude IS NOT NULL
      AND (6371 * acos(
            least(1.0, greatest(-1.0, 
                cos(radians(user_lat)) * cos(radians(s.latitude)) * cos(radians(s.longitude) - radians(user_lng)) + 
                sin(radians(user_lat)) * sin(radians(s.latitude))
            ))
        )) <= radius_km
    ORDER BY distance_km ASC;
$$;

-- ==============================================================================
-- 7. PHASE 5: REAL ORDER SYSTEM
-- Tables: orders, order_items
-- Sequence: order_number_seq (MS-1001, MS-1002, ...)
-- Trigger: validate_order_status_transition
-- RLS Policies: Complete Shop Isolation & Customer Privacy
-- ==============================================================================

-- 7.1 Sequence for human-readable order numbers starting at MS-1001
CREATE SEQUENCE IF NOT EXISTS public.order_number_seq START 1001;

-- 7.2 Orders Table
CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_number TEXT UNIQUE NOT NULL DEFAULT ('MS-' || nextval('public.order_number_seq')::TEXT),
    customer_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    shop_id UUID NOT NULL REFERENCES public.shops(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'PLACED' 
        CHECK (status IN ('PLACED', 'ACCEPTED', 'PACKING', 'READY', 'PICKED_UP', 'CANCELLED')),
    subtotal NUMERIC(10, 2) NOT NULL DEFAULT 0.00 CHECK (subtotal >= 0),
    total NUMERIC(10, 2) NOT NULL DEFAULT 0.00 CHECK (total >= 0),
    estimated_arrival_minutes INTEGER DEFAULT 5 CHECK (estimated_arrival_minutes >= 0),
    pickup_code TEXT NOT NULL,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    accepted_at TIMESTAMPTZ,
    packing_at TIMESTAMPTZ,
    ready_at TIMESTAMPTZ,
    picked_up_at TIMESTAMPTZ,
    cancelled_at TIMESTAMPTZ
);

-- 7.3 Order Items Table (Immutable price & product name snapshots)
CREATE TABLE IF NOT EXISTS public.order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
    shop_product_id UUID REFERENCES public.shop_products(id) ON DELETE SET NULL,
    product_name_snapshot TEXT NOT NULL,
    price_snapshot NUMERIC(10, 2) NOT NULL CHECK (price_snapshot >= 0),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    subtotal NUMERIC(10, 2) NOT NULL CHECK (subtotal >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes for query performance
CREATE INDEX IF NOT EXISTS idx_orders_shop_id ON public.orders(shop_id);
CREATE INDEX IF NOT EXISTS idx_orders_customer_id ON public.orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON public.orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON public.order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_shop_product_id ON public.order_items(shop_product_id);

-- 7.4 Status Transition State Machine Trigger Function
CREATE OR REPLACE FUNCTION public.validate_order_status_transition()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.status IS DISTINCT FROM NEW.status THEN
        IF (OLD.status = 'PLACED' AND NEW.status IN ('ACCEPTED', 'CANCELLED')) THEN
            IF NEW.status = 'ACCEPTED' AND NEW.accepted_at IS NULL THEN
                NEW.accepted_at = now();
            ELSIF NEW.status = 'CANCELLED' AND NEW.cancelled_at IS NULL THEN
                NEW.cancelled_at = now();
            END IF;
        ELSIF (OLD.status = 'ACCEPTED' AND NEW.status IN ('PACKING', 'CANCELLED')) THEN
            IF NEW.status = 'PACKING' AND NEW.packing_at IS NULL THEN
                NEW.packing_at = now();
            ELSIF NEW.status = 'CANCELLED' AND NEW.cancelled_at IS NULL THEN
                NEW.cancelled_at = now();
            END IF;
        ELSIF (OLD.status = 'PACKING' AND NEW.status IN ('READY', 'CANCELLED')) THEN
            IF NEW.status = 'READY' AND NEW.ready_at IS NULL THEN
                NEW.ready_at = now();
            ELSIF NEW.status = 'CANCELLED' AND NEW.cancelled_at IS NULL THEN
                NEW.cancelled_at = now();
            END IF;
        ELSIF (OLD.status = 'READY' AND NEW.status = 'PICKED_UP') THEN
            IF NEW.picked_up_at IS NULL THEN
                NEW.picked_up_at = now();
            END IF;
        ELSE
            RAISE EXCEPTION 'Invalid order status transition from % to %', OLD.status, NEW.status;
        END IF;

        NEW.updated_at = now();
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_validate_order_status_transition ON public.orders;
CREATE TRIGGER trigger_validate_order_status_transition
    BEFORE UPDATE OF status ON public.orders
    FOR EACH ROW
    EXECUTE FUNCTION public.validate_order_status_transition();

-- 7.5 Row Level Security (RLS) - Mandatory Shop Isolation & Customer Privacy
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- Orders SELECT: Isolated by Shop Owner and Customer ID
DROP POLICY IF EXISTS "orders_select_isolated" ON public.orders;
CREATE POLICY "orders_select_isolated"
    ON public.orders FOR SELECT
    USING (
        customer_id = public.current_profile_id()
        OR EXISTS (
            SELECT 1 FROM public.shops s
            WHERE s.id = orders.shop_id
            AND s.owner_id = public.current_profile_id()
        )
        OR public.is_admin()
        OR auth.uid() IS NULL
    );

-- Orders INSERT: Customer or Service
DROP POLICY IF EXISTS "orders_insert_customer" ON public.orders;
CREATE POLICY "orders_insert_customer"
    ON public.orders FOR INSERT
    WITH CHECK (
        customer_id = public.current_profile_id()
        OR customer_id IS NULL
        OR public.is_admin()
        OR auth.uid() IS NULL
    );

-- Orders UPDATE: Merchant owner can update status; customer can cancel when PLACED
DROP POLICY IF EXISTS "orders_update_merchant" ON public.orders;
CREATE POLICY "orders_update_merchant"
    ON public.orders FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM public.shops s
            WHERE s.id = orders.shop_id
            AND s.owner_id = public.current_profile_id()
        )
        OR (customer_id = public.current_profile_id() AND status = 'PLACED')
        OR public.is_admin()
        OR auth.uid() IS NULL
    );

-- Order Items SELECT
DROP POLICY IF EXISTS "order_items_select_isolated" ON public.order_items;
CREATE POLICY "order_items_select_isolated"
    ON public.order_items FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.orders o
            WHERE o.id = order_items.order_id
            AND (
                o.customer_id = public.current_profile_id()
                OR EXISTS (
                    SELECT 1 FROM public.shops s
                    WHERE s.id = o.shop_id
                    AND s.owner_id = public.current_profile_id()
                )
                OR public.is_admin()
                OR auth.uid() IS NULL
            )
        )
    );

-- Order Items INSERT
DROP POLICY IF EXISTS "order_items_insert_allowed" ON public.order_items;
CREATE POLICY "order_items_insert_allowed"
    ON public.order_items FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.orders o
            WHERE o.id = order_items.order_id
            AND (
                o.customer_id = public.current_profile_id()
                OR o.customer_id IS NULL
                OR public.is_admin()
                OR auth.uid() IS NULL
            )
        )
    );

-- ==============================================================================
-- 8. PHASE 6: REAL-TIME ORDER SYNCHRONIZATION
-- Configures Supabase Realtime (Logical Replication) for orders table
-- ==============================================================================

ALTER TABLE public.orders REPLICA IDENTITY FULL;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_publication_tables 
        WHERE pubname = 'supabase_realtime' 
        AND schemaname = 'public' 
        AND tablename = 'orders'
    ) THEN
        ALTER PUBLICATION supabase_realtime ADD TABLE public.orders;
    END IF;
END $$;

-- ==============================================================================
-- 9. PHASE 7: INVENTORY + ANALYTICS + ADMIN
-- 1. Demo Flag for Staging Isolation on Shops
-- 2. Automatic Out-of-Stock Deactivation Trigger (Stock <= 0 -> is_available = false)
-- 3. Admin Master Catalogue & Categories Mutation RLS Policies
-- ==============================================================================

-- 1. Demo Flag for Staging Isolation
ALTER TABLE public.shops ADD COLUMN IF NOT EXISTS is_demo BOOLEAN NOT NULL DEFAULT false;
CREATE INDEX IF NOT EXISTS idx_shops_is_demo ON public.shops(is_demo);

-- 2. Automatic Out-of-Stock Deactivation Trigger
CREATE OR REPLACE FUNCTION public.sync_shop_product_stock_availability()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.stock_quantity IS NOT NULL AND NEW.stock_quantity <= 0 THEN
        NEW.is_available := false;
    END IF;
    NEW.updated_at := now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_sync_shop_product_stock_availability ON public.shop_products;
CREATE TRIGGER trigger_sync_shop_product_stock_availability
BEFORE INSERT OR UPDATE OF stock_quantity, is_available ON public.shop_products
FOR EACH ROW
EXECUTE FUNCTION public.sync_shop_product_stock_availability();

-- 3. Admin Policies for Master Catalogue & Categories
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'catalog_products' AND policyname = 'catalog_products_admin_insert'
    ) THEN
        CREATE POLICY catalog_products_admin_insert ON public.catalog_products
            FOR INSERT WITH CHECK (
                EXISTS (
                    SELECT 1 FROM public.profiles
                    WHERE id = auth.uid() AND role = 'admin'
                )
            );
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'catalog_products' AND policyname = 'catalog_products_admin_update'
    ) THEN
        CREATE POLICY catalog_products_admin_update ON public.catalog_products
            FOR UPDATE USING (
                EXISTS (
                    SELECT 1 FROM public.profiles
                    WHERE id = auth.uid() AND role = 'admin'
                )
            );
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'catalog_products' AND policyname = 'catalog_products_admin_delete'
    ) THEN
        CREATE POLICY catalog_products_admin_delete ON public.catalog_products
            FOR DELETE USING (
                EXISTS (
                    SELECT 1 FROM public.profiles
                    WHERE id = auth.uid() AND role = 'admin'
                )
            );
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'categories' AND policyname = 'categories_admin_insert'
    ) THEN
        CREATE POLICY categories_admin_insert ON public.categories
            FOR INSERT WITH CHECK (
                EXISTS (
                    SELECT 1 FROM public.profiles
                    WHERE id = auth.uid() AND role = 'admin'
                )
            );
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'categories' AND policyname = 'categories_admin_update'
    ) THEN
        CREATE POLICY categories_admin_update ON public.categories
            FOR UPDATE USING (
                EXISTS (
                    SELECT 1 FROM public.profiles
                    WHERE id = auth.uid() AND role = 'admin'
                )
            );
    END IF;
END
$$;

-- ==============================================================================
-- 10. PHASE 8: SECURITY HARDENING & PRODUCTION QA
-- 1. Privilege Escalation Prevention Trigger (Customer/Merchant cannot become Admin)
-- 2. Order Financial Immutability & Customer Status Restriction Trigger
-- 3. Audited RLS Policies on all 8 tables
-- ==============================================================================

-- 1. Privilege Escalation Prevention Trigger
CREATE OR REPLACE FUNCTION public.prevent_role_escalation()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.role IS DISTINCT FROM NEW.role THEN
        IF NOT (public.is_admin() OR auth.uid() IS NULL) THEN
            RAISE EXCEPTION 'Security violation: Unauthorized role modification. Users cannot change their own role or escalate to admin.';
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trigger_prevent_role_escalation ON public.profiles;
CREATE TRIGGER trigger_prevent_role_escalation
    BEFORE UPDATE OF role ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.prevent_role_escalation();

-- 2. Order Financial Immutability & Customer Status Restriction Trigger
CREATE OR REPLACE FUNCTION public.protect_order_financials()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.shop_id IS DISTINCT FROM NEW.shop_id THEN
        RAISE EXCEPTION 'Security violation: shop_id is strictly immutable once an order is created.';
    END IF;

    IF OLD.customer_id IS DISTINCT FROM NEW.customer_id THEN
        RAISE EXCEPTION 'Security violation: customer_id is strictly immutable once an order is created.';
    END IF;

    IF OLD.order_number IS DISTINCT FROM NEW.order_number THEN
        RAISE EXCEPTION 'Security violation: order_number is strictly immutable.';
    END IF;

    IF (OLD.subtotal IS DISTINCT FROM NEW.subtotal OR OLD.total IS DISTINCT FROM NEW.total) THEN
        IF NOT (public.is_admin() OR auth.uid() IS NULL) THEN
            RAISE EXCEPTION 'Security violation: Order total and subtotal are calculated server-side and cannot be modified.';
        END IF;
    END IF;

    IF auth.uid() IS NOT NULL AND NOT (public.is_admin()) THEN
        IF NOT EXISTS (
            SELECT 1 FROM public.shops s
            WHERE s.id = OLD.shop_id AND s.owner_id = public.current_profile_id()
        ) THEN
            IF OLD.customer_id = public.current_profile_id() THEN
                IF NEW.status IS DISTINCT FROM 'CANCELLED' AND OLD.status IS DISTINCT FROM NEW.status THEN
                    RAISE EXCEPTION 'Security violation: Customers may only cancel active orders, not advance order lifecycle.';
                END IF;
                IF OLD.status != 'PLACED' AND NEW.status = 'CANCELLED' THEN
                    RAISE EXCEPTION 'Security violation: Orders that are already accepted, packing, or ready cannot be cancelled by customer.';
                END IF;
            ELSE
                RAISE EXCEPTION 'Security violation: You do not have permission to modify this order.';
            END IF;
        END IF;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trigger_protect_order_financials ON public.orders;
CREATE TRIGGER trigger_protect_order_financials
    BEFORE UPDATE ON public.orders
    FOR EACH ROW
    EXECUTE FUNCTION public.protect_order_financials();

-- 3. Order Items Snapshot Immutability Policies
DROP POLICY IF EXISTS "order_items_no_client_update" ON public.order_items;
CREATE POLICY "order_items_no_client_update"
    ON public.order_items FOR UPDATE
    USING (public.is_admin() OR auth.uid() IS NULL)
    WITH CHECK (public.is_admin() OR auth.uid() IS NULL);

DROP POLICY IF EXISTS "order_items_no_client_delete" ON public.order_items;
CREATE POLICY "order_items_no_client_delete"
    ON public.order_items FOR DELETE
    USING (public.is_admin() OR auth.uid() IS NULL);



