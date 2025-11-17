export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  graphql_public: {
    Tables: Record<string, never>
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
  public: {
    Tables: {
      products: {
        Row: {
          id: string
          title: string
          description: string | null
          price: number
          stock: number
          image_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          price: number
          stock?: number
          image_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          price?: number
          stock?: number
          image_url?: string | null
          created_at?: string
        }
        Relationships: []
      }
      orders: {
        Row: {
          id: string
          status: string
          email: string | null
          total: number | null
          customer_name: string | null
          shipping_address: string | null
          created_at: string
        }
        Insert: {
          id?: string
          status?: string
          email?: string | null
          total?: number | null
          customer_name?: string | null
          shipping_address?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          status?: string
          email?: string | null
          total?: number | null
          customer_name?: string | null
          shipping_address?: string | null
          created_at?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          id: string
          order_id: string
          product_id: string
          quantity: number
          price: number
        }
        Insert: {
          id?: string
          order_id: string
          product_id: string
          quantity: number
          price: number
        }
        Update: {
          id?: string
          order_id?: string
          product_id?: string
          quantity?: number
          price?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          }
        ]
      }
      store_settings: {
        Row: {
          id: string
          store_name: string
          store_description: string | null
          logo_url: string | null
          theme: string
          primary_color: string
          contact_email: string | null
          contact_phone: string | null
          address: string | null
          shipping_flat_rate: number
          currency: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          store_name: string
          store_description?: string | null
          logo_url?: string | null
          theme?: string
          primary_color?: string
          contact_email?: string | null
          contact_phone?: string | null
          address?: string | null
          shipping_flat_rate?: number
          currency?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          store_name?: string
          store_description?: string | null
          logo_url?: string | null
          theme?: string
          primary_color?: string
          contact_email?: string | null
          contact_phone?: string | null
          address?: string | null
          shipping_flat_rate?: number
          currency?: string
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type Product = Database['public']['Tables']['products']['Row']
export type Order = Database['public']['Tables']['orders']['Row']
export type OrderItem = Database['public']['Tables']['order_items']['Row']
export type StoreSettings = Database['public']['Tables']['store_settings']['Row']
