import { skipToken } from "@reduxjs/toolkit/query";
import { Link, useParams } from "react-router-dom";
import {
  addItemToCartAction,
  removeItemFromCartAction,
} from "../App/features/Cart/CartSlice";
import {
  useGetProductByIdQuery,
  type Product,
} from "../App/features/products/productsApi";
import { useAppDispatch, useAppSelector } from "../App/Store";
import Button from "../components/ui/Button";

export default function ProductDetails() {
  // 1) كل الهوكس لازم تكون هنا فوق
  const { id } = useParams<{ id: string }>();
  const numericId = id ? Number(id) : undefined;

  const { data, error, isLoading } = useGetProductByIdQuery(
    numericId ?? skipToken
  );

  const dispatch = useAppDispatch();

  // selector يتندّه دائمًا (حتى لو مفيش بيانات لسه)
  const productQty =
    useAppSelector((s) =>
      numericId != null
        ? // هيكلة بديلة 1: cartItems: { id:number; qty:number }[]
          s.cart.cartItems?.find((it) => it.id === numericId)?.qty ?? 0
        : 0
    ) ?? 0;

  // 2) بعد ما نادينا الهوكس، نعمل الـreturns الشرطية عادي
  if (isLoading) return <p>جارٍ التحميل...</p>;
  if (error || !data || numericId == null)
    return <p>حدث خطأ أثناء جلب البيانات</p>;

  const product: Product = data;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-2xl mx-auto bg-white shadow p-6 mt-6 rounded relative">
        <img
          src={
            product.image_url ??
            "https://via.placeholder.com/600x400?text=No+Image"
          }
          alt={product.title}
          className="mx-auto h-64 object-contain"
          loading="lazy"
        />

        <h1 className="text-2xl font-bold mt-4">{product.title}</h1>
        <p className="mt-2 text-xl">${Number(product.price).toFixed(2)}</p>
        {product.description && (
          <p className="mt-4 text-gray-700">{product.description}</p>
        )}

        <div className="flex  justify-between items-center mt-6">
          <div>
            <Link to="/" className="bg-gray-900 text-white px-4 py-2 rounded">
              ← Back to Products
            </Link>
          </div>

          <div>
            {productQty > 0 ? (
              <>
                <span className="absolute top-2 right-2 bg-black text-white  px-4 py-2 rounded">
                  {productQty} in Cart
                </span>

                <div className="flex items-center justify-center gap-4 px-4 py-2 rounded">
                  <Button
                    onClick={() =>
                      dispatch(
                        // غيّر الـpayload حسب أكشنك:
                        removeItemFromCartAction(product) // أو { productId: product.id }
                      )
                    }
                    size="sm"
                    className="rounded-full w-8 h-8 flex items-center justify-center text-lg">
                    −
                  </Button>

                  <span className="min-w-[80px] text-center bg-black text-white text-sm px-3 py-1 rounded">
                    {productQty} in Cart
                  </span>

                  <Button
                    onClick={() =>
                      dispatch(
                        // add +1
                        addItemToCartAction(product) // أو { product, qty: 1 }
                      )
                    }
                    size="sm"
                    className="rounded-full w-8 h-8 flex items-center justify-center text-lg">
                    +
                  </Button>
                </div>
              </>
            ) : (
              <Button
                onClick={
                  () => dispatch(addItemToCartAction(product)) // أو { product, qty: 1 }
                }
                fullWidth
                size="sm"
                className="px-4 py-2 rounded">
                Add to Cart 🛒
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
