"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Code2,
  Compass,
  FolderKanban,
  HelpCircle,
  Layers,
  Play,
  Sparkles,
  Zap,
} from "lucide-react";
import { siteConfig } from "@config";
import { ALL_LANGUAGES, CATEGORIES, getTotalStats } from "@/content";
import { useProgress } from "@/components/ProgressProvider";
import { ScrollReveal } from "@/components/ScrollReveal";
import { LanguageCard } from "@/components/LanguageCard";
import { LiveCodeEditor } from "@/components/LiveCodeEditor";

const FEATURED_SLUGS = ["html", "css", "javascript", "python", "react", "sql", "docker", "mern"];

const HERO_EDITOR_STARTER = {
  html: `<div class="welcome">
  <span class="pill">Interactive Preview</span>
  <h2>Welcome to Learning</h2>
  <p>Edit HTML, CSS, or JS and hit Run.</p>
  <button id="demoBtn">Run greeting</button>
</div>`,
  css: `body {
  margin: 0;
  min-height: 92vh;
  display: grid;
  place-items: center;
  font-family: system-ui, sans-serif;
  background: #0f172a;
  color: #f8fafc;
}
.welcome {
  text-align: center;
  padding: 1.75rem;
  border-radius: 1rem;
  background: #17223a;
  border: 1px solid #2b3c60;
  max-width: 300px;
}
.pill {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #2dd4bf;
  font-weight: 700;
}
button {
  margin-top: 0.75rem;
  background: #2dd4bf;
  color: #042f2e;
  border: 0;
  border-radius: 0.6rem;
  padding: 0.55rem 1rem;
  font-weight: 700;
  cursor: pointer;
}`,
  js: `let count = 0;
document.getElementById("demoBtn").addEventListener("click", () => {
  count += 1;
  console.log("Greeting triggered #" + count);
});`,
};

export function HomeClient() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { progress, hydrated } = useProgress();
  const stats = getTotalStats();
  const featured = FEATURED_SLUGS.map((s) => ALL_LANGUAGES.find((l) => l.slug === s)).filter(
    (item): item is (typeof ALL_LANGUAGES)[number] => Boolean(item)
  );
  const lastVisited = hydrated
    ? ALL_LANGUAGES.find((l) => l.slug === progress.lastVisitedSlug)
    : undefined;

  useEffect(() => {
    if (!heroRef.current || !siteConfig.features.enableAnimations) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".hero-stagger", {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform",
        });

        gsap.to(".hero-float", {
          y: -10,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }, heroRef);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const completedCount = hydrated ? progress.completedLessons.length : 0;
  const bookmarkCount = hydrated ? progress.bookmarks.length : 0;
  const overallPct = Math.round((completedCount / stats.totalLanguages) * 100);

  return (
    <div>
      {/* Hero section */}
      <section ref={heroRef} className="bg-hero-grid relative overflow-hidden border-b border-border/70">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[720px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background: "radial-gradient(circle, var(--color-primary), var(--color-secondary) 60%, transparent 75%)",
          }}
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="hero-stagger inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              {stats.totalLanguages} structured guides · No login required
            </span>

            <h1 className="hero-stagger mt-6 text-4xl font-bold leading-[1.08] text-fg sm:text-5xl lg:text-6xl">
              Master coding with <span className="gradient-text">clear lessons</span> &amp; real projects.
            </h1>

            <p className="hero-stagger mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.siteTagline} Explore frontend, backend, databases, mobile, systems,
              DevOps, and full-stack tracks with interactive quizzes, interview Q&amp;A,
              cheat sheets, and a live browser code editor.
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap gap-3">
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-fg shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-95"
              >
                Explore All Courses
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/roadmaps"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-6 py-3 text-sm font-semibold text-fg transition-colors hover:border-primary/60"
              >
                <Compass className="h-4 w-4 text-primary" />
                View Roadmaps
              </Link>
              <Link
                href="/courses/html#live-editor"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-fg transition-colors hover:border-primary/60"
              >
                <Play className="h-4 w-4 text-secondary" />
                Try Live Editor
              </Link>
            </div>

            <dl className="hero-stagger mt-10 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "Topics", value: stats.totalLanguages },
                { label: "Quizzes", value: `${stats.totalQuizzes}+` },
                { label: "Projects", value: `${stats.totalProjects}+` },
                { label: "Cheat Rows", value: `${stats.totalCheatItems}+` },
              ].map((stat) => (
                <div key={stat.label} className="surface-card px-4 py-3">
                  <dt className="text-xs font-medium text-muted">{stat.label}</dt>
                  <dd className="mt-1 text-2xl font-bold text-fg">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Floating code visual */}
          <div className="hero-stagger hero-float lg:col-span-5">
            <div className="surface-card overflow-hidden shadow-glow">
              <div className="flex items-center justify-between border-b border-border bg-surface-elevated px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="font-mono text-xs text-muted">learning-path.ts</span>
              </div>
              <pre className="code-scroll overflow-x-auto bg-[#0b1220] p-5 font-mono text-[12.5px] leading-relaxed text-slate-100">
{`const track = {
  frontend: ["HTML", "CSS", "JS", "React"],
  backend:  ["Node.js", "Python", "Go", "Rust"],
  data:     ["SQL", "PostgreSQL", "MongoDB"],
  mobile:   ["Flutter", "Kotlin", "Swift"],
  practice: ["Quizzes", "Projects", "Cheat Sheets"],
};

function start(topic: string) {
  return \`Ready to master \${topic}!\`;
}

console.log(start("Full Stack"));`}
              </pre>
              <div className="flex items-center justify-between border-t border-border bg-surface px-4 py-3 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  Saved in your browser
                </span>
                <span className="font-mono text-primary">Output: Ready!</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Browser-saved progress strip (only appears once user interacts) */}
      {hydrated && (completedCount > 0 || bookmarkCount > 0 || lastVisited) && (
        <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
          <div className="surface-card flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Your Browser Progress
              </p>
              <p className="text-sm font-medium text-fg">
                {completedCount} of {stats.totalLanguages} lessons completed ({overallPct}%) ·{" "}
                {bookmarkCount} bookmarked
              </p>
              <div className="mt-2 h-2 w-64 max-w-full overflow-hidden rounded-full bg-surface-elevated">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${overallPct}%` }}
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {lastVisited && (
                <Link
                  href={`/courses/${lastVisited.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-fg hover:opacity-90"
                >
                  Continue {lastVisited.name}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
              <Link
                href="/courses?bookmarked=1"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-bg px-4 py-2 text-xs font-semibold text-fg hover:border-primary/60"
              >
                <Bookmark className="h-3.5 w-3.5" />
                Bookmarks
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Categories grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Learning Tracks
            </p>
            <h2 className="mt-1.5 text-3xl font-bold text-fg">Browse by discipline</h2>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            View all {stats.totalLanguages} topics
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <ScrollReveal
          stagger={0.07}
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {CATEGORIES.map((cat) => {
            const count = ALL_LANGUAGES.filter((l) => l.category === cat.id).length;
            return (
              <Link
                key={cat.id}
                href={`/courses?category=${cat.id}`}
                className="surface-card surface-card-hover group flex flex-col p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white"
                    style={{ backgroundColor: cat.accent }}
                  >
                    <Layers className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-surface-elevated px-2.5 py-1 text-xs font-semibold text-muted">
                    {count} {count === 1 ? "topic" : "topics"}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-fg transition-colors group-hover:text-primary">
                  {cat.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {cat.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  Open track
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </ScrollReveal>
      </section>

      {/* Featured courses */}
      <section className="border-y border-border/70 bg-surface-elevated/35 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Popular Starting Points
              </p>
              <h2 className="mt-1.5 text-3xl font-bold text-fg">Featured languages &amp; stacks</h2>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              See full catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <ScrollReveal
            stagger={0.05}
            className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {featured.map((lang) => (
              <LanguageCard key={lang.slug} lang={lang} />
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Live Editor teaser */}
      {siteConfig.features.enableLiveEditor && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Hands-On Practice
            </p>
            <h2 className="mt-1.5 text-3xl font-bold text-fg">
              Edit HTML, CSS &amp; JavaScript live
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              Experiment directly inside your browser with instant sandboxed previews and a built-in console panel — no setup required.
            </p>
          </div>
          <ScrollReveal>
            <LiveCodeEditor starter={HERO_EDITOR_STARTER} heading="Interactive Quick Sandbox" />
          </ScrollReveal>
        </section>
      )}

      {/* What every guide includes */}
      <section className="border-t border-border/70 bg-surface-elevated/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Consistent Format
            </p>
            <h2 className="mt-1.5 text-3xl font-bold text-fg">
              Everything you need inside every guide
            </h2>
          </div>

          <ScrollReveal
            stagger={0.07}
            className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              {
                icon: Code2,
                title: "Simple Theory & Code",
                desc: "Plain-English explanations paired with copy-ready code snippets and expected output.",
              },
              {
                icon: HelpCircle,
                title: "Quizzes & Interview Q&A",
                desc: "Instant quiz scoring saved in your browser plus expandable beginner-to-advanced Q&A.",
              },
              {
                icon: Compass,
                title: "Checkable Roadmaps",
                desc: "Step-by-step milestone checklists so you always know what to learn next.",
              },
              {
                icon: FolderKanban,
                title: "Real Project Ideas",
                desc: "Beginner, intermediate, and advanced builds to turn theory into portfolio work.",
              },
            ].map((item) => (
              <div key={item.title} className="surface-card p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-fg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
              </div>
            ))}
          </ScrollReveal>

          {/* Bottom CTA */}
          <ScrollReveal className="mt-14">
            <div className="surface-card relative overflow-hidden p-8 text-center sm:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-10"
                style={{
                  background: "linear-gradient(120deg, var(--color-primary), var(--color-secondary), var(--color-accent))",
                }}
              />
              <div className="relative mx-auto max-w-2xl">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                  <Zap className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-2xl font-bold text-fg sm:text-3xl">
                  Pick a topic and build your first project today
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  No sign-ups, no paywalls, and no distractions. Everything saves neatly inside your own browser.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <Link
                    href="/courses"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-fg hover:opacity-90"
                  >
                    Start Learning
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/quizzes"
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-bg px-6 py-3 text-sm font-semibold text-fg hover:border-primary/60"
                  >
                    Take a Quiz
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
