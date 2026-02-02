const TermsPage = () => {
  return (
    <section className="min-h-screen px-6 py-20 bg-[var(--color-bg-950)]">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-[var(--font-heading-name)] font-bold text-white mb-6">
          Terms & Conditions
        </h1>

        <div className="space-y-6 text-neutral-400 text-sm leading-relaxed">
          <p>
            By accessing or using DevTinder, you agree to comply with these
            terms.
          </p>

          <p>
            DevTinder is a platform for professional developer networking.
            Misuse, spam, harassment, or impersonation is strictly prohibited.
          </p>

          <p>
            We reserve the right to suspend or terminate accounts that violate
            community guidelines.
          </p>

          <p>
            These terms may be updated periodically. Continued usage implies
            acceptance of the latest version.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TermsPage;
