const ContactPage = () => {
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

      <div className="relative z-10 max-w-xl mx-auto bg-[var(--color-bg-900)] p-10 rounded-lg border border-neutral-800">
        <h1 className="text-3xl font-[var(--font-heading-name)] font-bold text-white mb-4">
          Contact Us
        </h1>

        <p className="text-neutral-400 text-sm mb-6">
          Have feedback, feature ideas, or need support? We’d love to hear from
          you.
        </p>

        <form className="space-y-4">
          <input
            placeholder="Your email"
            className="w-full px-3 py-3 bg-[var(--color-bg-950)] border border-neutral-700 text-white rounded-md"
          />

          <textarea
            rows="4"
            placeholder="Your message"
            className="w-full px-3 py-3 bg-[var(--color-bg-950)] border border-neutral-700 text-white rounded-md"
          />

          <button
            className="
              w-full py-3 font-bold rounded-md
              bg-[var(--color-primary-600)]
              hover:bg-[var(--color-primary-500)]
              shadow-[0_0_10px_rgba(34,197,94,0.5)]
            "
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactPage;
