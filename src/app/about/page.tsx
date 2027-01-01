import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, ShieldCheck, SlidersHorizontal, Smartphone } from "lucide-react";
import { siteConfig } from "@config";
import { getTotalStats } from "@/content";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.siteName}, its teaching approach, and browser-only privacy design.`,
};

export default function AboutPage() {
  const stats = getTotalStats();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">About</p>
      <h1 className="mt-1.5 text-3xl font-bold text-fg sm:text-4xl">
        About {siteConfig.siteName}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
        {siteConfig.siteDescription}
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Languages & Stacks", value: stats.totalLanguages },
          { label: "Code Examples", value: stats.totalExamples },
          { label: "Quiz Questions", value: stats.totalQuizzes },
          { label: "Project Ideas", value: stats.totalProjects },
        ].map((item) => (
          <div key={item.label} className="surface-card p-5 text-center">
            <p className="text-3xl font-bold text-fg">{item.value}</p>
            <p className="mt-1 text-xs font-medium text-muted">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {[
          {
            icon: BookOpen,
            title: "Structured for Clarity",
            text: "Every guide follows the same calm layout: plain-English summary, real uses, focused theory, annotated code, quick cheat sheets, quiz, interview Q&A, roadmap, and projects.",
          },
          {
            icon: ShieldCheck,
            title: "No Accounts or Tracking DB",
            text: "Your completed lessons, quiz scores, checked roadmap steps, and bookmarks remain solely in your browser's local storage — no sign-up wall required.",
          },
          {
            icon: Smartphone,
            title: "Built for Every Screen",
            text: "Clean responsive spacing, dark and light mode, accessible contrast, and full respect for reduced-motion preferences keep reading comfortable on mobile, tablet, and desktop.",
          },
          {
            icon: SlidersHorizontal,
            title: "Simple to Extend",
            text: "All branding, theme colors, fonts, navigation, footer links, and optional ad settings live in one config file, and each language resides in its own standalone content file.",
          },
        ].map((card) => (
          <div key={card.title} className="surface-card p-6">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <card.icon className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-lg font-bold text-fg">{card.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{card.text}</p>
          </div>
        ))}
      </div>

      <div className="surface-card mt-10 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold text-fg">Ready to dive in?</h2>
          <p className="mt-1 text-sm text-muted">
            Browse all {stats.totalLanguages} guides or reach out with questions via the contact page.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-fg hover:opacity-90"
          >
            Browse Courses
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-bg px-5 py-2.5 text-sm font-semibold text-fg hover:border-primary/60"
          >
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
