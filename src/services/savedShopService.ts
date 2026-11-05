// ==============================================================================
// MultiStore Saved Shops Service (Phase 4: QR + Saved Shops + Discovery)
// Manages customer collection of trusted local shops backed by Supabase
// ==============================================================================

import { supabase, isSupabaseConfigured } from '../lib/supabase/client';
import type { SavedShopRecord, ShopRecord } from '../lib/supabase/types';

export const savedShopService = {
  /**
   * Fetch all saved shop IDs for a specific customer
   */
  async getSavedShopIds(customerId: string): Promise<string[]> {
    if (!isSupabaseConfigured() || !customerId) {
      return [];
    }

    try {
      const { data, error } = await supabase
        .from('saved_shops')
        .select('shop_id')
        .eq('customer_id', customerId);

      if (error) {
        // Handle schema cache or missing table gracefully
        console.warn(`Notice fetching saved shops for ${customerId}:`, error.message);
        return [];
      }

      return (data || []).map((row) => row.shop_id);
    } catch (err) {
      console.warn('Unexpected error in getSavedShopIds:', err);
      return [];
    }
  },

  /**
   * Fetch full shop records for all shops saved by the customer
   */
  async getSavedShops(customerId: string): Promise<ShopRecord[]> {
    if (!isSupabaseConfigured() || !customerId) {
      return [];
    }

    try {
      const { data, error } = await supabase
        .from('saved_shops')
        .select('shop_id, shops (*)')
        .eq('customer_id', customerId);

      if (error) {
        console.warn(`Notice fetching saved shop details for ${customerId}:`, error.message);
        return [];
      }

      const shops: ShopRecord[] = [];
      for (const row of data || []) {
        if (row.shops) {
          shops.push(row.shops as unknown as ShopRecord);
        }
      }
      return shops;
    } catch (err) {
      console.warn('Unexpected error in getSavedShops:', err);
      return [];
    }
  },

  /**
   * Save a shop to customer's personal collection (prevents duplicates)
   */
  async saveShop(
    customerId: string,
    shopId: string
  ): Promise<{ data: SavedShopRecord | null; error: any }> {
    if (!isSupabaseConfigured() || !customerId || !shopId) {
      return { data: null, error: null };
    }

    try {
      const { data, error } = await supabase
        .from('saved_shops')
        .upsert(
          {
            customer_id: customerId,
            shop_id: shopId
          },
          {
            onConflict: 'customer_id, shop_id'
          }
        )
        .select()
        .single();

      if (error) {
        console.warn('Notice saving shop:', error.message);
        return { data: null, error };
      }

      return { data, error: null };
    } catch (err) {
      console.warn('Unexpected error saving shop:', err);
      return { data: null, error: err };
    }
  },

  /**
   * Remove a shop from customer's personal collection
   */
  async unsaveShop(customerId: string, shopId: string): Promise<{ error: any }> {
    if (!isSupabaseConfigured() || !customerId || !shopId) {
      return { error: null };
    }

    try {
      const { error } = await supabase
        .from('saved_shops')
        .delete()
        .eq('customer_id', customerId)
        .eq('shop_id', shopId);

      if (error) {
        console.warn('Notice unsaving shop:', error.message);
        return { error };
      }

      return { error: null };
    } catch (err) {
      console.warn('Unexpected error unsaving shop:', err);
      return { error: err };
    }
  },

  /**
   * Check if a specific shop is saved by customer
   */
  async isShopSaved(customerId: string, shopId: string): Promise<boolean> {
    if (!isSupabaseConfigured() || !customerId || !shopId) {
      return false;
    }

    try {
      const { count, error } = await supabase
        .from('saved_shops')
        .select('id', { count: 'exact', head: true })
        .eq('customer_id', customerId)
        .eq('shop_id', shopId);

      if (error) {
        return false;
      }

      return Boolean(count && count > 0);
    } catch {
      return false;
    }
  }
};
