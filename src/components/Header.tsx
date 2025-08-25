import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import { CartSelector } from "../App/features/Cart/CartSlice";

export default function Header() {
  const { cartItems } = useSelector(CartSelector);

  return (
    <header className="fixed top-0 left-0 w-full bg-gray-900 text-white shadow-md z-50">
      <div className="max-w-7xl  mx-auto px-4 py-3 flex items-center justify-between">
        <div className="font-bold text-2xl">LOGO</div>
        <nav className="space-x-6">
          <NavLink to="/" className="hover:underline">
            Home
          </NavLink>
          <NavLink to="/features" className="hover:underline">
            Features
          </NavLink>
          <NavLink to="/cart" className="hover:underline">
            Cart ({cartItems.length})
          </NavLink>
          <NavLink
            to="/login"
            className="bg-white text-gray-900 px-4 py-2 rounded-md font-medium hover:bg-gray-100 transition">
            Login
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
