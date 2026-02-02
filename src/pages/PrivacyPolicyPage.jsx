const PrivacyPolicyPage = () => {
  return (
    <section className="min-h-screen px-6 py-20 bg-[var(--color-bg-950)]">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-[var(--font-heading-name)] font-bold text-white mb-6">
          Privacy Policy
        </h1>

        <div className="space-y-6 text-neutral-400 text-sm leading-relaxed">
          <p>
            Your privacy matters to us. DevTinder collects only the information
            required to provide core platform functionality.
          </p>

          <p>
            We do not sell user data. Messages and connections are private and
            visible only to intended participants.
          </p>

          <p>
            Security best practices are followed to protect user information.
          </p>

          <p>You may request account deletion at any time.</p>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicyPage;
