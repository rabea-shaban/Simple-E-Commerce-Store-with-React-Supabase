/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_ANON_KEY: string;
  // ضيف أي مفاتيح تانية محتاجها هنا
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
