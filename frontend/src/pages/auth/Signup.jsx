import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      console.log("REGISTER REQUEST:", formData);

      const response = await api.post("/auth/register", formData);

      console.log("REGISTER STATUS:", response.status);
      console.log("REGISTER RESPONSE:", response.data);

      navigate("/");
    } catch (error) {
      console.error("REGISTER FAILED:", error);
      console.error("STATUS:", error.response?.status);
      console.error("DATA:", error.response?.data);
      console.error("MESSAGE:", error.message);

      setError(
        error.response?.data?.message ||
          "Unable to create account. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="grid min-h-screen lg:grid-cols-[45%_55%]">
        {/* ================= LEFT BRAND PANEL ================= */}
        <section className="relative hidden overflow-hidden bg-[#1f3e30] px-12 py-9 text-white lg:flex lg:flex-col">
          {/* Decorative circles */}
          <div className="pointer-events-none absolute -bottom-36 -right-48 h-[430px] w-[430px] rounded-full border border-white/[0.08]" />

          <div className="pointer-events-none absolute -bottom-24 -right-36 h-[330px] w-[330px] rounded-full border border-white/[0.08]" />

          {/* Logo */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="grid h-[36px] w-[36px] rotate-[-4deg] place-items-center rounded-[10px_10px_10px_3px] bg-[#2d6a4f]">
              <span className="block h-[17px] w-[11px] rotate-[18deg] rounded-b-[8px] border-2 border-t-0 border-white" />
            </div>

            <span className="font-['Manrope'] text-[21px] font-bold tracking-[-0.5px]">
              BookLeaf
            </span>
          </div>

          {/* Main content */}
          <div className="relative z-10 my-auto max-w-[540px]">
            <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-[#c9e5d3]">
              Join the BookLeaf portal
            </span>

            <h1 className="mt-5 text-[clamp(34px,4vw,54px)] font-medium leading-[1.08] tracking-[-2px]">
              Start your
              <br />
              publishing
              <br />
              journey.
            </h1>

            <p className="mt-5 max-w-[480px] text-[15px] leading-[1.7] text-[#bfd0c6]">
              Create your BookLeaf account and stay connected with your
              publishing journey, support requests, and important updates.
            </p>

            {/* Proof */}
            <div className="mt-9 flex items-center gap-3 border-t border-white/[0.12] pt-6">
              <div className="flex">
                <span className="grid h-[30px] w-[30px] place-items-center rounded-full border-2 border-[#1f3e30] bg-[#dae8de] text-[8px] font-bold text-[#22543d]">
                  AM
                </span>

                <span className="-ml-[7px] grid h-[30px] w-[30px] place-items-center rounded-full border-2 border-[#1f3e30] bg-[#dae8de] text-[8px] font-bold text-[#22543d]">
                  RK
                </span>

                <span className="-ml-[7px] grid h-[30px] w-[30px] place-items-center rounded-full border-2 border-[#1f3e30] bg-[#dae8de] text-[8px] font-bold text-[#22543d]">
                  BL
                </span>
              </div>

              <div className="text-[11px] leading-[1.5] text-[#b7c8be]">
                <strong className="block text-white">Simple and secure</strong>
                Create your account in a few steps
              </div>
            </div>
          </div>
        </section>

        {/* ================= RIGHT SIGNUP PANEL ================= */}
        <section className="grid min-h-screen place-items-center px-6 py-10 sm:px-10">
          <div className="w-full max-w-[390px]">
            {/* Mobile logo */}
            <div className="mb-14 flex items-center gap-3 lg:hidden">
              <div className="grid h-[34px] w-[34px] rotate-[-4deg] place-items-center rounded-[9px_9px_9px_3px] bg-[#2d6a4f]">
                <span className="block h-[16px] w-[10px] rotate-[18deg] rounded-b-[8px] border-2 border-t-0 border-white" />
              </div>

              <span className="font-['Manrope'] text-xl font-bold">
                BookLeaf
              </span>
            </div>

            {/* Heading */}
            <div className="mb-7">
              <p className="mb-3 text-[10px] font-bold tracking-[1.3px] text-[#2d6a4f]">
                BOOKLEAF PORTAL
              </p>

              <h2 className="mb-1.5 font-['Manrope'] text-[28px] font-medium tracking-[-0.7px] text-[#18211c]">
                Create your account
              </h2>

              <p className="text-sm text-[#66716b]">
                Create your BookLeaf account to get started.
              </p>
            </div>

            {/* ================= FORM ================= */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-[17px]">
              {error && (
                <div className="rounded-lg bg-red-50 px-3 py-2.5 text-[11px] text-red-600">
                  {error}
                </div>
              )}
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-xs font-semibold text-[#18211c]"
                >
                  Full name
                </label>

                <div className="flex min-h-[50px] items-center rounded-lg border border-[#dfe5e1] bg-white px-3.5 transition focus-within:border-[#2d6a4f] focus-within:ring-4 focus-within:ring-[#2d6a4f]/10">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    placeholder="Enter your name"
                    className="w-full bg-transparent text-sm text-[#18211c] outline-none placeholder:text-[#909a94]"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-semibold text-[#18211c]"
                >
                  Email address
                </label>

                <div className="flex min-h-[50px] items-center rounded-lg border border-[#dfe5e1] bg-white px-3.5 transition focus-within:border-[#2d6a4f] focus-within:ring-4 focus-within:ring-[#2d6a4f]/10">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="w-full bg-transparent text-sm text-[#18211c] outline-none placeholder:text-[#909a94]"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-xs font-semibold text-[#18211c]"
                >
                  Password
                </label>

                <div className="flex min-h-[50px] items-center rounded-lg border border-[#dfe5e1] bg-white px-3.5 transition focus-within:border-[#2d6a4f] focus-within:ring-4 focus-within:ring-[#2d6a4f]/10">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    placeholder="Create a password"
                    className="w-full bg-transparent text-sm text-[#18211c] outline-none placeholder:text-[#909a94]"
                  />

                  <button
                    type="button"
                    className="ml-2 shrink-0 text-[#18211c]"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} strokeWidth={1.8} />
                    ) : (
                      <Eye size={18} strokeWidth={1.8} />
                    )}
                  </button>
                </div>
              </div>

              {/* Signup button */}
              <button
                type="submit"
                disabled={loading}
                className="mt-0.5 flex min-h-[44px] w-full items-center justify-center rounded-lg border border-[#2d6a4f] bg-[#2d6a4f] px-4 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#22543d] cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="m-2 h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Creating account...
                  </>
                ) : (
                  "Create account"
                )}
              </button>

              {/* Login link */}
              <p className="text-center text-[11px] text-[#66716b]">
                Already have an account?{" "}
                <Link
                  to="/"
                  className="font-semibold text-[#2d6a4f] hover:underline"
                >
                  Sign in
                </Link>
              </p>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Signup;
