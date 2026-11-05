// ==============================================================================
// MultiStore Category Service (Phase 1 Database Foundation)
// ==============================================================================

import { supabase, isSupabaseConfigured } from '../lib/supabase/client';
import type { CategoryRecord } from '../lib/supabase/types';

export const categoryService = {
  /**
   * Fetch all active retail categories
   */
  async getCategories(): Promise<CategoryRecord[]> {
    if (!isSupabaseConfigured()) return [];

    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('is_active', true)
      .order('name', { ascending: true });

    if (error) {
      console.warn('Error fetching categories:', error.message);
      return [];
    }

    return data || [];
  },

  /**
   * Fetch a single category by ID
   */
  async getCategoryById(categoryId: string): Promise<CategoryRecord | null> {
    if (!isSupabaseConfigured()) return null;

    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('id', categoryId)
      .single();

    if (error) {
      console.warn(`Error fetching category ${categoryId}:`, error.message);
      return null;
    }

    return data;
  },

  /**
   * Admin: Add a new retail category
   */
  async createCategory(input: {
    name: string;
    description?: string;
    imageUrl?: string;
  }): Promise<{ data: CategoryRecord | null; error: any }> {
    if (!isSupabaseConfigured()) {
      return { data: null, error: new Error('Supabase is not configured') };
    }

    const payload: import('../lib/supabase/types').CategoryInsert = {
      name: input.name,
      description: input.description || null,
      image_url: input.imageUrl || null,
      is_active: true
    };

    const { data, error } = await supabase
      .from('categories')
      .insert(payload)
      .select()
      .single();

    return { data, error };
  },

  /**
   * Admin: Edit an existing retail category
   */
  async updateCategory(
    id: string,
    updates: Partial<import('../lib/supabase/types').CategoryUpdate>
  ): Promise<{ data: CategoryRecord | null; error: any }> {
    if (!isSupabaseConfigured()) {
      return { data: null, error: new Error('Supabase is not configured') };
    }

    const { data, error } = await supabase
      .from('categories')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    return { data, error };
  }
};
