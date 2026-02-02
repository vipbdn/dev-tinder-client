import { Link } from "react-router-dom";

const LoginPage = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-[var(--color-bg-950)] overflow-hidden">
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Subtle primary glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[rgba(34,197,94,0.12)] via-transparent to-transparent" />

      {/* Login Card */}
      <div className="relative z-10 max-w-md w-full space-y-8 bg-[var(--color-bg-900)] p-10 rounded-[var(--radius-large)] border border-neutral-800 shadow-2xl">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-heading font-bold text-white">
            Welcome back
          </h2>
          <p className="mt-2 text-sm text-neutral-400">
            Or{" "}
            <Link
              to="/register"
              className="font-medium text-[var(--color-primary-500)] hover:text-[var(--color-primary-400)]"
            >
              create a new account
            </Link>
          </p>
        </div>

        {/* Form */}
        <form className="mt-8 space-y-6">
          <div className="rounded-md shadow-sm -space-y-px">
            <input
              type="email"
              placeholder="Email address"
              className="
                block w-full px-3 py-3
                border border-neutral-700
                bg-[var(--color-bg-950)]
                text-white
                rounded-t-md
                focus:outline-none
                focus:ring-2 focus:ring-[var(--color-primary-500)]
              "
            />
            <input
              type="password"
              placeholder="Password"
              className="
                block w-full px-3 py-3
                border border-neutral-700
                bg-[var(--color-bg-950)]
                text-white
                rounded-b-md
                focus:outline-none
                focus:ring-2 focus:ring-[var(--color-primary-500)]
              "
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-neutral-400">
              <input
                type="checkbox"
                className="
                  h-4 w-4 rounded
                  bg-[var(--color-bg-950)]
                  border-neutral-700
                  text-[var(--color-primary-600)]
                "
              />
              Remember me
            </label>

            <a className="text-[var(--color-primary-500)] hover:text-[var(--color-primary-400)] cursor-pointer">
              Forgot password?
            </a>
          </div>

          <button
            type="button"
            className="
              w-full py-3 font-bold
              rounded-[var(--radius-small)]
              bg-[var(--color-primary-600)]
              hover:bg-[var(--color-primary-500)]
              shadow-[0_0_10px_rgba(34,197,94,0.5)]
              transition-all
            "
          >
            Sign in
          </button>
        </form>
      </div>
    </section>
  );
};

export default LoginPage;
