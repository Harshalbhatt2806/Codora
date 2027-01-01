import type { Metadata } from "next";
import { Clock, Globe, Mail } from "lucide-react";
import { siteConfig } from "@config";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.siteName}.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">Contact</p>
      <h1 className="mt-1.5 text-3xl font-bold text-fg sm:text-4xl">Get in touch</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
        Have a question about a lesson, spotted a typo, or want to suggest a new tutorial topic? Send a message below.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4">
          <div className="surface-card p-5">
            <Mail className="h-5 w-5 text-primary" />
            <h2 className="mt-3 text-sm font-bold text-fg">Email</h2>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="mt-1 block break-all text-sm text-primary hover:underline"
            >
              {siteConfig.contact.email}
            </a>
          </div>

          <div className="surface-card p-5">
            <Clock className="h-5 w-5 text-primary" />
            <h2 className="mt-3 text-sm font-bold text-fg">Typical Response</h2>
            <p className="mt-1 text-sm text-muted">{siteConfig.contact.responseTime}</p>
          </div>

          <div className="surface-card p-5">
            <Globe className="h-5 w-5 text-primary" />
            <h2 className="mt-3 text-sm font-bold text-fg">Availability</h2>
            <p className="mt-1 text-sm text-muted">{siteConfig.contact.locationNote}</p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
