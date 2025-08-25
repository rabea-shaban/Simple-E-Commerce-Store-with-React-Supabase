import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  addItemToCartAction,
  removeItemFromCartAction,
} from "../App/features/Cart/CartSlice";
import { Product } from "../App/features/products/productsApi";
import { RootState, useAppDispatch } from "../App/Store";
import Button from "./ui/Button";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { id, title, price, image_url } = product;
  const dispatch = useAppDispatch();

  // ✅ جلب الكمية من الريدوكس
  const productQty = useSelector(
    (state: RootState) =>
      state.cart.cartItems.find((item) => item.id === id)?.qty || 0
  );

  return (
    <div className="bg-white shadow rounded p-4 relative">
      <span className="absolute top-2 left-2 bg-black text-white text-xs px-2 py-1 rounded">
        {10}% OFF
      </span>

      <img
        src={image_url ?? "https://via.placeholder.com/600x400?text=No+Image"}
        alt={title}
        className="h-40 object-contain mx-auto"
      />
      <h3 className="mt-2 text-sm font-semibold">{title}</h3>

      <p className="text-xl font-bold">${price} </p>

      {/* ✅ الزر يتغير تلقائيًا بناءً على الكمية */}
      {productQty > 0 ? (
        <>
          <span className="absolute top-2 right-2 bg-black text-white text-xs px-2 py-1 rounded">
            {productQty} in Cart
          </span>
          <div className="flex items-center justify-center gap-4 mt-4">
            <Button
              onClick={() => dispatch(removeItemFromCartAction(product))}
              size="sm"
              className="rounded-full w-8 h-8 flex items-center justify-center text-lg">
              −
            </Button>

            <span className="min-w-[80px] text-center bg-black text-white text-sm px-3 py-1 rounded">
              {productQty} in Cart
            </span>

            <Button
              onClick={() => dispatch(addItemToCartAction(product))}
              size="sm"
              className="rounded-full w-8 h-8 flex items-center justify-center text-lg">
              +
            </Button>
          </div>
        </>
      ) : (
        <Button
          onClick={() => dispatch(addItemToCartAction(product))}
          fullWidth
          size={"sm"}
          className="mt-3">
          Add to Cart 🛒
        </Button>
      )}

      <Link
        to={`/product/${id}`}
        className="block w-full mt-2 bg-gray-900 text-white text-center py-2 rounded hover:bg-gray-800">
        View Details
      </Link>
    </div>
  );
}
