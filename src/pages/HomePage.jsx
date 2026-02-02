const HomePage = () => {
  return (
    <section className="flex-grow">
      {/* ================= HERO ================= */}
      <div className="relative overflow-hidden bg-[var(--color-bg-900)]">
        {/* Background layers */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-bg-900)] via-[var(--color-bg-900)] to-[var(--color-primary-900)] opacity-30" />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: "radial-gradient(#334155 1px, transparent 1px)",
              backgroundSize: "30px 30px",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex flex-col items-center text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-[var(--color-primary-500)]/30 bg-[var(--color-primary-500)]/10 text-[var(--color-primary-400)] text-xs font-medium mb-6 font-[var(--font-heading-name)]">
            <span className="flex h-2 w-2 rounded-full bg-[var(--color-primary-500)] mr-2 animate-pulse" />
            v2.0 Now Live: Pair Programming Mode
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl font-[var(--font-heading-name)] font-bold text-white mb-6 tracking-tight">
            Swipe. Connect. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary-400)] to-[var(--color-secondary-400)]">
              Code Together.
            </span>
          </h1>

          {/* Subtext */}
          <p className="mt-4 max-w-2xl text-xl text-neutral-400 mx-auto">
            The #1 platform for developers to find mentors, hackathon teammates,
            or co-founders. Stop coding alone.
          </p>

          {/* CTA */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-[var(--color-primary-600)] hover:bg-[var(--color-primary-500)] text-white font-bold rounded-[var(--radius-small)] shadow-[0_0_10px_rgba(34,197,94,0.5)] transition-all hover:-translate-y-1 text-lg">
              Start Matching
            </button>

            <button className="px-8 py-4 bg-[var(--color-bg-800)] hover:bg-neutral-700 text-white font-bold rounded-[var(--radius-small)] border border-neutral-700 transition-all text-lg flex items-center justify-center gap-2">
              Continue with GitHub
            </button>
          </div>

          {/* Mockup */}
          <div className="mt-16 relative w-full max-w-4xl mx-auto">
            <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-primary-500)] to-[var(--color-secondary-500)] rounded-[var(--radius-large)] blur opacity-30" />
            <div className="relative bg-[var(--color-bg-800)] rounded-[var(--radius-large)] border border-neutral-700 shadow-2xl overflow-hidden">
              <div className="flex items-center px-4 py-2 border-b border-neutral-700 bg-[var(--color-bg-950)]">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="ml-4 text-xs text-neutral-500 font-mono">
                  devtinder-app.tsx
                </div>
              </div>
              <img
                src="https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=1600&q=80"
                alt="App Dashboard"
                className="w-full h-auto opacity-80"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ================= FEATURES ================= */}
      <div className="bg-[var(--color-bg-950)] py-24 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-[var(--font-heading-name)] font-bold text-white">
              Why Developers Love Us
            </h2>
            <p className="mt-4 text-neutral-400">
              Built by devs, for devs. No recruiters allowed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 bg-[var(--color-bg-900)] rounded-[var(--radius-large)] border border-neutral-800 hover:border-[var(--color-primary-500)]/50 transition-colors group">
              <div className="w-12 h-12 bg-[var(--color-primary-900)]/50 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                ⚙️
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Stack-Based Matching
              </h3>
              <p className="text-neutral-400">
                Filter by languages, frameworks, and cloud providers.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 bg-[var(--color-bg-900)] rounded-[var(--radius-large)] border border-neutral-800 hover:border-[var(--color-secondary-500)]/50 transition-colors group">
              <div className="w-12 h-12 bg-[var(--color-secondary-900)]/50 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                🌿
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                GitHub Integration
              </h3>
              <p className="text-neutral-400">
                Showcase repos, stars, and contribution graphs.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 bg-[var(--color-bg-900)] rounded-[var(--radius-large)] border border-neutral-800 hover:border-[var(--color-accent-500)]/50 transition-colors group">
              <div className="w-12 h-12 bg-[var(--color-accent-500)]/20 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                ⚡
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Instant Collab
              </h3>
              <p className="text-neutral-400">
                Jump straight into shared editors or video calls.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[var(--color-bg-900)] border-t border-neutral-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0 gap-2">
            <span className="text-[var(--color-primary-500)] text-xl">
              {"</>"}
            </span>
            <span className="font-[var(--font-heading-name)] font-bold text-lg text-white">
              DevTinder
            </span>
          </div>

          <div className="flex space-x-6 text-neutral-400 text-sm">
            <a className="hover:text-white" href="#">
              About
            </a>
            <a className="hover:text-white" href="#">
              Privacy
            </a>
            <a className="hover:text-white" href="#">
              Terms
            </a>
            <a className="hover:text-white" href="#">
              Contact
            </a>
          </div>

          <div className="mt-4 md:mt-0 text-neutral-500 text-sm">
            © 2026 DevTinder Inc.
          </div>
        </div>
      </footer>
    </section>
  );
};

export default HomePage;
