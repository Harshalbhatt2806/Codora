"use client";

import { useMemo, useState } from "react";
import { Award, Shuffle } from "lucide-react";
import { ALL_LANGUAGES, CATEGORIES } from "@/content";
import type { CategoryId, QuizQuestion } from "@/types/content";
import { QuizWidget } from "./QuizWidget";
import { useProgress } from "./ProgressProvider";

export function QuizzesClient() {
  const { progress, hydrated } = useProgress();
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [selectedSlug, setSelectedSlug] = useState<string>("html");
  const [mixedSeed, setMixedSeed] = useState<number>(0);
  const [mode, setMode] = useState<"topic" | "mixed">("topic");

  const visibleLangs = useMemo(
    () =>
      category === "all"
        ? ALL_LANGUAGES
        : ALL_LANGUAGES.filter((l) => l.category === category),
    [category]
  );

  const selectedLang =
    ALL_LANGUAGES.find((l) => l.slug === selectedSlug) ?? ALL_LANGUAGES[0];

  const mixedQuestions = useMemo<QuizQuestion[]>(() => {
    const pool = ALL_LANGUAGES.flatMap((lang) =>
      lang.quiz.map((q) => ({
        ...q,
        question: `[${lang.name}] ${q.question}`,
      }))
    );
    // Deterministic pseudo-shuffle based on mixedSeed
    let s = mixedSeed * 16807 + 12345;
    const rand = () => {
      s = (s * 48271) % 2147483647;
      return s / 2147483647;
    };
    const copy = [...pool];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, 8);
  }, [mixedSeed]);

  const attemptedCount = hydrated ? Object.keys(progress.quizScores).length : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Practice &amp; Recall
          </p>
          <h1 className="mt-1.5 text-3xl font-bold text-fg sm:text-4xl">
            Interactive Quiz Hub
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
            Test your understanding per language or launch a quick mixed challenge. Best scores stay saved in your browser.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-medium text-muted">
            <Award className="h-4 w-4 text-primary" />
            <strong className="text-fg">{attemptedCount}</strong> / {ALL_LANGUAGES.length} topics attempted
          </span>
          <button
            type="button"
            onClick={() => {
              setMode("mixed");
              setMixedSeed((n) => n + 1);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-secondary px-4 py-2 text-xs font-semibold text-secondary-fg hover:opacity-90"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Random Mixed Quiz
          </button>
        </div>
      </div>

      {/* Category filter */}
      <div className="mt-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            category === "all"
              ? "border-primary bg-primary text-primary-fg"
              : "border-border bg-surface text-muted hover:text-fg"
          }`}
        >
          All
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCategory(cat.id)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              category === cat.id
                ? "border-primary bg-primary text-primary-fg"
                : "border-border bg-surface text-muted hover:text-fg"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Topic selector list */}
        <aside className="lg:col-span-4">
          <div className="surface-card code-scroll max-h-[540px] overflow-y-auto p-3">
            <div className="grid gap-1.5">
              {visibleLangs.map((lang) => {
                const active = mode === "topic" && selectedSlug === lang.slug;
                const rec = hydrated ? progress.quizScores[lang.slug] : undefined;
                return (
                  <button
                    key={lang.slug}
                    type="button"
                    onClick={() => {
                      setMode("topic");
                      setSelectedSlug(lang.slug);
                    }}
                    className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition-colors ${
                      active
                        ? "bg-primary/10 text-primary"
                        : "hover:bg-surface-elevated text-fg"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg font-mono text-[10px] font-bold text-white"
                        style={{ backgroundColor: lang.badgeColor }}
                      >
                        {lang.shortName}
                      </span>
                      <span className="text-sm font-medium">{lang.name}</span>
                    </div>
                    {rec ? (
                      <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        {rec.bestScore}/{rec.total}
                      </span>
                    ) : (
                      <span className="text-[11px] text-muted">{lang.quiz.length} Qs</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Active Quiz */}
        <div className="lg:col-span-8">
          {mode === "mixed" ? (
            <QuizWidget
              key={`mixed-${mixedSeed}`}
              slug="mixed-challenge"
              title="Random Mixed Challenge (8 Questions)"
              questions={mixedQuestions}
            />
          ) : (
            <QuizWidget
              key={selectedLang.slug}
              slug={selectedLang.slug}
              title={`${selectedLang.name} Quiz`}
              questions={selectedLang.quiz}
            />
          )}
        </div>
      </div>
    </div>
  );
}
