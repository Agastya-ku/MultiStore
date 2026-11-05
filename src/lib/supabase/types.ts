// ==============================================================================
// MultiStore Supabase Database Schema Types (Phase 1 Database Foundation)
// ==============================================================================

export type UserRole = 'customer' | 'merchant' | 'admin';

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          auth_user_id: string | null;
          full_name: string;
          phone: string | null;
          email: string | null;
          role: UserRole;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          auth_user_id?: string | null;
          full_name: string;
          phone?: string | null;
          email?: string | null;
          role?: UserRole;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          auth_user_id?: string | null;
          full_name?: string;
          phone?: string | null;
          email?: string | null;
          role?: UserRole;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'profiles_auth_user_id_fkey';
            columns: ['auth_user_id'];
            isOneToOne: true;
            referencedRelation: 'users';
            referencedColumns: ['id'];
          }
        ];
      };
      shops: {
        Row: {
          id: string;
          owner_id: string;
          name: string;
          description: string | null;
          category: string;
          phone: string | null;
          address: string;
          area: string | null;
          city: string;
          state: string;
          pincode: string | null;
          latitude: number | null;
          longitude: number | null;
          opening_time: string | null;
          closing_time: string | null;
          is_open: boolean;
          is_accepting_orders: boolean;
          logo_url: string | null;
          cover_image_url: string | null;
          is_demo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          owner_id: string;
          name: string;
          description?: string | null;
          category: string;
          phone?: string | null;
          address: string;
          area?: string | null;
          city?: string;
          state?: string;
          pincode?: string | null;
          latitude?: number | null;
          longitude?: number | null;
          opening_time?: string | null;
          closing_time?: string | null;
          is_open?: boolean;
          is_accepting_orders?: boolean;
          logo_url?: string | null;
          cover_image_url?: string | null;
          is_demo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          owner_id?: string;
          name?: string;
          description?: string | null;
          category?: string;
          phone?: string | null;
          address?: string;
          area?: string | null;
          city?: string;
          state?: string;
          pincode?: string | null;
          latitude?: number | null;
          longitude?: number | null;
          opening_time?: string | null;
          closing_time?: string | null;
          is_open?: boolean;
          is_accepting_orders?: boolean;
          logo_url?: string | null;
          cover_image_url?: string | null;
          is_demo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'shops_owner_id_fkey';
            columns: ['owner_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          }
        ];
      };
      categories: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          image_url: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          image_url?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          image_url?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      catalog_products: {
        Row: {
          id: string;
          category_id: string;
          name: string;
          brand: string;
          description: string | null;
          unit: string;
          pack_size: string | null;
          image_url: string | null;
          barcode: string | null;
          suggested_price: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          category_id: string;
          name: string;
          brand: string;
          description?: string | null;
          unit: string;
          pack_size?: string | null;
          image_url?: string | null;
          barcode?: string | null;
          suggested_price?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          category_id?: string;
          name?: string;
          brand?: string;
          description?: string | null;
          unit?: string;
          pack_size?: string | null;
          image_url?: string | null;
          barcode?: string | null;
          suggested_price?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'catalog_products_category_id_fkey';
            columns: ['category_id'];
            isOneToOne: false;
            referencedRelation: 'categories';
            referencedColumns: ['id'];
          }
        ];
      };
      shop_products: {
        Row: {
          id: string;
          shop_id: string;
          catalog_product_id: string | null;
          custom_name: string | null;
          price: number;
          stock_quantity: number;
          is_available: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          shop_id: string;
          catalog_product_id?: string | null;
          custom_name?: string | null;
          price?: number;
          stock_quantity?: number;
          is_available?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          shop_id?: string;
          catalog_product_id?: string | null;
          custom_name?: string | null;
          price?: number;
          stock_quantity?: number;
          is_available?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'shop_products_shop_id_fkey';
            columns: ['shop_id'];
            isOneToOne: false;
            referencedRelation: 'shops';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'shop_products_catalog_product_id_fkey';
            columns: ['catalog_product_id'];
            isOneToOne: false;
            referencedRelation: 'catalog_products';
            referencedColumns: ['id'];
          }
        ];
      };
      saved_shops: {
        Row: {
          id: string;
          customer_id: string;
          shop_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          customer_id: string;
          shop_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          customer_id?: string;
          shop_id?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'saved_shops_customer_id_fkey';
            columns: ['customer_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'saved_shops_shop_id_fkey';
            columns: ['shop_id'];
            isOneToOne: false;
            referencedRelation: 'shops';
            referencedColumns: ['id'];
          }
        ];
      };
      orders: {
        Row: {
          id: string;
          order_number: string;
          customer_id: string | null;
          shop_id: string;
          status: 'PLACED' | 'ACCEPTED' | 'PACKING' | 'READY' | 'PICKED_UP' | 'CANCELLED';
          subtotal: number;
          total: number;
          estimated_arrival_minutes: number;
          pickup_code: string;
          notes: string | null;
          created_at: string;
          updated_at: string;
          accepted_at: string | null;
          packing_at: string | null;
          ready_at: string | null;
          picked_up_at: string | null;
          cancelled_at: string | null;
        };
        Insert: {
          id?: string;
          order_number?: string;
          customer_id?: string | null;
          shop_id: string;
          status?: 'PLACED' | 'ACCEPTED' | 'PACKING' | 'READY' | 'PICKED_UP' | 'CANCELLED';
          subtotal?: number;
          total?: number;
          estimated_arrival_minutes?: number;
          pickup_code: string;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
          accepted_at?: string | null;
          packing_at?: string | null;
          ready_at?: string | null;
          picked_up_at?: string | null;
          cancelled_at?: string | null;
        };
        Update: {
          id?: string;
          order_number?: string;
          customer_id?: string | null;
          shop_id?: string;
          status?: 'PLACED' | 'ACCEPTED' | 'PACKING' | 'READY' | 'PICKED_UP' | 'CANCELLED';
          subtotal?: number;
          total?: number;
          estimated_arrival_minutes?: number;
          pickup_code?: string;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
          accepted_at?: string | null;
          packing_at?: string | null;
          ready_at?: string | null;
          picked_up_at?: string | null;
          cancelled_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'orders_shop_id_fkey';
            columns: ['shop_id'];
            isOneToOne: false;
            referencedRelation: 'shops';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'orders_customer_id_fkey';
            columns: ['customer_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          }
        ];
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          shop_product_id: string | null;
          product_name_snapshot: string;
          price_snapshot: number;
          quantity: number;
          subtotal: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          order_id: string;
          shop_product_id?: string | null;
          product_name_snapshot: string;
          price_snapshot: number;
          quantity: number;
          subtotal?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          order_id?: string;
          shop_product_id?: string | null;
          product_name_snapshot?: string;
          price_snapshot?: number;
          quantity?: number;
          subtotal?: number;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'order_items_order_id_fkey';
            columns: ['order_id'];
            isOneToOne: false;
            referencedRelation: 'orders';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'order_items_shop_product_id_fkey';
            columns: ['shop_product_id'];
            isOneToOne: false;
            referencedRelation: 'shop_products';
            referencedColumns: ['id'];
          }
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      is_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
      current_profile_id: {
        Args: Record<PropertyKey, never>;
        Returns: string;
      };
      get_nearby_shops: {
        Args: {
          user_lat: number;
          user_lng: number;
          radius_km?: number;
        };
        Returns: {
          id: string;
          name: string;
          category: string;
          address: string;
          latitude: number;
          longitude: number;
          distance_km: number;
        }[];
      };
    };
    Enums: {
      user_role: UserRole;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}

// Convenient Model Type Aliases
export type ProfileRecord = Database['public']['Tables']['profiles']['Row'];
export type ProfileInsert = Database['public']['Tables']['profiles']['Insert'];
export type ProfileUpdate = Database['public']['Tables']['profiles']['Update'];

export type ShopRecord = Database['public']['Tables']['shops']['Row'];
export type ShopInsert = Database['public']['Tables']['shops']['Insert'];
export type ShopUpdate = Database['public']['Tables']['shops']['Update'];

export type CategoryRecord = Database['public']['Tables']['categories']['Row'];
export type CategoryInsert = Database['public']['Tables']['categories']['Insert'];
export type CategoryUpdate = Database['public']['Tables']['categories']['Update'];

export type CatalogProductRecord = Database['public']['Tables']['catalog_products']['Row'];
export type CatalogProductInsert = Database['public']['Tables']['catalog_products']['Insert'];
export type CatalogProductUpdate = Database['public']['Tables']['catalog_products']['Update'];

export type ShopProductRecord = Database['public']['Tables']['shop_products']['Row'];
export type ShopProductInsert = Database['public']['Tables']['shop_products']['Insert'];
export type ShopProductUpdate = Database['public']['Tables']['shop_products']['Update'];

export type SavedShopRecord = Database['public']['Tables']['saved_shops']['Row'];
export type SavedShopInsert = Database['public']['Tables']['saved_shops']['Insert'];
export type SavedShopUpdate = Database['public']['Tables']['saved_shops']['Update'];

export type OrderRecord = Database['public']['Tables']['orders']['Row'];
export type OrderInsert = Database['public']['Tables']['orders']['Insert'];
export type OrderUpdate = Database['public']['Tables']['orders']['Update'];

export type OrderItemRecord = Database['public']['Tables']['order_items']['Row'];
export type OrderItemInsert = Database['public']['Tables']['order_items']['Insert'];
export type OrderItemUpdate = Database['public']['Tables']['order_items']['Update'];

