import type { Tables } from "./supabase";

export type Category = Tables<"categories">;
export type Product = Tables<"products">;
export type CartItemRow = Tables<"cart_items">;

// متغير مركّب شائع: عنصر سلة مع المنتج
export type CartItem = {
  id: number;
  qty: number;
  product: Pick<Product, "id" | "title" | "price" | "image_url">;
};
