export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      categories: {
        Row: { id: number; name: string };
        Insert: { id?: number; name: string };
        Update: { id?: number; name?: string };
        Relationships: [];
      };
      products: {
        Row: {
          id: number;
          title: string;
          description: string | null;
          price: number;
          image_url: string | null;
          category_id: number | null;
          created_at: string;
        };
        Insert: {
          id?: number;
          title: string;
          description?: string | null;
          price: number;
          image_url?: string | null;
          category_id?: number | null;
          created_at?: string;
        };
        Update: {
          id?: number;
          title?: string;
          description?: string | null;
          price?: number;
          image_url?: string | null;
          category_id?: number | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          }
        ];
      };
      cart_items: {
        Row: {
          id: number;
          user_id: string; // uuid
          product_id: number;
          qty: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: number;
          user_id?: string; // default auth.uid()
          product_id: number;
          qty: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: number;
          user_id?: string;
          product_id?: number;
          qty?: number;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "cart_items_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          }
        ];
      };
      favorites: {
        Row: {
          id: number;
          user_id: string; // uuid
          product_id: number;
          created_at: string;
        };
        Insert: {
          id?: number;
          user_id?: string; // default auth.uid()
          product_id: number;
          created_at?: string;
        };
        Update: {
          id?: number;
          user_id?: string;
          product_id?: number;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "favorites_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Views: {
      v_cart_detailed: {
        Row: {
          id: number;
          user_id: string;
          product_id: number;
          qty: number;
          title: string;
          price: number;
          image_url: string | null;
          line_total: number;
          created_at: string;
          updated_at: string;
        };
        Relationships: [];
      };
    };
    Functions: {};
    Enums: {};
    CompositeTypes: {};
  };
};

// مساعدات سريعة
export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];
export type Insert<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"];
export type Update<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"];
