import type { Metadata } from "next";
import { siteConfig } from "@config";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for ${siteConfig.siteName}.`,
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">Legal</p>
      <h1 className="mt-1.5 text-3xl font-bold text-fg sm:text-4xl">Terms of Use</h1>
      <p className="mt-2 text-xs text-muted">Last updated: {siteConfig.lastUpdated}</p>

      <div className="surface-card mt-8 space-y-6 p-6 text-sm leading-relaxed text-muted sm:p-8 sm:text-base">
        <section>
          <h2 className="text-lg font-bold text-fg">1. Educational Purpose</h2>
          <p className="mt-2">
            All tutorials, code examples, cheat sheets, quizzes, roadmaps, and project ideas on {siteConfig.siteName} are provided for educational and learning purposes.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-fg">2. Code Examples &amp; Live Editor</h2>
          <p className="mt-2">
            You are welcome to study, modify, and reuse example snippets in your own learning projects. Always review and test any code thoroughly before using it in production systems. Do not run untrusted code in the live browser editor.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-fg">3. No Warranties</h2>
          <p className="mt-2">
            Content is provided &ldquo;as is&rdquo; without warranties of completeness, accuracy, or fitness for a particular purpose. Software ecosystems evolve rapidly, so always double-check official documentation when building production software.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-fg">4. Acceptable Use</h2>
          <p className="mt-2">
            Do not attempt to disrupt site availability, scrape content abusively, bypass sandbox safeguards, or misrepresent yourself when contacting the site owner.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-fg">5. Updates to Terms</h2>
          <p className="mt-2">
            These terms may be updated as new features or topics are added. Continued use of {siteConfig.siteName} after updates indicates acceptance of the revised terms.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-fg">6. Contact</h2>
          <p className="mt-2">
            Questions about these terms may be sent to{" "}
            <a href={`mailto:${siteConfig.contact.email}`} className="text-primary hover:underline">
              {siteConfig.contact.email}
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
