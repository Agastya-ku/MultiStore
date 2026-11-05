// ==============================================================================
// MultiStore Supabase Client Instance (Phase 1 Database Foundation)
// ==============================================================================

import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type { Database } from './types';

// Support both Vite (import.meta.env) and Node/SSR/Testing (process.env)
const env =
  (typeof import.meta !== 'undefined' && (import.meta as any).env) ||
  (typeof globalThis !== 'undefined' && (globalThis as any).process?.env) ||
  {};

const supabaseUrl: string = env.VITE_SUPABASE_URL || '';
const supabaseAnonKey: string = env.VITE_SUPABASE_ANON_KEY || '';

// Verify if live Supabase project credentials are provided
export const isSupabaseConfigured = (): boolean => {
  return (
    Boolean(supabaseUrl) &&
    Boolean(supabaseAnonKey) &&
    !supabaseUrl.includes('your-project-id') &&
    !supabaseAnonKey.includes('your-anon-key')
  );
};

// Safe fallback URL and Key for development / build stages when credentials are unset
const defaultUrl = supabaseUrl || 'https://placeholder-multistore.supabase.co';
const defaultKey = supabaseAnonKey || 'placeholder-anon-key';

const clientOptions: any = {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
};

// If running in Node.js (test runner, scripts), provide ws transport for Supabase Realtime
if (typeof window === 'undefined' && typeof (globalThis as any).process !== 'undefined') {
  try {
    const ws =
      (globalThis as any).WebSocket ||
      (typeof (globalThis as any).require !== 'undefined'
        ? (globalThis as any).require('ws')
        : undefined);
    if (ws) {
      clientOptions.realtime = { transport: ws };
    }
  } catch {
    // Ignore in browser/bundler
  }
}

export const supabase: SupabaseClient<Database> = createClient<Database>(
  defaultUrl,
  defaultKey,
  clientOptions
);
