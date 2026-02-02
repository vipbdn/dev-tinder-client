import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[var(--color-bg-950)] overflow-hidden">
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

      {/* Content */}
      <div className="relative z-10 max-w-xl w-full text-center px-6">
        <div className="bg-[var(--color-bg-900)] border border-neutral-800 rounded-[var(--radius-large)] p-10 shadow-2xl">
          {/* Code-style badge */}
          <span className="inline-block mb-4 px-3 py-1 text-xs font-mono rounded border border-neutral-700 text-neutral-400 bg-[var(--color-bg-950)]">
            ERROR 404
          </span>

          <h1 className="text-5xl font-heading font-bold text-white mb-4">
            Page Not Found
          </h1>

          <p className="text-neutral-400 mb-8 leading-relaxed">
            Looks like you tried to access a route that doesn’t exist.
            <br />
            The compiler couldn’t resolve this path 😅
          </p>

          <div className="flex justify-center gap-4">
            <Link
              to="/"
              className="
                px-6 py-3 text-sm font-semibold rounded-[var(--radius-small)]
                bg-[var(--color-primary-600)]
                hover:bg-[var(--color-primary-500)]
                text-white
                transition
                shadow-[0_0_12px_rgba(34,197,94,0.5)]
              "
            >
              Go Home
            </Link>

            <Link
              to="/login"
              className="
                px-6 py-3 text-sm font-semibold rounded-[var(--radius-small)]
                border border-neutral-700
                text-neutral-300
                hover:border-[var(--color-primary-500)]
                hover:text-[var(--color-primary-500)]
                transition
              "
            >
              Login
            </Link>
          </div>

          {/* Dev joke */}
          <p className="mt-8 text-xs font-mono text-neutral-500">
            <span className="text-[var(--color-primary-500)]">console.log</span>
            ( "Maybe check your routes?" )
          </p>
        </div>
      </div>
    </section>
  );
};

export default NotFoundPage;
