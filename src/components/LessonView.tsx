"use client";

import Link from "next/link";
import { useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Circle,
  Clock,
  Code2,
  Compass,
  FolderKanban,
  HelpCircle,
  Lightbulb,
  ListChecks,
  Printer,
  Sparkles,
} from "lucide-react";
import type { LanguageContent, ProjectIdea } from "@/types/content";
import { getCategoryById } from "@/content";
import { siteConfig } from "@config";
import { useProgress } from "./ProgressProvider";
import { CodeBlock } from "./CodeBlock";
import { LiveCodeEditor } from "./LiveCodeEditor";
import { QuizWidget } from "./QuizWidget";
import { InterviewAccordion } from "./InterviewAccordion";
import { AdSlot } from "./AdSlot";

interface LessonViewProps {
  lang: LanguageContent;
  prev: LanguageContent | null;
  next: LanguageContent | null;
}

function ProjectTier({
  label,
  tierKey,
  slug,
  items,
  badgeClass,
}: {
  label: string;
  tierKey: string;
  slug: string;
  items: ProjectIdea[];
  badgeClass: string;
}) {
  const { progress, hydrated, toggleProjectComplete } = useProgress();

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${badgeClass}`}>
          {label}
        </span>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((project) => {
          const projectKey = `${slug}:${tierKey}:${project.title}`;
          const done = hydrated && progress.completedProjects.includes(projectKey);
          return (
            <div key={project.title} className="surface-card flex flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <h4 className="text-base font-bold text-fg">{project.title}</h4>
                <button
                  type="button"
                  onClick={() => toggleProjectComplete(projectKey)}
                  className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    done
                      ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : "border-border bg-bg text-muted hover:border-primary/50 hover:text-fg"
                  }`}
                >
                  {done ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
                  {done ? "Built" : "Mark built"}
                </button>
              </div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap gap-1.5">
                  {project.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-surface-elevated px-2 py-0.5 font-medium text-fg"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <span className="text-muted">{project.estimatedTime}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function LessonView({ lang, prev, next }: LessonViewProps) {
  const { progress, hydrated, toggleLessonComplete, toggleBookmark, toggleRoadmapStep, markVisited } =
    useProgress();

  const category = getCategoryById(lang.category);
  const completed = hydrated && progress.completedLessons.includes(lang.slug);
  const bookmarked = hydrated && progress.bookmarks.includes(lang.slug);
  const doneSteps = hydrated ? progress.roadmapSteps[lang.slug] ?? [] : [];

  useEffect(() => {
    markVisited(lang.slug);
  }, [lang.slug, markVisited]);

  const showLiveEditor = Boolean(
    siteConfig.features.enableLiveEditor && lang.hasLiveEditor && lang.starterCode
  );

  const toc = [
    { id: "overview", label: "Summary & Uses" },
    { id: "theory", label: "Core Theory" },
    { id: "examples", label: "Code Examples" },
    ...(showLiveEditor ? [{ id: "live-editor", label: "Live Code Editor" }] : []),
    { id: "cheat-sheet", label: "Cheat Sheet" },
    { id: "quiz", label: "Short Quiz" },
    { id: "interview", label: "Interview Q&A" },
    { id: "roadmap", label: "Roadmap" },
    { id: "projects", label: "Project Ideas" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span>/</span>
        <Link href="/courses" className="hover:text-primary">Courses</Link>
        <span>/</span>
        <Link href={`/courses?category=${lang.category}`} className="hover:text-primary">
          {category?.name ?? lang.category}
        </Link>
        <span>/</span>
        <span className="font-medium text-fg">{lang.name}</span>
      </nav>

      {/* Main grid with sticky desktop sidebar */}
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Lesson article */}
        <article className="min-w-0 space-y-12 lg:col-span-9">
          {/* Header */}
          <header className="surface-card p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="inline-flex h-12 w-12 items-center justify-center rounded-xl font-mono text-sm font-bold text-white shadow-sm"
                style={{ backgroundColor: lang.badgeColor }}
              >
                {lang.shortName}
              </span>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-surface-elevated px-3 py-1 font-semibold text-fg">
                  {category?.name ?? lang.category}
                </span>
                <span className="rounded-full border border-border px-3 py-1 font-medium text-fg">
                  {lang.difficulty}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-muted">
                  <Clock className="h-3.5 w-3.5" />
                  {lang.estimatedMinutes} min
                </span>
              </div>
            </div>

            <h1 className="mt-5 text-3xl font-bold text-fg sm:text-4xl lg:text-5xl">
              {lang.name} Tutorial
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
              {lang.tagline}
            </p>

            {/* Primary lesson action buttons */}
            <div className="no-print mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => toggleLessonComplete(lang.slug)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                  completed
                    ? "bg-emerald-600 text-white hover:bg-emerald-700"
                    : "bg-primary text-primary-fg hover:opacity-90"
                }`}
              >
                {completed ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <Circle className="h-4 w-4" />
                )}
                {completed ? "Completed" : "Mark Lesson Complete"}
              </button>

              <button
                type="button"
                onClick={() => toggleBookmark(lang.slug)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  bookmarked
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-bg text-fg hover:border-primary/60"
                }`}
              >
                <Bookmark className={`h-4 w-4 ${bookmarked ? "fill-current" : ""}`} />
                {bookmarked ? "Bookmarked" : "Bookmark Lesson"}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-bg px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:border-primary/60 hover:text-fg"
              >
                <Printer className="h-4 w-4" />
                Print
              </button>
            </div>
          </header>

          {/* Summary & Uses */}
          <section id="overview" className="scroll-mt-24 space-y-6">
            <div>
              <h2 className="flex items-center gap-2 text-2xl font-bold text-fg">
                <Sparkles className="h-5 w-5 text-primary" />
                Summary &amp; Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">{lang.summary}</p>
            </div>

            <div className="surface-card p-6">
              <h3 className="text-base font-bold text-fg">Where {lang.name} is used</h3>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {lang.uses.map((use) => (
                  <li key={use} className="flex items-start gap-2.5 text-sm text-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{use}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Core Theory */}
          <section id="theory" className="scroll-mt-24 space-y-5">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-fg">
              <Lightbulb className="h-5 w-5 text-primary" />
              Simple Theory
            </h2>
            <div className="space-y-4">
              {lang.theory.map((section) => (
                <div key={section.title} className="surface-card p-6">
                  <h3 className="text-lg font-bold text-fg">{section.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                    {section.content}
                  </p>
                  {section.keyPoints && section.keyPoints.length > 0 && (
                    <ul className="mt-4 space-y-2 border-t border-border/70 pt-4">
                      {section.keyPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-sm text-fg/90">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Code Examples */}
          <section id="examples" className="scroll-mt-24 space-y-5">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-fg">
              <Code2 className="h-5 w-5 text-primary" />
              Code Examples
            </h2>
            <div className="space-y-6">
              {lang.codeExamples.map((ex) => (
                <CodeBlock
                  key={ex.title}
                  title={ex.title}
                  language={ex.language}
                  code={ex.code}
                  explanation={ex.explanation}
                  output={ex.output}
                />
              ))}
            </div>
          </section>

          {/* Live Code Editor for HTML, CSS, JavaScript */}
          {showLiveEditor && lang.starterCode && (
            <section id="live-editor" className="no-print scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-bold text-fg">Try It Live</h2>
              <p className="text-sm text-muted">
                Edit the HTML, CSS, or JavaScript below and see live updates instantly in the sandboxed preview.
              </p>
              <LiveCodeEditor
                starter={lang.starterCode}
                defaultTab={
                  lang.slug === "css" ? "css" : lang.slug === "javascript" ? "js" : "html"
                }
                heading={`${lang.name} Live Sandbox`}
              />
            </section>
          )}

          {/* In-lesson ad slot — hidden unless configured in site.config.ts, kept far from buttons */}
          <AdSlot slot="inLesson" className="px-0 sm:px-0" />

          {/* Cheat Sheet Quick Reference */}
          <section id="cheat-sheet" className="scroll-mt-24 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-bold text-fg">Quick Cheat Sheet</h2>
              <Link
                href="/cheat-sheets"
                className="text-xs font-semibold text-primary hover:underline"
              >
                Open all cheat sheets →
              </Link>
            </div>
            <div className="surface-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-surface-elevated/80 text-xs uppercase tracking-wider text-muted">
                      <th className="px-4 py-3 font-semibold">Topic</th>
                      <th className="px-4 py-3 font-semibold">Syntax</th>
                      <th className="px-4 py-3 font-semibold">Note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lang.cheatSheet.map((row) => (
                      <tr key={row.topic} className="border-b border-border/70 last:border-b-0">
                        <td className="px-4 py-3 font-medium text-fg">{row.topic}</td>
                        <td className="px-4 py-3">
                          <code className="rounded bg-surface-elevated px-2 py-0.5 font-mono text-xs text-primary">
                            {row.syntax}
                          </code>
                        </td>
                        <td className="px-4 py-3 text-muted">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Quiz */}
          <section id="quiz" className="scroll-mt-24 space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-fg">
              <HelpCircle className="h-5 w-5 text-primary" />
              Short Quiz
            </h2>
            <QuizWidget slug={lang.slug} title={`${lang.name} Quiz`} questions={lang.quiz} />
          </section>

          {/* Interview Questions */}
          <section id="interview" className="scroll-mt-24 space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-fg">
              <ListChecks className="h-5 w-5 text-primary" />
              Interview Questions
            </h2>
            <InterviewAccordion questions={lang.interviewQuestions} />
          </section>

          {/* Roadmap */}
          <section id="roadmap" className="scroll-mt-24 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-2xl font-bold text-fg">
                <Compass className="h-5 w-5 text-primary" />
                {lang.name} Learning Roadmap
              </h2>
              <span className="text-xs font-medium text-muted">
                {doneSteps.length} / {lang.roadmap.length} steps checked
              </span>
            </div>

            <div className="space-y-3">
              {lang.roadmap.map((step) => {
                const checked = doneSteps.includes(step.step);
                return (
                  <div
                    key={step.step}
                    className={`surface-card flex gap-4 p-5 transition-colors ${
                      checked ? "border-emerald-500/40 bg-emerald-500/5" : ""
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleRoadmapStep(lang.slug, step.step)}
                      className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold transition-colors ${
                        checked
                          ? "border-emerald-500 bg-emerald-500 text-white"
                          : "border-border bg-surface-elevated text-fg hover:border-primary"
                      }`}
                      aria-label={`Mark roadmap step ${step.step} ${checked ? "incomplete" : "complete"}`}
                    >
                      {checked ? "✓" : step.step}
                    </button>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base font-bold text-fg">{step.title}</h3>
                      <p className="mt-1 text-sm text-muted">{step.description}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {step.topics.map((topic) => (
                          <span
                            key={topic}
                            className="rounded-md bg-surface-elevated px-2 py-0.5 text-xs font-medium text-fg"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Projects */}
          <section id="projects" className="scroll-mt-24 space-y-6">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-fg">
              <FolderKanban className="h-5 w-5 text-primary" />
              Project Ideas
            </h2>
            <ProjectTier
              label="Beginner"
              tierKey="beginner"
              slug={lang.slug}
              items={lang.projects.beginner}
              badgeClass="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
            />
            <ProjectTier
              label="Intermediate"
              tierKey="intermediate"
              slug={lang.slug}
              items={lang.projects.intermediate}
              badgeClass="bg-amber-500/10 text-amber-600 dark:text-amber-400"
            />
            <ProjectTier
              label="Advanced"
              tierKey="advanced"
              slug={lang.slug}
              items={lang.projects.advanced}
              badgeClass="bg-rose-500/10 text-rose-600 dark:text-rose-400"
            />
          </section>

          {/* Previous / Next Navigation */}
          <nav
            aria-label="Adjacent lessons"
            className="no-print grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
          >
            {prev ? (
              <Link
                href={`/courses/${prev.slug}`}
                className="surface-card surface-card-hover flex items-center gap-3 p-4"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 text-primary" />
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-muted">Previous</p>
                  <p className="truncate font-semibold text-fg">{prev.name}</p>
                </div>
              </Link>
            ) : (
              <div />
            )}
            {next && (
              <Link
                href={`/courses/${next.slug}`}
                className="surface-card surface-card-hover flex items-center justify-end gap-3 p-4 text-right"
              >
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-muted">Next</p>
                  <p className="truncate font-semibold text-fg">{next.name}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-primary" />
              </Link>
            )}
          </nav>
        </article>

        {/* Sticky Desktop Sidebar */}
        <aside className="no-print hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 space-y-6">
            <div className="surface-card p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                On this page
              </p>
              <ul className="mt-3 space-y-1.5">
                {toc.map((entry) => (
                  <li key={entry.id}>
                    <a
                      href={`#${entry.id}`}
                      className="block rounded-lg px-2.5 py-1.5 text-sm text-muted transition-colors hover:bg-surface-elevated hover:text-primary"
                    >
                      {entry.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Desktop sidebar ad slot — hidden unless configured in site.config.ts */}
            <AdSlot slot="sidebar" className="my-0 px-0 sm:px-0" />
          </div>
        </aside>
      </div>
    </div>
  );
}
