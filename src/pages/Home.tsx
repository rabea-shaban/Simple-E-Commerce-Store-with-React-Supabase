import { useGetProductsQuery } from "../App/features/products/productsApi";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const {
    data: products = [],
    isLoading,
    isError,
    error,
  } = useGetProductsQuery({ limit: 12 });

  if (isLoading) return <p>جار التحميل…</p>;
  if (isError) return <p>حصل خطأ: {(error as any)?.status}</p>;

  return (
    <div className="min-h-screen bg-gray-100">
      <main className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.length === 0 ? (
          <p className="col-span-full text-center text-gray-500">
            لا توجد منتجات حالياً
          </p>
        ) : (
          products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </main>
    </div>
  );
}
