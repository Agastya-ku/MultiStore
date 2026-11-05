-- ==============================================================================
-- MULTISTORE DATABASE MIGRATION: 000002_row_level_security.sql
-- Phase 1: Database Foundation
-- Configures Row Level Security (RLS) policies for:
-- profiles, shops, categories, catalog_products
-- ==============================================================================

-- ==============================================================================
-- 1. Helper Security Functions
-- ==============================================================================

-- Helper to check if current authenticated user has 'admin' role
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

-- Helper to fetch current authenticated user's profile ID
CREATE OR REPLACE FUNCTION public.current_profile_id()
RETURNS UUID AS $$
DECLARE
    pid UUID;
BEGIN
    SELECT id INTO pid FROM public.profiles WHERE auth_user_id = auth.uid();
    RETURN pid;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ==============================================================================
-- 2. Enable Row Level Security (RLS) on all tables
-- ==============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.catalog_products ENABLE ROW LEVEL SECURITY;

-- ==============================================================================
-- 3. RLS Policies: profiles
-- ==============================================================================

-- Users can read their own profile, or admins can view all profiles
CREATE POLICY "profiles_select_own_or_admin"
    ON public.profiles
    FOR SELECT
    USING (
        auth.uid() = auth_user_id
        OR public.is_admin()
        OR role = 'merchant' -- Allow customers to view merchant contact details on shop pages
    );

-- Authenticated users can insert their own profile
CREATE POLICY "profiles_insert_own"
    ON public.profiles
    FOR INSERT
    WITH CHECK (
        auth.uid() = auth_user_id
        OR auth.uid() IS NULL -- allows database seed scripts/service role
    );

-- Users can update only their own profile, or admins can update any profile
CREATE POLICY "profiles_update_own_or_admin"
    ON public.profiles
    FOR UPDATE
    USING (
        auth.uid() = auth_user_id
        OR public.is_admin()
    )
    WITH CHECK (
        auth.uid() = auth_user_id
        OR public.is_admin()
    );

-- Only admins can delete profiles
CREATE POLICY "profiles_delete_admin"
    ON public.profiles
    FOR DELETE
    USING (public.is_admin());

-- ==============================================================================
-- 4. RLS Policies: shops
-- MULTI-SHOP ARCHITECTURE: Merchants manage multiple shops linked to their profile
-- ==============================================================================

-- Customers/Public can read active shops; merchants can read their own shops; admins can read all
CREATE POLICY "shops_select_public_or_owner"
    ON public.shops
    FOR SELECT
    USING (
        is_open = true
        OR owner_id = public.current_profile_id()
        OR public.is_admin()
    );

-- Merchants can insert shops with their own profile ID as owner_id
CREATE POLICY "shops_insert_merchant"
    ON public.shops
    FOR INSERT
    WITH CHECK (
        owner_id = public.current_profile_id()
        OR public.is_admin()
        OR auth.uid() IS NULL -- allows migration/seed execution
    );

-- Merchants can update only their own shops
CREATE POLICY "shops_update_owner"
    ON public.shops
    FOR UPDATE
    USING (
        owner_id = public.current_profile_id()
        OR public.is_admin()
    )
    WITH CHECK (
        owner_id = public.current_profile_id()
        OR public.is_admin()
    );

-- Merchants can delete their own shops; admins can delete any shop
CREATE POLICY "shops_delete_owner"
    ON public.shops
    FOR DELETE
    USING (
        owner_id = public.current_profile_id()
        OR public.is_admin()
    );

-- ==============================================================================
-- 5. RLS Policies: categories
-- Product categories are publicly discoverable; managed by admins
-- ==============================================================================

-- Anyone (including anon) can view active categories
CREATE POLICY "categories_select_active"
    ON public.categories
    FOR SELECT
    USING (
        is_active = true
        OR public.is_admin()
    );

-- Only admins can create categories
CREATE POLICY "categories_insert_admin"
    ON public.categories
    FOR INSERT
    WITH CHECK (
        public.is_admin()
        OR auth.uid() IS NULL
    );

-- Only admins can update categories
CREATE POLICY "categories_update_admin"
    ON public.categories
    FOR UPDATE
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- Only admins can delete categories
CREATE POLICY "categories_delete_admin"
    ON public.categories
    FOR DELETE
    USING (public.is_admin());

-- ==============================================================================
-- 6. RLS Policies: catalog_products
-- Standard departmental catalogue items are public; managed by admins
-- ==============================================================================

-- Anyone (customers & merchants) can view active catalogue items
CREATE POLICY "catalog_products_select_active"
    ON public.catalog_products
    FOR SELECT
    USING (
        is_active = true
        OR public.is_admin()
    );

-- Only admins can insert catalogue products
CREATE POLICY "catalog_products_insert_admin"
    ON public.catalog_products
    FOR INSERT
    WITH CHECK (
        public.is_admin()
        OR auth.uid() IS NULL
    );

-- Only admins can update catalogue products
CREATE POLICY "catalog_products_update_admin"
    ON public.catalog_products
    FOR UPDATE
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- Only admins can delete catalogue products
CREATE POLICY "catalog_products_delete_admin"
    ON public.catalog_products
    FOR DELETE
    USING (public.is_admin());
