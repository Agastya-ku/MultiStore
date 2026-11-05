// ==============================================================================
// MultiStore Shop Service (Phase 1 Database Foundation)
// Supports Multi-Shop Architecture: One Merchant owns Multiple Shops
// ==============================================================================

import { supabase, isSupabaseConfigured } from '../lib/supabase/client';
import type { ShopRecord, ShopInsert, ShopUpdate } from '../lib/supabase/types';

export const shopService = {
  /**
   * Fetch all active open shops for customer discovery
   */
  async getPublicShops(): Promise<ShopRecord[]> {
    if (!isSupabaseConfigured()) return [];

    const { data, error } = await supabase
      .from('shops')
      .select('*')
      .eq('is_open', true)
      .order('name', { ascending: true });

    if (error) {
      console.warn('Error fetching public shops:', error.message);
      return [];
    }

    return data || [];
  },

  /**
   * Fetch ALL shops across the platform (for admin and directory overview)
   */
  async getAllShops(): Promise<ShopRecord[]> {
    if (!isSupabaseConfigured()) return [];

    const { data, error } = await supabase
      .from('shops')
      .select('*')
      .order('name', { ascending: true });

    if (error) {
      console.warn('Error fetching all shops:', error.message);
      return [];
    }

    return data || [];
  },

  /**
   * Fetch shop details by shop ID
   */
  async getShopById(shopId: string): Promise<ShopRecord | null> {
    if (!isSupabaseConfigured()) return null;

    const { data, error } = await supabase
      .from('shops')
      .select('*')
      .eq('id', shopId)
      .single();

    if (error) {
      console.warn(`Error fetching shop ${shopId}:`, error.message);
      return null;
    }

    return data;
  },

  /**
   * Fetch ALL shops owned by a specific merchant
   * ARCHITECTURE RULE: One merchant can own and operate multiple shops.
   */
  async getMerchantShops(ownerId: string): Promise<ShopRecord[]> {
    if (!isSupabaseConfigured()) return [];

    const { data, error } = await supabase
      .from('shops')
      .select('*')
      .eq('owner_id', ownerId)
      .order('created_at', { ascending: false });

    if (error) {
      console.warn(`Error fetching shops for merchant ${ownerId}:`, error.message);
      return [];
    }

    return data || [];
  },

  /**
   * Create a new shop for a merchant
   */
  async createShop(shopData: ShopInsert): Promise<{ data: ShopRecord | null; error: any }> {
    if (!isSupabaseConfigured()) {
      return { data: null, error: new Error('Supabase is not configured yet') };
    }

    const { data, error } = await supabase
      .from('shops')
      .insert(shopData)
      .select()
      .single();

    return { data, error };
  },

  /**
   * Update shop metadata or settings
   */
  async updateShop(shopId: string, updates: ShopUpdate): Promise<{ data: ShopRecord | null; error: any }> {
    if (!isSupabaseConfigured()) {
      return { data: null, error: new Error('Supabase is not configured yet') };
    }

    const { data, error } = await supabase
      .from('shops')
      .update(updates)
      .eq('id', shopId)
      .select()
      .single();

    return { data, error };
  },

  /**
   * Toggle store open / closed status
   */
  async toggleShopStatus(shopId: string, isOpen: boolean): Promise<{ data: ShopRecord | null; error: any }> {
    return this.updateShop(shopId, { is_open: isOpen });
  },

  /**
   * Toggle accepting orders status (e.g. rush hours pause)
   */
  async toggleAcceptingOrders(shopId: string, isAccepting: boolean): Promise<{ data: ShopRecord | null; error: any }> {
    return this.updateShop(shopId, { is_accepting_orders: isAccepting });
  },

  /**
   * Hyperlocal Discovery: Query shops within a radius in kilometers
   * Uses database RPC get_nearby_shops with TypeScript Haversine fallback
   */
  async getNearbyShops(
    userLat: number,
    userLng: number,
    radiusKm: number = 10
  ): Promise<(ShopRecord & { distance_km?: number })[]> {
    if (!isSupabaseConfigured()) return [];

    try {
      // 1. Try Supabase SQL RPC function
      const { data: rpcData, error: rpcError } = await supabase.rpc('get_nearby_shops', {
        user_lat: userLat,
        user_lng: userLng,
        radius_km: radiusKm
      });

      if (!rpcError && rpcData && rpcData.length > 0) {
        // Fetch full shop records for matching IDs to return complete properties
        const shopIds = rpcData.map((s: any) => s.id);
        const { data: fullShops } = await supabase
          .from('shops')
          .select('*')
          .in('id', shopIds);

        if (fullShops) {
          const distanceMap = new Map(rpcData.map((s: any) => [s.id, s.distance_km]));
          return fullShops
            .map((shop) => ({
              ...shop,
              distance_km: distanceMap.get(shop.id) ?? 0
            }))
            .sort((a, b) => (a.distance_km ?? 0) - (b.distance_km ?? 0));
        }
      }
    } catch {
      // Fall through to client-side Haversine calculation
    }

    // 2. Client-side Haversine calculation fallback
    const allShops = await this.getPublicShops();
    return allShops
      .filter((s) => s.latitude != null && s.longitude != null)
      .map((shop) => {
        const distKm = calculateHaversineKm(
          userLat,
          userLng,
          shop.latitude as number,
          shop.longitude as number
        );
        return {
          ...shop,
          distance_km: Math.round(distKm * 100) / 100
        };
      })
      .filter((s) => s.distance_km <= radiusKm)
      .sort((a, b) => a.distance_km - b.distance_km);
  }
};

/**
 * Standard Haversine formula calculation in kilometers
 */
export function calculateHaversineKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

