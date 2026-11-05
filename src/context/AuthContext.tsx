// ==============================================================================
// MultiStore Authentication Context (Phase 2: Authentication with Mock Sandbox Fallback)
// Manages Supabase Auth, Profiles, Roles, and Local Sandbox Session Persistence
// ==============================================================================

import React, { createContext, useContext, useEffect, useState, useMemo, useCallback } from 'react';
import type { User, Session } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabase/client';
import type { ProfileRecord, UserRole } from '../lib/supabase/types';

interface AuthContextType {
  user: User | null;
  profile: ProfileRecord | null;
  session: Session | null;
  role: UserRole | null;
  loading: boolean;
  isCustomer: boolean;
  isMerchant: boolean;
  isAdmin: boolean;
  isMockMode: boolean;
  signIn: (email: string, password?: string) => Promise<{ error: Error | null }>;
  signUp: (params: {
    email: string;
    password?: string;
    fullName: string;
    phone?: string;
    role: 'customer' | 'merchant'; // Strictly prevents public 'admin' signup
  }) => Promise<{ user: User | null; error: Error | null }>;
  signOut: () => Promise<{ error: Error | null }>;
  updateProfile: (updates: {
    full_name?: string;
    phone?: string;
    avatar_url?: string;
  }) => Promise<{ error: Error | null }>;
  refreshProfile: () => Promise<void>;
}

interface MockUserRecord {
  id: string;
  email: string;
  password?: string;
  full_name: string;
  phone?: string | null;
  role: UserRole;
  avatar_url?: string | null;
  created_at: string;
}

const MOCK_USERS_KEY = 'multistore_mock_users';
const MOCK_SESSION_KEY = 'multistore_mock_session';

const DEFAULT_MOCK_USERS: MockUserRecord[] = [
  {
    id: 'usr-demo-merchant-1',
    email: 'merchant@multistore.in',
    password: 'Merchant@123',
    full_name: 'Rajesh Sharma',
    phone: '+91 98290 56225',
    role: 'merchant',
    avatar_url: null,
    created_at: new Date('2026-01-01').toISOString()
  },
  {
    id: 'usr-demo-customer-1',
    email: 'customer@multistore.in',
    password: 'Customer@123',
    full_name: 'Priya Verma',
    phone: '+91 98290 12345',
    role: 'customer',
    avatar_url: null,
    created_at: new Date('2026-01-01').toISOString()
  },
  {
    id: 'usr-demo-admin-1',
    email: 'admin@multistore.in',
    password: 'Admin@123',
    full_name: 'MultiStore Super Admin',
    phone: '+91 98000 00000',
    role: 'admin',
    avatar_url: null,
    created_at: new Date('2026-01-01').toISOString()
  }
];

function getStoredMockUsers(): MockUserRecord[] {
  try {
    const raw = localStorage.getItem(MOCK_USERS_KEY);
    if (!raw) {
      localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(DEFAULT_MOCK_USERS));
      return DEFAULT_MOCK_USERS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_MOCK_USERS;
  } catch {
    return DEFAULT_MOCK_USERS;
  }
}

function saveMockUser(userRecord: MockUserRecord) {
  try {
    const current = getStoredMockUsers();
    const updated = [userRecord, ...current.filter((u) => u.email.toLowerCase() !== userRecord.email.toLowerCase())];
    localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(updated));
  } catch (e) {
    console.warn('Failed to save mock user to localStorage:', e);
  }
}

function getStoredMockSession(): { user: User; profile: ProfileRecord; session: Session } | null {
  try {
    const raw = localStorage.getItem(MOCK_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveMockSession(payload: { user: User; profile: ProfileRecord; session: Session } | null) {
  try {
    if (payload) {
      localStorage.setItem(MOCK_SESSION_KEY, JSON.stringify(payload));
    } else {
      localStorage.removeItem(MOCK_SESSION_KEY);
    }
  } catch (e) {
    console.warn('Failed to persist mock session:', e);
  }
}

function createMockSessionObjects(record: MockUserRecord): { user: User; profile: ProfileRecord; session: Session } {
  const user: User = {
    id: record.id,
    app_metadata: { provider: 'email', providers: ['email'] },
    user_metadata: {
      full_name: record.full_name,
      role: record.role,
      phone: record.phone || null
    },
    aud: 'authenticated',
    confirmation_sent_at: record.created_at,
    confirmed_at: record.created_at,
    created_at: record.created_at,
    email: record.email,
    phone: record.phone || undefined,
    role: 'authenticated',
    updated_at: new Date().toISOString()
  } as unknown as User;

  const profile: ProfileRecord = {
    id: record.id,
    auth_user_id: record.id,
    full_name: record.full_name,
    email: record.email,
    phone: record.phone || null,
    role: record.role,
    avatar_url: record.avatar_url || null,
    created_at: record.created_at,
    updated_at: new Date().toISOString()
  };

  const session: Session = {
    access_token: `mock-jwt-token-${record.id}-${Date.now()}`,
    refresh_token: `mock-refresh-token-${record.id}-${Date.now()}`,
    expires_in: 86400,
    expires_at: Math.floor(Date.now() / 1000) + 86400,
    token_type: 'bearer',
    user
  };

  return { user, profile, session };
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<ProfileRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [isMockMode, setIsMockMode] = useState(false);

  // Fetch or create profile linked to Supabase Auth user
  const fetchProfile = useCallback(async (authUser: User): Promise<ProfileRecord | null> => {
    if (!isSupabaseConfigured()) return null;

    try {
      // 1. Try to fetch existing profile by auth_user_id
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('auth_user_id', authUser.id)
        .maybeSingle();

      if (data && !error) {
        return data;
      }

      // 2. If profile does not exist yet (e.g., trigger delayed), provision from user metadata
      const rawMeta = authUser.user_metadata || {};
      const requestedRole = (rawMeta.role === 'merchant' ? 'merchant' : 'customer') as UserRole;

      const newProfile = {
        auth_user_id: authUser.id,
        full_name: rawMeta.full_name || rawMeta.name || authUser.email?.split('@')[0] || 'User',
        email: authUser.email || null,
        phone: rawMeta.phone || authUser.phone || null,
        role: requestedRole,
        avatar_url: rawMeta.avatar_url || null
      };

      const { data: created, error: createError } = await supabase
        .from('profiles')
        .insert([newProfile])
        .select()
        .single();

      if (createError) {
        console.warn('Could not auto-provision profile:', createError.message);
        return null;
      }

      return created;
    } catch (err) {
      console.error('Error in fetchProfile:', err);
      return null;
    }
  }, []);

  // Refresh profile state
  const refreshProfile = useCallback(async () => {
    if (user) {
      if (isMockMode) {
        const stored = getStoredMockSession();
        if (stored?.profile) setProfile(stored.profile);
        return;
      }
      const p = await fetchProfile(user);
      if (p) setProfile(p);
    }
  }, [user, fetchProfile, isMockMode]);

  // Initialize session and listen for auth state changes
  useEffect(() => {
    let mounted = true;

    async function initAuth() {
      // 1. Check if an active mock session exists in local storage
      const savedMockSession = getStoredMockSession();
      if (savedMockSession?.user && mounted) {
        setUser(savedMockSession.user);
        setProfile(savedMockSession.profile);
        setSession(savedMockSession.session);
        setIsMockMode(true);
        setLoading(false);
        return;
      }

      if (!isSupabaseConfigured()) {
        if (mounted) {
          setIsMockMode(true);
          setLoading(false);
        }
        return;
      }

      try {
        // Restore existing session on browser reload
        const { data: { session: initialSession }, error } = await supabase.auth.getSession();
        if (error) {
          console.warn('Notice retrieving Supabase session:', error.message);
        }

        if (mounted && initialSession?.user) {
          setSession(initialSession);
          setUser(initialSession.user);
          const userProfile = await fetchProfile(initialSession.user);
          if (mounted) setProfile(userProfile);
        }
      } catch (err) {
        console.warn('Supabase session hydration notice (backend may be offline, using sandbox):', err);
        if (mounted) setIsMockMode(true);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    initAuth();

    // Subscribe to auth state updates (LOGIN, LOGOUT, TOKEN_REFRESH)
    let subscription: { unsubscribe: () => void } | null = null;
    try {
      const res = supabase.auth.onAuthStateChange(async (_event, newSession) => {
        if (!mounted || isMockMode) return;

        setSession(newSession);
        const currentUser = newSession?.user || null;
        setUser(currentUser);

        if (currentUser) {
          const userProfile = await fetchProfile(currentUser);
          if (mounted) setProfile(userProfile);
        } else {
          if (mounted) setProfile(null);
        }
      });
      subscription = res?.data?.subscription || null;
    } catch {
      // Ignore if Supabase is offline
    }

    return () => {
      mounted = false;
      subscription?.unsubscribe();
    };
  }, [fetchProfile, isMockMode]);

  // Sign in with email and password (with automatic sandbox fallback)
  const signIn = useCallback(async (email: string, password = 'DefaultPassword123!') => {
    const trimmedEmail = email.trim();

    if (isSupabaseConfigured() && !isMockMode) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password
        });

        if (!error && data.user) {
          setUser(data.user);
          setSession(data.session);
          const p = await fetchProfile(data.user);
          setProfile(p);
          setIsMockMode(false);
          return { error: null };
        }

        // Check if error is network / server unreachable
        const isNetworkError =
          error?.message?.toLowerCase().includes('failed to fetch') ||
          error?.message?.toLowerCase().includes('network') ||
          error?.message?.toLowerCase().includes('unable to reach') ||
          error?.name === 'TypeError';

        if (!isNetworkError) {
          // If credentials simply failed on live Supabase, check if it's a mock user
          const mockUsers = getStoredMockUsers();
          const matchedMock = mockUsers.find((u) => u.email.toLowerCase() === trimmedEmail.toLowerCase());
          if (!matchedMock) {
            return { error };
          }
        }
      } catch (err: any) {
        console.warn('Supabase sign-in notice, falling back to local sandbox:', err?.message);
      }
    }

    // --- LOCAL SANDBOX / MOCK SIGN IN ---
    const users = getStoredMockUsers();
    let matched = users.find((u) => u.email.toLowerCase() === trimmedEmail.toLowerCase());

    if (!matched) {
      // Auto-provision demo account for quick local testing
      const inferredRole: UserRole = trimmedEmail.includes('merchant')
        ? 'merchant'
        : trimmedEmail.includes('admin')
        ? 'admin'
        : 'customer';

      const fallbackName =
        trimmedEmail.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) || 'User';

      matched = {
        id: `usr-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        email: trimmedEmail,
        password,
        full_name: fallbackName,
        phone: null,
        role: inferredRole,
        avatar_url: null,
        created_at: new Date().toISOString()
      };
      saveMockUser(matched);
    }

    const mockObjects = createMockSessionObjects(matched);
    saveMockSession(mockObjects);

    setUser(mockObjects.user);
    setProfile(mockObjects.profile);
    setSession(mockObjects.session);
    setIsMockMode(true);

    return { error: null };
  }, [fetchProfile, isMockMode]);

  // Sign up new user (strictly enforce role: only 'customer' or 'merchant' allowed)
  const signUp = useCallback(async ({
    email,
    password = 'DefaultPassword123!',
    fullName,
    phone,
    role
  }: {
    email: string;
    password?: string;
    fullName: string;
    phone?: string;
    role: 'customer' | 'merchant';
  }) => {
    // Security check: Block unauthorized admin role assignment
    if ((role as string) === 'admin') {
      return { user: null, error: new Error('Security Error: Administrator accounts cannot be registered publicly.') };
    }

    const safeRole: UserRole = role === 'merchant' ? 'merchant' : 'customer';
    const trimmedEmail = email.trim();

    // 1. If Supabase is configured and not previously forced to mock mode, try live signup
    if (isSupabaseConfigured() && !isMockMode) {
      try {
        const { data, error } = await supabase.auth.signUp({
          email: trimmedEmail,
          password,
          options: {
            data: {
              full_name: fullName,
              phone: phone || null,
              role: safeRole
            }
          }
        });

        if (!error) {
          // Supabase returns an empty identities array when account already exists
          if (data.user && (!data.user.identities || data.user.identities.length === 0)) {
            return {
              user: null,
              error: new Error('An account with this email already exists. Please sign in instead.')
            };
          }

          if (data.user) {
            setUser(data.user);
            setSession(data.session);
            const p = await fetchProfile(data.user);
            setProfile(p);
            setIsMockMode(false);
          }

          return { user: data.user, error: null };
        }

        // Check if error is network / server unreachable
        const isNetworkError =
          error.message?.toLowerCase().includes('failed to fetch') ||
          error.message?.toLowerCase().includes('network') ||
          error.message?.toLowerCase().includes('unable to reach') ||
          error.name === 'TypeError';

        if (!isNetworkError) {
          return { user: null, error };
        }

        console.warn('Live Supabase backend unreachable. Activating local mock sandbox mode.');
      } catch (err: any) {
        console.warn('Supabase signUp threw error, falling back to local sandbox:', err?.message);
      }
    }

    // --- LOCAL SANDBOX / MOCK REGISTRATION ---
    const users = getStoredMockUsers();
    const existing = users.find((u) => u.email.toLowerCase() === trimmedEmail.toLowerCase());
    if (existing) {
      return {
        user: null,
        error: new Error('An account with this email already exists. Please sign in instead.')
      };
    }

    const newRecord: MockUserRecord = {
      id: `usr-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      email: trimmedEmail,
      password,
      full_name: fullName,
      phone: phone || null,
      role: safeRole,
      avatar_url: null,
      created_at: new Date().toISOString()
    };

    saveMockUser(newRecord);
    const mockObjects = createMockSessionObjects(newRecord);
    saveMockSession(mockObjects);

    setUser(mockObjects.user);
    setProfile(mockObjects.profile);
    setSession(mockObjects.session);
    setIsMockMode(true);

    return { user: mockObjects.user, error: null };
  }, [fetchProfile, isMockMode]);

  // Sign out current user
  const signOut = useCallback(async () => {
    saveMockSession(null);

    if (isSupabaseConfigured() && !isMockMode) {
      try {
        await supabase.auth.signOut();
      } catch (err) {
        console.warn('Notice on Supabase sign out:', err);
      }
    }

    setUser(null);
    setProfile(null);
    setSession(null);
    return { error: null };
  }, [isMockMode]);

  // Update profile details
  const updateProfile = useCallback(async (updates: { full_name?: string; phone?: string; avatar_url?: string }) => {
    if (!profile) {
      return { error: new Error('No authenticated profile found.') };
    }

    const updatedProfile: ProfileRecord = {
      ...profile,
      ...updates,
      updated_at: new Date().toISOString()
    };
    setProfile(updatedProfile);

    // If session is mock session, update in storage
    const currentMock = getStoredMockSession();
    if (currentMock) {
      currentMock.profile = updatedProfile;
      if (currentMock.user.user_metadata) {
        currentMock.user.user_metadata.full_name = updates.full_name || currentMock.user.user_metadata.full_name;
        if (updates.phone !== undefined) currentMock.user.user_metadata.phone = updates.phone;
      }
      saveMockSession(currentMock);
    }

    if (isSupabaseConfigured() && !isMockMode) {
      try {
        const { data, error } = await supabase
          .from('profiles')
          .update(updates)
          .eq('id', profile.id)
          .select()
          .maybeSingle();

        if (data && !error) {
          setProfile(data);
        }
      } catch (err) {
        console.warn('Live Supabase updateProfile notice, local profile retained:', err);
      }
    }

    return { error: null };
  }, [profile, isMockMode]);

  // Derived role flags
  const role: UserRole | null = profile?.role || (user?.user_metadata?.role as UserRole) || null;
  const isCustomer = role === 'customer';
  const isMerchant = role === 'merchant';
  const isAdmin = role === 'admin';

  const value = useMemo(
    () => ({
      user,
      profile,
      session,
      role,
      loading,
      isCustomer,
      isMerchant,
      isAdmin,
      isMockMode,
      signIn,
      signUp,
      signOut,
      updateProfile,
      refreshProfile
    }),
    [user, profile, session, role, loading, isCustomer, isMerchant, isAdmin, isMockMode, signIn, signUp, signOut, updateProfile, refreshProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
