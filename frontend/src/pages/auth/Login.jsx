import {
  Eye,
  AlertTriangle,
} from "lucide-react";

const Login = () => {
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

            {/* Badge */}
            <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-[#c9e5d3]">
              Publishing support, connected
            </span>

            {/* Heading */}
            <h1 className="mt-5 text-[clamp(34px,4vw,54px)] font-medium leading-[1.08] tracking-[-2px]">
              One place for every
              <br />
              publishing
              <br />
              conversation.
            </h1>

            {/* Description */}
            <p className="mt-5 max-w-[480px] text-[15px] leading-[1.7] text-[#bfd0c6]">
              Authors can track books, royalties, and support requests.
              BookLeaf staff can manage and resolve every author query.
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
                <strong className="block text-white">
                  Secure role-based access
                </strong>

                for authors and BookLeaf staff
              </div>
            </div>
          </div>

          {/* Footer */}
          <small className="relative z-10 text-[10px] text-[#7e998a]">
            © 2025 BookLeaf Publishing
          </small>
        </section>


        {/* ================= RIGHT LOGIN PANEL ================= */}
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
                Welcome back
              </h2>

              <p className="text-sm text-[#66716b]">
                Use your BookLeaf account to continue to your workspace.
              </p>

            </div>


            {/* ================= FORM ================= */}
            <form className="flex flex-col gap-[17px]">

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
                    type="email"
                    placeholder="you@example.com"
                    className="w-full bg-transparent text-sm text-[#18211c] outline-none placeholder:text-[#909a94]"
                  />

                </div>

              </div>


              {/* Password */}
              <div>

                <div className="mb-1.5 flex items-center justify-between">

                  <label
                    htmlFor="password"
                    className="text-xs font-semibold text-[#18211c]"
                  >
                    Password
                  </label>

                  <button
                    type="button"
                    className="text-[11px] font-semibold text-[#2d6a4f] hover:underline"
                  >
                    Forgot password?
                  </button>

                </div>


                <div className="flex min-h-[50px] items-center rounded-lg border border-[#dfe5e1] bg-white px-3.5 transition focus-within:border-[#2d6a4f] focus-within:ring-4 focus-within:ring-[#2d6a4f]/10">

                  <input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    className="w-full bg-transparent text-sm text-[#18211c] outline-none placeholder:text-[#909a94]"
                  />

                  <button
                    type="button"
                    className="ml-2 shrink-0 text-[#18211c]"
                    aria-label="Show password"
                  >
                    <Eye
                      size={18}
                      strokeWidth={1.8}
                    />
                  </button>

                </div>

              </div>


              {/* Remember me */}
              <label className="flex cursor-pointer items-center gap-2 text-[11px] text-[#66716b]">

                <input
                  type="checkbox"
                  className="h-4 w-4 accent-[#2d6a4f]"
                />

                Keep me signed in on this device

              </label>


              {/* Login button */}
              <button
                type="submit"
                className="mt-0.5 flex min-h-[44px] w-full items-center justify-center rounded-lg border border-[#2d6a4f] bg-[#2d6a4f] px-4 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#22543d]"
              >
                Sign in to portal
              </button>


              {/* Preview access */}
              <div className="flex flex-col gap-1 rounded-lg bg-[#f6f8f6] px-3 py-2.5 text-[9px] leading-[1.45] text-[#66716b]">

                <strong className="text-[10px] text-[#18211c]">
                  Preview access
                </strong>

                <span>
                  Use any email for an author account, or an{" "}
                  <b className="font-semibold text-[#2d6a4f]">
                    @bookleaf.com
                  </b>{" "}
                  email for an admin account.
                </span>

                <span>
                  Password: any 4+ characters.
                </span>

              </div>

            </form>


            {/* Support */}
            <div className="mt-7 flex justify-center gap-2 border-t border-[#dfe5e1] pt-[18px] text-[10px] text-[#66716b]">

              <AlertTriangle
                size={18}
                strokeWidth={1.5}
              />

              <span>
                Having trouble signing in?{" "}
                <button
                  type="button"
                  className="font-semibold text-[#2d6a4f] hover:underline"
                >
                  Contact portal support
                </button>
              </span>

            </div>

          </div>

        </section>

      </div>
    </div>
  );
};

export default Login;