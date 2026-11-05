// ==============================================================================
// MultiStore Shop Products Service (Phase 3 Inventory Engine)
// Handles shopkeeper-controlled prices, stock levels, and catalog linking
// ==============================================================================

import { supabase, isSupabaseConfigured } from '../lib/supabase/client';
import type { ShopProductRecord, ShopProductInsert, ShopProductUpdate } from '../lib/supabase/types';
import type { Product } from '../types';

const CATEGORY_EMOJIS: Record<string, string> = {
  Dairy: '🥛',
  Grocery: '🛒',
  Staples: '🌾',
  Pulses: '🍲',
  Spices: '🧂',
  Oil: '🌻',
  Beverages: '☕',
  Snacks: '🍿',
  Biscuits: '🍪',
  Breakfast: '🥣',
  'Personal Care': '🧼',
  'Home Care': '🏡',
  Cleaning: '🧹',
  'Baby Care': '👶',
  Bakery: '🍞',
  Household: '📦',
  Produce: '🥬',
  Sweets: '🍬'
};

export const shopProductService = {
  /**
   * Fetch all products configured for a specific shop, joined with master catalog
   */
  async getShopProducts(shopId: string): Promise<Product[]> {
    if (!isSupabaseConfigured()) return [];

    try {
      const { data, error } = await supabase
        .from('shop_products')
        .select(`
          id,
          shop_id,
          catalog_product_id,
          custom_name,
          price,
          stock_quantity,
          is_available,
          created_at,
          updated_at,
          catalog_product:catalog_products (
            id,
            name,
            brand,
            description,
            unit,
            pack_size,
            image_url,
            barcode,
            suggested_price,
            category:categories (
              id,
              name
            )
          )
        `)
        .eq('shop_id', shopId)
        .order('created_at', { ascending: true });

      if (error) {
        console.warn(`Error fetching products for shop ${shopId}:`, error.message);
        return [];
      }

      if (!data) return [];

      return data.map((item: any) => {
        const catProd = item.catalog_product;
        const categoryName = catProd?.category?.name || 'Kirana';
        const emoji = CATEGORY_EMOJIS[categoryName] || '📦';

        const updatedDate = new Date(item.updated_at || item.created_at || Date.now());
        const timeAgo = `Updated ${updatedDate.toLocaleDateString([], { month: 'short', day: 'numeric' })}`;

        return {
          id: item.id,
          shopId: item.shop_id,
          shopName: '',
          name: item.custom_name || catProd?.name || 'Unnamed Product',
          category: categoryName,
          price: Number(item.price),
          unit: catProd?.pack_size || catProd?.unit || '1 unit',
          imageEmoji: emoji,
          imageUrl: catProd?.image_url,
          inStock: Boolean(item.is_available && (item.stock_quantity === undefined || item.stock_quantity > 0)),
          stockQuantity: item.stock_quantity ?? 0,
          catalogProductId: item.catalog_product_id,
          shopProductId: item.id,
          barcode: catProd?.barcode,
          brand: catProd?.brand,
          updatedAt: timeAgo
        };
      });
    } catch (err: any) {
      console.warn('shopProductService.getShopProducts exception:', err?.message || err);
      return [];
    }
  },

  /**
   * Fetch a single shop product by ID
   */
  async getShopProductById(id: string): Promise<ShopProductRecord | null> {
    if (!isSupabaseConfigured()) return null;

    try {
      const { data, error } = await supabase
        .from('shop_products')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      if (error) {
        console.warn(`Error fetching shop product ${id}:`, error.message);
        return null;
      }
      return data;
    } catch {
      return null;
    }
  },

  /**
   * Add a master catalog product to a shop with shopkeeper's price & stock
   */
  async addCatalogProductToShop(params: {
    shopId: string;
    catalogProductId: string;
    price: number;
    stockQuantity?: number;
    isAvailable?: boolean;
    customName?: string;
  }): Promise<{ data: ShopProductRecord | null; error: any }> {
    if (!isSupabaseConfigured()) {
      return { data: null, error: new Error('Supabase is not configured') };
    }

    const payload: ShopProductInsert = {
      shop_id: params.shopId,
      catalog_product_id: params.catalogProductId,
      price: params.price,
      stock_quantity: params.stockQuantity ?? 50,
      is_available: params.isAvailable ?? true,
      custom_name: params.customName || null
    };

    const { data, error } = await supabase
      .from('shop_products')
      .insert(payload)
      .select()
      .single();

    return { data, error };
  },

  /**
   * Add a custom uncatalogued product to a shop
   */
  async addCustomProductToShop(params: {
    shopId: string;
    customName: string;
    price: number;
    stockQuantity?: number;
    isAvailable?: boolean;
  }): Promise<{ data: ShopProductRecord | null; error: any }> {
    if (!isSupabaseConfigured()) {
      return { data: null, error: new Error('Supabase is not configured') };
    }

    const payload: ShopProductInsert = {
      shop_id: params.shopId,
      catalog_product_id: null,
      custom_name: params.customName,
      price: params.price,
      stock_quantity: params.stockQuantity ?? 50,
      is_available: params.isAvailable ?? true
    };

    const { data, error } = await supabase
      .from('shop_products')
      .insert(payload)
      .select()
      .single();

    return { data, error };
  },

  /**
   * Update shop product (price, stock_quantity, availability)
   */
  async updateShopProduct(
    id: string,
    updates: Partial<ShopProductUpdate>
  ): Promise<{ data: ShopProductRecord | null; error: any }> {
    if (!isSupabaseConfigured()) {
      return { data: null, error: new Error('Supabase is not configured') };
    }

    // CRITICAL BUSINESS RULE: When stock becomes 0, automatically mark unavailable
    if (updates.stock_quantity !== undefined && updates.stock_quantity <= 0) {
      updates.is_available = false;
    }

    const { data, error } = await supabase
      .from('shop_products')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    return { data, error };
  },

  /**
   * Toggle product stock availability
   */
  async toggleAvailability(
    id: string,
    isAvailable: boolean
  ): Promise<{ data: ShopProductRecord | null; error: any }> {
    return this.updateShopProduct(id, {
      is_available: isAvailable,
      stock_quantity: isAvailable ? 25 : 0
    });
  },

  /**
   * Quick price update
   */
  async updatePrice(
    id: string,
    price: number
  ): Promise<{ data: ShopProductRecord | null; error: any }> {
    return this.updateShopProduct(id, { price });
  },

  /**
   * Quick stock quantity update with automatic zero-stock deactivation
   */
  async updateStock(
    id: string,
    stockQuantity: number
  ): Promise<{ data: ShopProductRecord | null; error: any }> {
    const isAvailable = stockQuantity > 0;
    return this.updateShopProduct(id, {
      stock_quantity: stockQuantity,
      is_available: isAvailable
    });
  },

  /**
   * Delete product from shop inventory
   */
  async deleteShopProduct(id: string): Promise<{ error: any }> {
    if (!isSupabaseConfigured()) {
      return { error: new Error('Supabase is not configured') };
    }

    const { error } = await supabase
      .from('shop_products')
      .delete()
      .eq('id', id);

    return { error };
  }
};
