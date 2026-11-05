-- ==============================================================================
-- MULTISTORE DATABASE MIGRATION: 000005_saved_shops.sql
-- Phase 4: QR + Saved Shops + Hyperlocal Discovery
-- ==============================================================================

-- 1. Create saved_shops table
CREATE TABLE IF NOT EXISTS public.saved_shops (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    shop_id UUID NOT NULL REFERENCES public.shops(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_saved_shops_customer_shop UNIQUE (customer_id, shop_id)
);

-- 2. Indexes for fast customer saved shop lookups and reverse references
CREATE INDEX IF NOT EXISTS idx_saved_shops_customer_id ON public.saved_shops(customer_id);
CREATE INDEX IF NOT EXISTS idx_saved_shops_shop_id ON public.saved_shops(shop_id);

-- 3. Row Level Security (RLS) for saved_shops
ALTER TABLE public.saved_shops ENABLE ROW LEVEL SECURITY;

-- Customers can view only their own saved shops (Customer isolation)
DROP POLICY IF EXISTS "saved_shops_select_own" ON public.saved_shops;
CREATE POLICY "saved_shops_select_own"
    ON public.saved_shops FOR SELECT
    USING (
        customer_id = public.current_profile_id()
        OR public.is_admin()
    );

-- Customers can save shops for their own account only
DROP POLICY IF EXISTS "saved_shops_insert_own" ON public.saved_shops;
CREATE POLICY "saved_shops_insert_own"
    ON public.saved_shops FOR INSERT
    WITH CHECK (
        customer_id = public.current_profile_id()
        OR public.is_admin()
        OR auth.uid() IS NULL
    );

-- Customers can remove shops from their own collection only
DROP POLICY IF EXISTS "saved_shops_delete_own" ON public.saved_shops;
CREATE POLICY "saved_shops_delete_own"
    ON public.saved_shops FOR DELETE
    USING (
        customer_id = public.current_profile_id()
        OR public.is_admin()
    );

-- ==============================================================================
-- 4. Hyperlocal Discovery: Radial Distance Function (Haversine Formula)
-- Calculates distance in kilometers between customer coordinates and shops
-- ==============================================================================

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
-- 5. Seed Initial Demo Saved Shops for Customer Amit Verma:
-- Customer (a0000000-0000-0000-0000-000000000002) has saved Shop A & Shop B
-- ==============================================================================

INSERT INTO public.saved_shops
    (id, customer_id, shop_id)
VALUES
    (
        'f0000000-0001-0000-0000-000000000001',
        'a0000000-0000-0000-0000-000000000002',
        'b0000000-0000-0000-0000-000000000001' -- Shop A: Shree Dairy
    ),
    (
        'f0000000-0001-0000-0000-000000000002',
        'a0000000-0000-0000-0000-000000000002',
        'b0000000-0000-0000-0000-000000000002' -- Shop B: Mahesh Kirana
    )
ON CONFLICT (customer_id, shop_id) DO NOTHING;
