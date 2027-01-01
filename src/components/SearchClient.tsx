"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Bookmark, Search, X } from "lucide-react";
import { ALL_LANGUAGES, CATEGORIES } from "@/content";
import { useProgress } from "./ProgressProvider";

interface SearchHit {
  id: string;
  slug: string;
  languageName: string;
  badgeColor: string;
  shortName: string;
  kind: "Guide" | "Theory" | "Code" | "Interview" | "Project" | "Cheat Sheet";
  title: string;
  snippet: string;
  anchor: string;
}

export function SearchClient() {
  const { progress, hydrated } = useProgress();
  const [query, setQuery] = useState("");
  const [kindFilter, setKindFilter] = useState<string>("all");

  const index = useMemo<SearchHit[]>(() => {
    const out: SearchHit[] = [];
    for (const lang of ALL_LANGUAGES) {
      out.push({
        id: `${lang.slug}:guide`,
        slug: lang.slug,
        languageName: lang.name,
        badgeColor: lang.badgeColor,
        shortName: lang.shortName,
        kind: "Guide",
        title: `${lang.name} — ${lang.tagline}`,
        snippet: lang.summary,
        anchor: "",
      });
      lang.theory.forEach((t, i) =>
        out.push({
          id: `${lang.slug}:theory:${i}`,
          slug: lang.slug,
          languageName: lang.name,
          badgeColor: lang.badgeColor,
          shortName: lang.shortName,
          kind: "Theory",
          title: t.title,
          snippet: t.content,
          anchor: "#theory",
        })
      );
      lang.codeExamples.forEach((ex, i) =>
        out.push({
          id: `${lang.slug}:code:${i}`,
          slug: lang.slug,
          languageName: lang.name,
          badgeColor: lang.badgeColor,
          shortName: lang.shortName,
          kind: "Code",
          title: ex.title,
          snippet: ex.explanation,
          anchor: "#examples",
        })
      );
      lang.interviewQuestions.forEach((iq, i) =>
        out.push({
          id: `${lang.slug}:iq:${i}`,
          slug: lang.slug,
          languageName: lang.name,
          badgeColor: lang.badgeColor,
          shortName: lang.shortName,
          kind: "Interview",
          title: iq.question,
          snippet: iq.answer,
          anchor: "#interview",
        })
      );
      lang.cheatSheet.forEach((cs, i) =>
        out.push({
          id: `${lang.slug}:cs:${i}`,
          slug: lang.slug,
          languageName: lang.name,
          badgeColor: lang.badgeColor,
          shortName: lang.shortName,
          kind: "Cheat Sheet",
          title: `${lang.name}: ${cs.topic}`,
          snippet: `${cs.syntax} — ${cs.note}`,
          anchor: "#cheat-sheet",
        })
      );
      (["beginner", "intermediate", "advanced"] as const).forEach((tier) => {
        lang.projects[tier].forEach((p, i) =>
          out.push({
            id: `${lang.slug}:proj:${tier}:${i}`,
            slug: lang.slug,
            languageName: lang.name,
            badgeColor: lang.badgeColor,
            shortName: lang.shortName,
            kind: "Project",
            title: p.title,
            snippet: p.description,
            anchor: "#projects",
          })
        );
      });
    }
    return out;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return index
      .filter((hit) => {
        if (kindFilter !== "all" && hit.kind !== kindFilter) return false;
        return `${hit.languageName} ${hit.title} ${hit.snippet} ${hit.kind}`
          .toLowerCase()
          .includes(q);
      })
      .slice(0, 60);
  }, [index, query, kindFilter]);

  const savedLangs = hydrated
    ? ALL_LANGUAGES.filter((l) => progress.bookmarks.includes(l.slug))
    : [];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          Instant Lookup
        </p>
        <h1 className="mt-1.5 text-3xl font-bold text-fg sm:text-4xl">
          Search Tutorials &amp; Snippets
        </h1>
        <p className="mt-2 text-sm text-muted sm:text-base">
          Search across all guides, theory sections, code examples, interview questions, projects, and cheat sheets.
        </p>
      </div>

      {/* Search bar */}
      <div className="surface-card mt-8 p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try: flexbox, prepared statements, goroutines, docker, closure..."
            className="w-full rounded-xl border border-border bg-bg py-3.5 pl-12 pr-10 text-base text-fg placeholder:text-muted focus:border-primary focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-fg"
              aria-label="Clear search query"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {["all", "Guide", "Theory", "Code", "Interview", "Cheat Sheet", "Project"].map((kind) => (
            <button
              key={kind}
              type="button"
              onClick={() => setKindFilter(kind)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                kindFilter === kind
                  ? "border-primary bg-primary text-primary-fg"
                  : "border-border bg-bg text-muted hover:text-fg"
              }`}
            >
              {kind === "all" ? "All types" : kind}
            </button>
          ))}
        </div>
      </div>

      {/* Empty query state: quick suggestions + bookmarks */}
      {!query.trim() ? (
        <div className="mt-10 space-y-8">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">
              Quick search ideas
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {["flexbox", "async/await", "joins", "goroutines", "hooks", "indexes", "multi-stage", "pointers"].map(
                (term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:border-primary hover:text-primary"
                  >
                    {term}
                  </button>
                )
              )}
            </div>
          </div>

          {savedLangs.length > 0 && (
            <div>
              <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted">
                <Bookmark className="h-4 w-4 text-primary" />
                Your Saved Bookmarks
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {savedLangs.map((lang) => (
                  <Link
                    key={lang.slug}
                    href={`/courses/${lang.slug}`}
                    className="surface-card surface-card-hover flex items-center justify-between p-4"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg font-mono text-xs font-bold text-white"
                        style={{ backgroundColor: lang.badgeColor }}
                      >
                        {lang.shortName}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-fg">{lang.name}</p>
                        <p className="text-xs text-muted">{lang.difficulty}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-primary" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">
              Browse by Track
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/courses?category=${cat.id}`}
                  className="surface-card surface-card-hover flex items-center justify-between p-4 text-sm font-semibold text-fg"
                >
                  <span>{cat.name}</span>
                  <ArrowRight className="h-4 w-4 text-primary" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-8">
          <p className="text-xs font-medium text-muted">
            Found <strong className="text-fg">{results.length}</strong> match{results.length === 1 ? "" : "es"}
            {results.length === 60 ? " (showing top 60)" : ""}
          </p>

          {results.length === 0 ? (
            <div className="surface-card mt-4 p-10 text-center text-sm text-muted">
              No results for &ldquo;{query}&rdquo;. Try another keyword or switch the type filter to &ldquo;All types&rdquo;.
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {results.map((hit) => (
                <Link
                  key={hit.id}
                  href={`/courses/${hit.slug}${hit.anchor}`}
                  className="surface-card surface-card-hover flex items-start gap-4 p-4 sm:p-5"
                >
                  <span
                    className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-[10px] font-bold text-white"
                    style={{ backgroundColor: hit.badgeColor }}
                  >
                    {hit.shortName}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="font-semibold text-fg">{hit.languageName}</span>
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 font-semibold text-primary">
                        {hit.kind}
                      </span>
                    </div>
                    <h2 className="mt-1 text-sm font-bold text-fg sm:text-base">{hit.title}</h2>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted sm:text-sm">
                      {hit.snippet}
                    </p>
                  </div>
                  <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-muted" />
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
