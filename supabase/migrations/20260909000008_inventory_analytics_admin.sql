-- ==============================================================================
-- MULTISTORE DATABASE MIGRATION: 000008_inventory_analytics_admin.sql
-- Phase 7: Inventory + Analytics + Admin
-- 1. Demo Flag for Staging Isolation on Shops
-- 2. Automatic Out-of-Stock Deactivation Trigger (Stock <= 0 -> is_available = false)
-- 3. Admin Master Catalogue & Categories Mutation RLS Policies
-- 4. Authoritative Database Analytics & Investor Metrics RPC Functions
-- ==============================================================================

-- 1. Add is_demo column to shops table to strictly isolate demo/staging from production metrics
ALTER TABLE public.shops ADD COLUMN IF NOT EXISTS is_demo BOOLEAN NOT NULL DEFAULT false;
CREATE INDEX IF NOT EXISTS idx_shops_is_demo ON public.shops(is_demo);

-- 2. Automatic Out-of-Stock Deactivation Trigger
-- When stock becomes 0 or negative, automatically mark the product unavailable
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

-- 3. RLS Policies: Admin Master Catalogue & Category Management
-- Admins can insert, update, or deactivate master catalogue products and categories
DO $$
BEGIN
    -- Catalog Products Admin Policies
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

    -- Categories Admin Policies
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
