// ==============================================================================
// MultiStore Master Catalog Product Service (Phase 1 Database Foundation)
// ==============================================================================

import { supabase, isSupabaseConfigured } from '../lib/supabase/client';
import type { CatalogProductRecord } from '../lib/supabase/types';

export const catalogService = {
  /**
   * Fetch active catalog products with optional pagination
   */
  async getCatalogProducts(limit = 100, offset = 0): Promise<CatalogProductRecord[]> {
    if (!isSupabaseConfigured()) return [];

    const { data, error } = await supabase
      .from('catalog_products')
      .select('*')
      .eq('is_active', true)
      .order('brand', { ascending: true })
      .range(offset, offset + limit - 1);

    if (error) {
      console.warn('Error fetching catalog products:', error.message);
      return [];
    }

    return data || [];
  },

  /**
   * Fetch a single catalog product by ID
   */
  async getProductById(productId: string): Promise<CatalogProductRecord | null> {
    if (!isSupabaseConfigured()) return null;

    const { data, error } = await supabase
      .from('catalog_products')
      .select('*')
      .eq('id', productId)
      .single();

    if (error) {
      console.warn(`Error fetching catalog product ${productId}:`, error.message);
      return null;
    }

    return data;
  },

  /**
   * Fetch product by barcode (EAN-13 / UPC)
   */
  async getProductByBarcode(barcode: string): Promise<CatalogProductRecord | null> {
    if (!isSupabaseConfigured()) return null;

    const { data, error } = await supabase
      .from('catalog_products')
      .select('*')
      .eq('barcode', barcode)
      .single();

    if (error) {
      console.warn(`Error fetching product by barcode ${barcode}:`, error.message);
      return null;
    }

    return data;
  },

  /**
   * Fetch catalog products by category ID
   */
  async getProductsByCategory(categoryId: string): Promise<CatalogProductRecord[]> {
    if (!isSupabaseConfigured()) return [];

    const { data, error } = await supabase
      .from('catalog_products')
      .select('*')
      .eq('category_id', categoryId)
      .eq('is_active', true)
      .order('name', { ascending: true });

    if (error) {
      console.warn(`Error fetching products for category ${categoryId}:`, error.message);
      return [];
    }

    return data || [];
  },

  /**
   * Search master catalog by product name or brand
   */
  async searchCatalog(query: string): Promise<CatalogProductRecord[]> {
    if (!isSupabaseConfigured() || !query.trim()) return [];

    const sanitized = query.trim();
    const { data, error } = await supabase
      .from('catalog_products')
      .select('*')
      .eq('is_active', true)
      .or(`name.ilike.%${sanitized}%,brand.ilike.%${sanitized}%`)
      .limit(50);

    if (error) {
      console.warn(`Error searching catalog for "${query}":`, error.message);
      return [];
    }

    return data || [];
  },

  /**
   * Search master catalog with category joins for rich merchant product picker
   */
  async searchCatalogWithCategory(query = '', categoryId?: string): Promise<any[]> {
    if (!isSupabaseConfigured()) return [];

    let req = supabase
      .from('catalog_products')
      .select(`
        id,
        name,
        brand,
        description,
        unit,
        pack_size,
        image_url,
        barcode,
        suggested_price,
        is_active,
        category:categories (
          id,
          name
        )
      `)
      .eq('is_active', true)
      .order('name', { ascending: true })
      .limit(100);

    if (query.trim()) {
      const sanitized = query.trim();
      req = req.or(`name.ilike.%${sanitized}%,brand.ilike.%${sanitized}%`);
    }

    if (categoryId && categoryId !== 'All') {
      req = req.eq('category_id', categoryId);
    }

    const { data, error } = await req;

    if (error) {
      console.warn('Error in searchCatalogWithCategory:', error.message);
      return [];
    }

    return data || [];
  },

  /**
   * Admin: Add a new master catalogue product
   */
  async createCatalogProduct(input: {
    name: string;
    categoryId: string;
    brand?: string;
    description?: string;
    unit?: string;
    packSize?: string;
    suggestedPrice?: number;
    barcode?: string;
    imageUrl?: string;
  }): Promise<{ data: CatalogProductRecord | null; error: any }> {
    if (!isSupabaseConfigured()) {
      return { data: null, error: new Error('Supabase is not configured') };
    }

    const payload: import('../lib/supabase/types').CatalogProductInsert = {
      name: input.name,
      category_id: input.categoryId,
      brand: input.brand || 'MultiStore',
      description: input.description || null,
      unit: input.unit || 'unit',
      pack_size: input.packSize || input.unit || '1 unit',
      suggested_price: input.suggestedPrice || 50,
      barcode: input.barcode || null,
      image_url: input.imageUrl || null,
      is_active: true
    };

    const { data, error } = await supabase
      .from('catalog_products')
      .insert(payload)
      .select()
      .single();

    return { data, error };
  },

  /**
   * Admin: Edit an existing master catalogue product
   */
  async updateCatalogProduct(
    id: string,
    updates: Partial<import('../lib/supabase/types').CatalogProductUpdate>
  ): Promise<{ data: CatalogProductRecord | null; error: any }> {
    if (!isSupabaseConfigured()) {
      return { data: null, error: new Error('Supabase is not configured') };
    }

    const { data, error } = await supabase
      .from('catalog_products')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    return { data, error };
  },

  /**
   * Admin: Deactivate a master catalogue product
   */
  async deactivateCatalogProduct(id: string): Promise<{ data: CatalogProductRecord | null; error: any }> {
    return this.updateCatalogProduct(id, { is_active: false });
  }
};
