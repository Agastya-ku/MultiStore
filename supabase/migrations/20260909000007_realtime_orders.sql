-- ==============================================================================
-- MULTISTORE DATABASE MIGRATION: 000007_realtime_orders.sql
-- Phase 6: Real-Time Order Synchronization
-- Configures Supabase Realtime (Logical Replication) for orders table
-- ==============================================================================

-- 1. Ensure public.orders has REPLICA IDENTITY FULL so that UPDATE events include complete row data
ALTER TABLE public.orders REPLICA IDENTITY FULL;

-- 2. Add public.orders table to the supabase_realtime publication
-- Wrap in a DO block to safely handle environments where the publication is already set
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
