export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Get in Touch</h1>

      <section className="space-y-6 text-lg leading-relaxed mb-12">
        <p>
          I’m always open to discussing new projects, collaborations, or simply connecting with fellow developers and designers.
        </p>
        <p>
          The best way to reach me is by sending an email. I’ll do my best to respond promptly.
        </p>
      </section>

      {/* Simple Mailto Link per PRD section 7.6 */}
      <section className="p-8 border border-[var(--color-grey)] rounded-lg bg-[var(--color-white)] dark:bg-[var(--background)] text-center">
        <h2 className="text-2xl font-semibold mb-4">Email Me</h2>
        <p className="mb-6 text-[var(--color-grey)]">
          Click the link below to open your default email client:
        </p>
        <a
          href="mailto:naman@example.com"
          className="btn btn-primary text-xl px-8 py-4 inline-block font-semibold"
        >
          naman@example.com
        </a>
      </section>

      <section className="mt-12 text-center text-[var(--color-grey)]">
        <p>
          Or find me on:
        </p>
        <div className="flex justify-center gap-6 mt-4">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            LinkedIn
          </a>
        </div>
      </section>
    </div>
  );
}