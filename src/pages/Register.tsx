// src/pages/Register.tsx
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

type Inputs = {
  email: string;
  password: string;
  confirm: string;
};

export default function Register() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    setError,
    reset,
  } = useForm<Inputs>();
  const navigate = useNavigate();
  const pwd = watch("password");

  const onSubmit = async ({ email, password }: Inputs) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        // لو عامل Confirm Email في Supabase، خلّي redirect هنا:
        options: { emailRedirectTo: `${window.location.origin}/auth` },
      });
      if (error) throw error;

      // لو تأكيد الإيميل مفعّل → مفيش session وهنعرض رسالة نجاح
      if (!data.session) {
        reset();
        alert("تم إنشاء الحساب. افحص بريدك لتأكيد الإيميل ثم سجّل الدخول.");
        return;
      }

      // لو التأكيد مقفول وفي Session موجودة:
      navigate("/");
    } catch (e: any) {
      setError("root", { message: e?.message ?? "حدث خطأ غير متوقع" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-6 rounded shadow w-full max-w-sm">
        <h2 className="text-2xl font-semibold mb-4 text-center">إنشاء حساب</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="Email"
              className="w-full p-2 border rounded"
              {...register("email", {
                required: "البريد الإلكتروني مطلوب",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "صيغة البريد غير صحيحة",
                },
              })}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <input
              type="password"
              placeholder="Password"
              className="w-full p-2 border rounded"
              {...register("password", {
                required: "كلمة المرور مطلوبة",
                minLength: { value: 6, message: "الحد الأدنى 6 أحرف" },
              })}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full p-2 border rounded"
              {...register("confirm", {
                required: "تأكيد كلمة المرور مطلوب",
                validate: (v) => v === pwd || "كلمتا المرور غير متطابقتين",
              })}
            />
            {errors.confirm && (
              <p className="text-red-500 text-sm mt-1">
                {errors.confirm.message}
              </p>
            )}
          </div>

          {errors.root?.message && (
            <p className="text-red-600 text-sm">{errors.root.message}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gray-900 text-white py-2 rounded hover:bg-gray-800 disabled:opacity-50">
            {isSubmitting ? "جارٍ الإنشاء..." : "إنشاء حساب"}
          </button>

          <p className="text-sm text-center text-gray-600 mt-2">
            لديك حساب؟{" "}
            <Link to="/auth" className="text-gray-900 underline">
              تسجيل الدخول
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
