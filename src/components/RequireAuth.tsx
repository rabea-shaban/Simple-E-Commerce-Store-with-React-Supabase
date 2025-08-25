import { Navigate, Outlet, useLocation } from "react-router-dom";

export default function RequireAuth() {
  // بنقرأ التوكين من localStorage (أو من ستورك لو حابب)
  const token = localStorage.getItem("sb_access_token");
  const location = useLocation();

  if (!token) {
    // لو مفيش توكين → نرميه للوجين ونحتفظ بالمسار اللي كان رايحه
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />; // مسموح يكمل للرُوُت الداخلي
}
