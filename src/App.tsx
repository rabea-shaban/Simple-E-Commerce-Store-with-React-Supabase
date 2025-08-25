import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import RequireAuth from "./components/RequireAuth";
import { Cart } from "./pages/Cart";
import Home from "./pages/Home";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import ProductDetails from "./pages/ProductDetails";
import Register from "./pages/Register";

export default function App() {
  const email = localStorage.getItem("sb_email"); // تأكد إنك بتسجّله وقت اللوجين

  return (
    <>
      <Header />
      <main className="pt-16">
        {email && (
          <h3 className="text-2xl font-bold mb-4 text-center">
            Welcome {email}
          </h3>
        )}

        <Routes>
          {/* صفحات مفتوحة */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* صفحات محمية */}
          <Route element={<RequireAuth />}>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/product/:id" element={<ProductDetails />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
