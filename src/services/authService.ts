// ==============================================================================
// MultiStore Auth & Profile Service (Phase 1 Database Foundation)
// ==============================================================================

import { supabase, isSupabaseConfigured } from '../lib/supabase/client';
import type { ProfileRecord, ProfileUpdate, UserRole } from '../lib/supabase/types';

export interface SignUpParams {
  email: string;
  password?: string;
  fullName: string;
  phone?: string;
  role?: UserRole;
}

export const authService = {
  /**
   * Register a new user with Supabase Auth & create profile
   */
  async signUp({ email, password = 'DefaultPassword123!', fullName, phone, role = 'customer' }: SignUpParams) {
    if (!isSupabaseConfigured()) {
      return { user: null, error: new Error('Supabase is not configured yet') };
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          phone,
          role
        }
      }
    });

    return { user: data.user, session: data.session, error };
  },

  /**
   * Sign in an existing user with email and password
   */
  async signIn(email: string, password = 'DefaultPassword123!') {
    if (!isSupabaseConfigured()) {
      return { user: null, error: new Error('Supabase is not configured yet') };
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    return { user: data.user, session: data.session, error };
  },

  /**
   * Sign out current user
   */
  async signOut() {
    if (!isSupabaseConfigured()) return { error: null };
    const { error } = await supabase.auth.signOut();
    return { error };
  },

  /**
   * Get current Supabase Auth user
   */
  async getCurrentUser() {
    if (!isSupabaseConfigured()) return null;
    const { data: { user } } = await supabase.auth.getUser();
    return user;
  },

  /**
   * Fetch current authenticated user's profile
   */
  async getCurrentProfile(): Promise<ProfileRecord | null> {
    if (!isSupabaseConfigured()) return null;

    const user = await this.getCurrentUser();
    if (!user) return null;

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('auth_user_id', user.id)
      .single();

    if (error) {
      console.warn('Error fetching current profile:', error.message);
      return null;
    }

    return data;
  },

  /**
   * Fetch profile by ID
   */
  async getProfileById(profileId: string): Promise<ProfileRecord | null> {
    if (!isSupabaseConfigured()) return null;

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', profileId)
      .single();

    if (error) {
      console.warn(`Error fetching profile ${profileId}:`, error.message);
      return null;
    }

    return data;
  },

  /**
   * Update profile details
   */
  async updateProfile(profileId: string, updates: ProfileUpdate): Promise<{ data: ProfileRecord | null; error: any }> {
    if (!isSupabaseConfigured()) {
      return { data: null, error: new Error('Supabase is not configured yet') };
    }

    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', profileId)
      .select()
      .single();

    return { data, error };
  },

  /**
   * Subscribe to Supabase Auth state transitions
   */
  onAuthStateChange(callback: (event: string, session: any) => void) {
    if (!isSupabaseConfigured()) {
      return { data: { subscription: { unsubscribe: () => {} } } };
    }

    return supabase.auth.onAuthStateChange(callback);
  }
};
