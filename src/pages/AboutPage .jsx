const AboutPage = () => {
  return (
    <section className="relative min-h-screen px-6 py-20 bg-[var(--color-bg-950)]">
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

      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-4xl font-[var(--font-heading-name)] font-bold text-white mb-6">
          About DevTinder
        </h1>

        <p className="text-neutral-400 leading-relaxed mb-6">
          DevTinder is a community-driven platform built for developers to
          discover, connect, collaborate, and grow together.
        </p>

        <p className="text-neutral-400 leading-relaxed mb-6">
          Whether you’re a frontend wizard, backend architect, or just starting
          your journey — DevTinder helps you find like-minded developers,
          exchange ideas, build projects, and create meaningful professional
          relationships.
        </p>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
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
    </section>
  );
};

export default AboutPage;
