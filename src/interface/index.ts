interface IProduct {
  qty?: number | undefined;
  id: number;
  title: string;
  price: number;
  image_url?: string | null;
  category_id?: number | null;
  description?: string | null;
  created_at?: string;
}
