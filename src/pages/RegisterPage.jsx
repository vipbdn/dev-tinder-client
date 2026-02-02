import { Link } from "react-router-dom";

const RegisterPage = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* CSS Grid background */}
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

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[var(--color-bg-950)] opacity-95" />

      {/* Subtle primary tint */}
      <div className="absolute inset-0 bg-gradient-to-br from-[rgba(34,197,94,0.12)] via-transparent to-transparent" />

      {/* Register Card */}
      <div className="relative z-10 max-w-md w-full space-y-8 bg-[var(--color-bg-900)] p-10 rounded-[var(--radius-large)] border border-neutral-800 shadow-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-[var(--font-heading-name)] font-bold text-white">
            Create Account
          </h2>
          <p className="mt-2 text-sm text-neutral-400">
            Join 50,000+ developers today
          </p>
        </div>

        {/* Form */}
        <form className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <input
              placeholder="First Name"
              className="block w-full px-3 py-3 border border-neutral-700 bg-[var(--color-bg-950)] text-white rounded-md focus:ring-2 focus:ring-[var(--color-primary-500)]"
            />
            <input
              placeholder="Last Name"
              className="block w-full px-3 py-3 border border-neutral-700 bg-[var(--color-bg-950)] text-white rounded-md focus:ring-2 focus:ring-[var(--color-primary-500)]"
            />
          </div>

          <input
            placeholder="Email address"
            className="block w-full px-3 py-3 border border-neutral-700 bg-[var(--color-bg-950)] text-white rounded-md focus:ring-2 focus:ring-[var(--color-primary-500)]"
          />

          <input
            type="password"
            placeholder="Password"
            className="block w-full px-3 py-3 border border-neutral-700 bg-[var(--color-bg-950)] text-white rounded-md focus:ring-2 focus:ring-[var(--color-primary-500)]"
          />

          {/* Tech stack */}
          <div>
            <p className="text-sm text-neutral-400 mb-2">Primary Tech Stack</p>

            <div className="flex flex-wrap gap-2">
              {["React", "Vue", "Node.js", "Python", "Rust"].map((tech) => (
                <span
                  key={tech}
                  className="
                    px-2 py-1 text-xs rounded
                    bg-[var(--color-bg-800)]
                    border border-neutral-700
                    text-neutral-300
                    hover:border-[var(--color-primary-500)]
                    hover:text-[var(--color-primary-500)]
                    cursor-pointer transition
                  "
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Submit */}
          <button
            className="
              w-full py-3 text-sm font-bold
              rounded-[var(--radius-small)]
              text-white
              bg-[var(--color-primary-600)]
              hover:bg-[var(--color-primary-500)]
              focus:outline-none
              focus:ring-2 focus:ring-[var(--color-primary-500)]
              shadow-[0_0_10px_rgba(34,197,94,0.5)]
              transition-all
            "
          >
            Complete Registration
          </button>
        </form>

        {/* Footer */}
        <div className="text-center text-sm text-neutral-500">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-[var(--color-primary-500)] hover:text-[var(--color-primary-400)]"
          >
            Login
          </Link>
        </div>
      </div>
    </section>
  );
};

export default RegisterPage;
