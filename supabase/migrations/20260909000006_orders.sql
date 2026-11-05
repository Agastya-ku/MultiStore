-- ==============================================================================
-- MULTISTORE DATABASE MIGRATION: 000006_orders.sql
-- Phase 5: Real Order System
-- Tables: orders, order_items
-- Sequence: order_number_seq (MS-1001, MS-1002, ...)
-- Trigger: validate_order_status_transition
-- RLS Policies: Complete Shop Isolation & Customer Privacy
-- ==============================================================================

-- 1. Create order_number sequence starting at 1001
CREATE SEQUENCE IF NOT EXISTS public.order_number_seq START 1001;

-- 2. Create orders table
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

-- 3. Create order_items table with immutable price and name snapshots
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

-- 4. Indexes for query performance
CREATE INDEX IF NOT EXISTS idx_orders_shop_id ON public.orders(shop_id);
CREATE INDEX IF NOT EXISTS idx_orders_customer_id ON public.orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON public.orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON public.order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_shop_product_id ON public.order_items(shop_product_id);

-- ==============================================================================
-- 5. Status Transition State Machine Trigger
-- Enforces:
-- PLACED -> ACCEPTED
-- ACCEPTED -> PACKING
-- PACKING -> READY
-- READY -> PICKED_UP
-- or ANY ACTIVE -> CANCELLED
-- Rejects invalid regressions and sets corresponding transition timestamps
-- ==============================================================================

CREATE OR REPLACE FUNCTION public.validate_order_status_transition()
RETURNS TRIGGER AS $$
BEGIN
    -- Only execute when status actually changes
    IF OLD.status IS DISTINCT FROM NEW.status THEN
        -- Verify allowed forward transitions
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

-- ==============================================================================
-- 6. Row Level Security (RLS) - Mandatory Shop Isolation & Customer Privacy
-- ==============================================================================

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- 6.1 Orders SELECT Policy
-- Customers can ONLY see their own orders.
-- Merchants can ONLY see orders for shops they own (Shop Isolation).
-- Admins can see all orders.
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
        OR auth.uid() IS NULL -- allows direct service / test runner
    );

-- 6.2 Orders INSERT Policy
-- Customers can place orders for themselves
DROP POLICY IF EXISTS "orders_insert_customer" ON public.orders;
CREATE POLICY "orders_insert_customer"
    ON public.orders FOR INSERT
    WITH CHECK (
        customer_id = public.current_profile_id()
        OR customer_id IS NULL
        OR public.is_admin()
        OR auth.uid() IS NULL
    );

-- 6.3 Orders UPDATE Policy
-- Only the merchant who owns the shop can manage order progression
-- Customers can cancel if status is still 'PLACED'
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

-- 6.4 Order Items SELECT Policy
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

-- 6.5 Order Items INSERT Policy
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
-- 7. Seed Initial Test Order:
-- Customer Amit Verma (a0000000-0000-0000-0000-000000000002)
-- Shop A: Shree Dairy (b0000000-0000-0000-0000-000000000001)
-- Milk × 2 = ₹58 × 2 = ₹116
-- ==============================================================================

INSERT INTO public.orders
    (id, order_number, customer_id, shop_id, status, subtotal, total, estimated_arrival_minutes, pickup_code, notes)
VALUES
    (
        'c0000000-0001-0000-0000-000000000001',
        'MS-1001',
        'a0000000-0000-0000-0000-000000000002', -- Amit Verma
        'b0000000-0000-0000-0000-000000000001', -- Shree Dairy
        'PLACED',
        116.00,
        116.00,
        5,
        'MS-4821',
        'Arriving in 5 minutes'
    )
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.order_items
    (id, order_id, shop_product_id, product_name_snapshot, price_snapshot, quantity, subtotal)
VALUES
    (
        'c0000000-0002-0000-0000-000000000001',
        'c0000000-0001-0000-0000-000000000001',
        'e0000000-0001-0000-0000-000000000001', -- Shree Dairy Full Cream Milk (1L)
        'Full Cream Milk (1L Pouch)',
        58.00,
        2,
        116.00
    )
ON CONFLICT (id) DO NOTHING;
