import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

type LoginFormInputs = {
  email: string;
  password: string;
};

export default function Login() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginFormInputs>();

  const onSubmit = async ({ email, password }: LoginFormInputs) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError("root", { message: error.message });
        return;
      }

      if (!data.session) {
        alert("تسجيل الدخول تم، برجاء تأكيد البريد الإلكتروني أولًا.");
        return;
      }

      localStorage.setItem("sb_access_token", data.session.access_token);
      localStorage.setItem("sb_refresh_token", data.session.refresh_token);
      localStorage.setItem("sb_email", data.session.user?.email ?? "");
      navigate("/");
    } catch (e: any) {
      setError("root", { message: e?.message ?? "حدث خطأ غير متوقع" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-2xl font-semibold mb-4 text-center">Log in</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="Email"
              className="w-full p-2 border rounded"
              {...register("email", {
                required: "Email required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid mail format",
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
                required: "Password required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters long",
                },
              })}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Root error */}
          {errors.root?.message && (
            <p className="text-red-600 text-sm">{errors.root.message}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gray-900 text-white py-2 rounded hover:bg-gray-800 disabled:opacity-50">
            {isSubmitting ? "Logging in..." : "Logging in"}
          </button>

          <p className="text-sm text-gray-500 text-center">
            ليس لديك حساب؟{" "}
            <Link to="/register" className="text-blue-500">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
