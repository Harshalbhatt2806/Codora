"use client";

import Link from "next/link";
import { ArrowRight, Bookmark, CheckCircle2, Clock } from "lucide-react";
import type { LanguageContent } from "@/types/content";
import { getCategoryById } from "@/content";
import { useProgress } from "./ProgressProvider";

export function LanguageCard({ lang }: { lang: LanguageContent }) {
  const { progress, hydrated, toggleBookmark } = useProgress();
  const category = getCategoryById(lang.category);
  const completed = hydrated && progress.completedLessons.includes(lang.slug);
  const bookmarked = hydrated && progress.bookmarks.includes(lang.slug);
  const quizBest = hydrated ? progress.quizScores[lang.slug] : undefined;

  return (
    <article className="surface-card surface-card-hover group relative flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold text-white shadow-sm"
            style={{ backgroundColor: lang.badgeColor }}
          >
            {lang.shortName}
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
              {category?.name ?? lang.category}
            </p>
            <h3 className="text-lg font-bold text-fg transition-colors group-hover:text-primary">
              <Link href={`/courses/${lang.slug}`} className="focus:outline-none">
                <span className="absolute inset-0" aria-hidden="true" />
                {lang.name}
              </Link>
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleBookmark(lang.slug);
          }}
          className={`relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
            bookmarked
              ? "border-primary/50 bg-primary/10 text-primary"
              : "border-border bg-bg text-muted hover:border-primary/50 hover:text-fg"
          }`}
          aria-label={bookmarked ? `Remove ${lang.name} bookmark` : `Bookmark ${lang.name}`}
          title={bookmarked ? "Bookmarked" : "Bookmark"}
        >
          <Bookmark className={`h-3.5 w-3.5 ${bookmarked ? "fill-current" : ""}`} />
        </button>
      </div>

      <p className="mt-3.5 flex-1 text-sm leading-relaxed text-muted">{lang.tagline}</p>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 font-medium text-fg">
          {lang.difficulty}
        </span>
        <span className="inline-flex items-center gap-1 text-muted">
          <Clock className="h-3.5 w-3.5" />
          {lang.estimatedMinutes} min
        </span>
        {lang.hasLiveEditor && (
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-semibold text-primary">
            Live Editor
          </span>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border/80 pt-3.5 text-xs">
        {completed ? (
          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Completed
          </span>
        ) : quizBest ? (
          <span className="font-medium text-primary">
            Quiz best: {quizBest.bestScore}/{quizBest.total}
          </span>
        ) : (
          <span className="text-muted">{lang.quiz.length} quiz Qs · {lang.projects.beginner.length + lang.projects.intermediate.length + lang.projects.advanced.length} projects</span>
        )}
        <span className="inline-flex items-center gap-1 font-semibold text-primary">
          Start
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
