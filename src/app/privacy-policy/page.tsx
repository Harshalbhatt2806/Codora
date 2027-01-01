import type { Metadata } from "next";
import { siteConfig } from "@config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.siteName}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">Legal</p>
      <h1 className="mt-1.5 text-3xl font-bold text-fg sm:text-4xl">Privacy Policy</h1>
      <p className="mt-2 text-xs text-muted">Last updated: {siteConfig.lastUpdated}</p>

      <div className="surface-card mt-8 space-y-6 p-6 text-sm leading-relaxed text-muted sm:p-8 sm:text-base">
        <section>
          <h2 className="text-lg font-bold text-fg">1. Overview</h2>
          <p className="mt-2">
            {siteConfig.siteName} is designed to work without user accounts, sign-ups, or a central database. We aim to keep data collection minimal and transparent.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-fg">2. Browser Storage (Local Data)</h2>
          <p className="mt-2">
            Your theme preference (light or dark mode), completed lessons, bookmarked guides, quiz best scores, checked roadmap steps, and marked project ideas are stored only inside your browser using localStorage. This information never leaves your device unless you clear or export it yourself.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-fg">3. Contact Messages</h2>
          <p className="mt-2">
            The contact form prepares an email in your own email client addressed to{" "}
            <a href={`mailto:${siteConfig.contact.email}`} className="text-primary hover:underline">
              {siteConfig.contact.email}
            </a>
            . Messages are not saved on this website.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-fg">4. Optional Advertising</h2>
          <p className="mt-2">
            Advertising slots remain disabled by default. If the site owner later enables third-party display ads in the site configuration, those advertising partners may use cookies or similar technologies to serve and measure ads in accordance with their own privacy policies and applicable consent laws.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-fg">5. External Links &amp; Fonts</h2>
          <p className="mt-2">
            When web font stylesheets are enabled in the site configuration, your browser may request font files from an external font host. Links to external sites are governed by their respective privacy terms.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-fg">6. Your Choices &amp; Questions</h2>
          <p className="mt-2">
            You can delete all saved site progress at any time by clearing localStorage / site data in your browser settings. For privacy questions, email{" "}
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
