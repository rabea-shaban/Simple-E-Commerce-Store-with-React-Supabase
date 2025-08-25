import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  addItemToCartAction,
  CartSelector,
  removeItemFromCartAction,
} from "../App/features/Cart/CartSlice";
import { useAppDispatch } from "../App/Store";
import Button from "../components/ui/Button";

export const Cart = () => {
  const dispatch = useAppDispatch();
  const { cartItems } = useSelector(CartSelector);

  const getTotalPrice = () =>
    cartItems.reduce(
      (total: number, item: IProduct) => total + item.price * item.qty,
      0
    );

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center px-4 text-center">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-lg text-gray-600 mb-8 max-w-md">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link
          to="/"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-md transition duration-200">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto mt-10 px-4">
      <div className="flex flex-col lg:flex-row gap-8 shadow-md">
        {/* Left - Product List */}
        <div className="w-full lg:w-3/4 bg-white px-6 py-8 rounded-md">
          <div className="flex justify-between border-b pb-6">
            <h1 className="font-semibold text-2xl">Shopping Cart</h1>
            <h2 className="font-medium text-xl text-gray-700">
              {cartItems.length} Items
            </h2>
          </div>

          <div className="hidden md:flex mt-8 mb-4 text-xs uppercase text-gray-500 font-semibold">
            <div className="w-2/5">Product Details</div>
            <div className="w-1/5 text-center">Quantity</div>
            <div className="w-1/5 text-center">Price</div>
            <div className="w-1/5 text-center">Total</div>
          </div>

          {cartItems.map((item: IProduct) => (
            <div
              key={item.id}
              className="flex items-center py-6 border-t gap-4 flex-col md:flex-row">
              {/* Product Info */}
              <div className="flex w-full md:w-2/5 gap-4 items-center">
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="w-20 h-20 object-contain"
                />
                <span className="font-medium text-sm">{item.title}</span>
              </div>

              {/* Quantity */}
              <div className="w-full md:w-1/5 flex justify-center">
                <div className="flex items-center gap-4">
                  <Button
                    onClick={() => dispatch(removeItemFromCartAction(item))}
                    size="sm"
                    className="rounded-full w-8 h-8 flex items-center justify-center text-lg">
                    −
                  </Button>
                  <span className="min-w-[60px] text-center bg-gray-800 text-white text-sm px-3 py-1 rounded">
                    {item.qty}
                  </span>
                  <Button
                    onClick={() => dispatch(addItemToCartAction(item))}
                    size="sm"
                    className="rounded-full w-8 h-8 flex items-center justify-center text-lg">
                    +
                  </Button>
                </div>
              </div>

              {/* Price */}
              <div className="w-full md:w-1/5 text-center text-sm text-gray-700 font-semibold">
                ${item.price.toFixed(2)}
              </div>

              {/* Total */}
              <div className="w-full md:w-1/5 text-center text-sm font-semibold">
                ${(item.price * item.qty).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        {/* Right - Order Summary */}
        <div className="w-full lg:w-1/4 bg-white px-6 py-8 rounded-md shadow-md h-fit">
          <h2 className="font-semibold text-2xl border-b pb-4 mb-6">
            Order Summary
          </h2>

          <div className="flex justify-between mb-4">
            <span className="text-sm font-medium text-gray-600">
              Items ({cartItems.length})
            </span>
            <span className="text-sm font-semibold">
              ${getTotalPrice().toFixed(2)}
            </span>
          </div>

          <div className="border-t pt-4 mt-4">
            <div className="flex justify-between text-sm font-semibold mb-6">
              <span>Total</span>
              <span>${getTotalPrice().toFixed(2)}</span>
            </div>

            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 text-sm font-semibold rounded-md transition duration-200">
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
