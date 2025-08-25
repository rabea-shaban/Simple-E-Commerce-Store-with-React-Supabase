// src/App/features/products/productsApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "../../../App/Store";

export interface Product {
  id: number;
  title: string;
  price: number;
  image_url?: string | null;
  category_id?: number | null;
  description?: string | null;
  created_at?: string;
}

export const productsApiSlice = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_SUPABASE_URL}/rest/v1`,
    prepareHeaders: (headers, { getState }) => {
      const anon = import.meta.env.VITE_SUPABASE_ANON_KEY as string;
      const state = getState() as RootState;
      const userToken = state.auth?.session?.access_token;

      headers.set("apikey", anon);
      headers.set("Authorization", `Bearer ${userToken ?? anon}`);
      headers.set("Accept", "application/json");
      return headers;
    },
  }),
  tagTypes: ["Products", "Categories"],
  endpoints: (b) => ({
    getProducts: b.query<
      Product[],
      {
        limit?: number;
        offset?: number;
        q?: string;
        categoryId?: number;
        priceMin?: number;
        priceMax?: number;
      } | void
    >({
      query: (args) => {
        const p = new URLSearchParams({
          select: "id,title,price,image_url,category_id,created_at",
          order: "created_at.desc",
        });
        if (args?.limit) p.set("limit", String(args.limit));
        if (args?.offset) p.set("offset", String(args.offset));
        if (args?.q) p.set("title", `ilike.*${args.q}*`);
        if (args?.categoryId) p.set("category_id", `eq.${args.categoryId}`);
        if (args?.priceMin != null) p.set("price", `gte.${args.priceMin}`);
        if (args?.priceMax != null) p.append("price", `lte.${args.priceMax}`);
        return `/products?${p.toString()}`;
      },
      providesTags: (res) =>
        res
          ? [
              ...res.map((r) => ({ type: "Products" as const, id: r.id })),
              { type: "Products" as const, id: "LIST" },
            ]
          : [{ type: "Products" as const, id: "LIST" }],
    }),
    getProductById: b.query<Product, number>({
      query: (id) =>
        `/products?id=eq.${id}&select=id,title,price,image_url,category_id,description,created_at`,
      transformResponse: (rows: Product[]) => rows[0],
      providesTags: (_r, _e, id) => [{ type: "Products", id }],
    }),
    getCategories: b.query<{ id: number; name: string }[], void>({
      query: () => `/categories?select=id,name&order=name.asc`,
      providesTags: [{ type: "Categories", id: "LIST" }],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useGetCategoriesQuery,
} = productsApiSlice;
