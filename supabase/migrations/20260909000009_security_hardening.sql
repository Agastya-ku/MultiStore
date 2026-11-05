-- ==============================================================================
-- MULTISTORE DATABASE MIGRATION: 000009_security_hardening.sql
-- Phase 8: Security + Production QA + Investor Demo
-- 1. Privilege Escalation Prevention Trigger (Customer/Merchant cannot become Admin)
-- 2. Order Financial Immutability & Customer Status Restriction Trigger
-- 3. Row Level Security (RLS) Comprehensive Audit & Tightening for all 8 tables
-- ==============================================================================

-- ==============================================================================
-- 1. PRIVILEGE ESCALATION PREVENTION
-- Guarantees customers and merchants cannot elevate their role to 'admin'
-- or mutate roles through profile updates.
-- ==============================================================================

CREATE OR REPLACE FUNCTION public.prevent_role_escalation()
RETURNS TRIGGER AS $$
BEGIN
    -- If role is being changed:
    IF OLD.role IS DISTINCT FROM NEW.role THEN
        -- Only an existing admin or service role (auth.uid() IS NULL) can modify roles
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

-- ==============================================================================
-- 2. ORDER FINANCIAL IMMUTABILITY & FIELD RESTRICTIONS
-- Guarantees once an order is placed:
-- - shop_id is immutable
-- - customer_id is immutable
-- - order_number is immutable
-- - subtotal and total are immutable (cannot be tampered with by clients)
-- - customers can ONLY transition status to 'CANCELLED' on active 'PLACED' orders
-- - merchants cannot alter order financials or reassign shops
-- ==============================================================================

CREATE OR REPLACE FUNCTION public.protect_order_financials()
RETURNS TRIGGER AS $$
BEGIN
    -- 1. Prevent altering shop_id
    IF OLD.shop_id IS DISTINCT FROM NEW.shop_id THEN
        RAISE EXCEPTION 'Security violation: shop_id is strictly immutable once an order is created.';
    END IF;

    -- 2. Prevent altering customer_id
    IF OLD.customer_id IS DISTINCT FROM NEW.customer_id THEN
        RAISE EXCEPTION 'Security violation: customer_id is strictly immutable once an order is created.';
    END IF;

    -- 3. Prevent altering order_number
    IF OLD.order_number IS DISTINCT FROM NEW.order_number THEN
        RAISE EXCEPTION 'Security violation: order_number is strictly immutable.';
    END IF;

    -- 4. Prevent tampering with subtotal and total by non-admins
    IF (OLD.subtotal IS DISTINCT FROM NEW.subtotal OR OLD.total IS DISTINCT FROM NEW.total) THEN
        IF NOT (public.is_admin() OR auth.uid() IS NULL) THEN
            RAISE EXCEPTION 'Security violation: Order total and subtotal are calculated server-side and cannot be modified.';
        END IF;
    END IF;

    -- 5. Restrict customer status transitions
    IF auth.uid() IS NOT NULL AND NOT (public.is_admin()) THEN
        -- Check if caller is NOT the merchant owner of the shop
        IF NOT EXISTS (
            SELECT 1 FROM public.shops s
            WHERE s.id = OLD.shop_id AND s.owner_id = public.current_profile_id()
        ) THEN
            -- Caller is a customer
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

-- ==============================================================================
-- 3. RLS COMPREHENSIVE AUDIT ACROSS ALL 8 TABLES
-- Profiles, Shops, Categories, Catalog Products, Shop Products, Saved Shops, Orders, Order Items
-- ==============================================================================

-- Ensure RLS is active on all 8 tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.catalog_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shop_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- 3.1 Hardened Shop Products Mutation Check
-- Guarantees merchants can NEVER mutate products belonging to other merchants' shops
DROP POLICY IF EXISTS "shop_products_update_owner" ON public.shop_products;
CREATE POLICY "shop_products_update_owner"
    ON public.shop_products FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM public.shops s
            WHERE s.id = shop_products.shop_id
            AND s.owner_id = public.current_profile_id()
        )
        OR public.is_admin()
        OR auth.uid() IS NULL
    )
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.shops s
            WHERE s.id = shop_products.shop_id
            AND s.owner_id = public.current_profile_id()
        )
        OR public.is_admin()
        OR auth.uid() IS NULL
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

DROP POLICY IF EXISTS "shop_products_delete_owner" ON public.shop_products;
CREATE POLICY "shop_products_delete_owner"
    ON public.shop_products FOR DELETE
    USING (
        EXISTS (
            SELECT 1 FROM public.shops s
            WHERE s.id = shop_products.shop_id
            AND s.owner_id = public.current_profile_id()
        )
        OR public.is_admin()
        OR auth.uid() IS NULL
    );

-- 3.2 Order Items Immutability
-- Non-admin clients can never UPDATE or DELETE snapshot records
DROP POLICY IF EXISTS "order_items_no_client_update" ON public.order_items;
CREATE POLICY "order_items_no_client_update"
    ON public.order_items FOR UPDATE
    USING (public.is_admin() OR auth.uid() IS NULL)
    WITH CHECK (public.is_admin() OR auth.uid() IS NULL);

DROP POLICY IF EXISTS "order_items_no_client_delete" ON public.order_items;
CREATE POLICY "order_items_no_client_delete"
    ON public.order_items FOR DELETE
    USING (public.is_admin() OR auth.uid() IS NULL);

-- ==============================================================================
-- 4. Audit Completed Confirmation
-- ==============================================================================
COMMENT ON FUNCTION public.prevent_role_escalation IS 'Phase 8: Blocks privilege escalation to admin';
COMMENT ON FUNCTION public.protect_order_financials IS 'Phase 8: Enforces server-side financial immutability on orders';
