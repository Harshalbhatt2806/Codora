"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Bookmark, CheckCircle2, Search, X } from "lucide-react";
import { ALL_LANGUAGES, CATEGORIES } from "@/content";
import type { CategoryId, Difficulty } from "@/types/content";
import { LanguageCard } from "./LanguageCard";
import { useProgress } from "./ProgressProvider";

export function CoursesBrowser() {
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get("category") ?? "all") as CategoryId | "all";
  const initialBookmarked = searchParams.get("bookmarked") === "1";

  const { progress, hydrated } = useProgress();
  const [category, setCategory] = useState<CategoryId | "all">(
    CATEGORIES.some((c) => c.id === initialCategory) ? initialCategory : "all"
  );
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");
  const [query, setQuery] = useState("");
  const [onlyBookmarked, setOnlyBookmarked] = useState(initialBookmarked);
  const [sortBy, setSortBy] = useState<"default" | "name" | "time">("default");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = ALL_LANGUAGES.filter((lang) => {
      if (category !== "all" && lang.category !== category) return false;
      if (difficulty !== "all" && lang.difficulty !== difficulty) return false;
      if (onlyBookmarked && !(hydrated && progress.bookmarks.includes(lang.slug))) return false;
      if (q) {
        const hay = `${lang.name} ${lang.tagline} ${lang.summary} ${lang.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "name") return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === "time") return [...list].sort((a, b) => a.estimatedMinutes - b.estimatedMinutes);
    return list;
  }, [category, difficulty, query, onlyBookmarked, sortBy, hydrated, progress.bookmarks]);

  const completedCount = hydrated ? progress.completedLessons.length : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Course Catalog
          </p>
          <h1 className="mt-1.5 text-3xl font-bold text-fg sm:text-4xl">
            All Languages &amp; Topics
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
            Filter {ALL_LANGUAGES.length} complete guides by category, difficulty, or saved bookmarks.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-medium text-muted">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          <span>
            <strong className="text-fg">{completedCount}</strong> / {ALL_LANGUAGES.length} completed
          </span>
        </div>
      </div>

      {/* Category chips */}
      <div className="mt-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
            category === "all"
              ? "border-primary bg-primary text-primary-fg"
              : "border-border bg-surface text-muted hover:border-primary/50 hover:text-fg"
          }`}
        >
          All ({ALL_LANGUAGES.length})
        </button>
        {CATEGORIES.map((cat) => {
          const count = ALL_LANGUAGES.filter((l) => l.category === cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                category === cat.id
                  ? "border-primary bg-primary text-primary-fg"
                  : "border-border bg-surface text-muted hover:border-primary/50 hover:text-fg"
              }`}
            >
              {cat.name} ({count})
            </button>
          );
        })}
      </div>

      {/* Filter toolbar */}
      <div className="surface-card mt-5 grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter courses by name or topic..."
            className="w-full rounded-lg border border-border bg-bg py-2 pl-9 pr-9 text-sm text-fg placeholder:text-muted focus:border-primary focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-fg"
              aria-label="Clear filter text"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <select
          aria-label="Filter by difficulty"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value as Difficulty | "all")}
          className="rounded-lg border border-border bg-bg px-3 py-2 text-sm text-fg focus:border-primary focus:outline-none lg:col-span-2"
        >
          <option value="all">All levels</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>

        <select
          aria-label="Sort courses"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as "default" | "name" | "time")}
          className="rounded-lg border border-border bg-bg px-3 py-2 text-sm text-fg focus:border-primary focus:outline-none lg:col-span-2"
        >
          <option value="default">Track order</option>
          <option value="name">Name (A–Z)</option>
          <option value="time">Shortest first</option>
        </select>

        <button
          type="button"
          onClick={() => setOnlyBookmarked((prev) => !prev)}
          className={`inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors lg:col-span-3 ${
            onlyBookmarked
              ? "border-primary bg-primary/10 text-primary"
              : "border-border bg-bg text-fg hover:border-primary/50"
          }`}
        >
          <Bookmark className={`h-4 w-4 ${onlyBookmarked ? "fill-current" : ""}`} />
          <span>Bookmarked only</span>
        </button>
      </div>

      {/* Results */}
      <p className="mt-6 text-xs font-medium text-muted">
        Showing <strong className="text-fg">{filtered.length}</strong> topic{filtered.length === 1 ? "" : "s"}
      </p>

      {filtered.length === 0 ? (
        <div className="surface-card mt-4 p-12 text-center">
          <p className="text-base font-semibold text-fg">No courses match your filters.</p>
          <p className="mt-1.5 text-sm text-muted">
            Try clearing your search or disabling the bookmark filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setDifficulty("all");
              setQuery("");
              setOnlyBookmarked(false);
            }}
            className="mt-5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-fg hover:opacity-90"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((lang) => (
            <LanguageCard key={lang.slug} lang={lang} />
          ))}
        </div>
      )}
    </div>
  );
}
