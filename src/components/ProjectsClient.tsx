"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Circle, Search } from "lucide-react";
import { ALL_LANGUAGES, CATEGORIES } from "@/content";
import type { CategoryId, Difficulty } from "@/types/content";
import { useProgress } from "./ProgressProvider";

export function ProjectsClient() {
  const { progress, hydrated, toggleProjectComplete } = useProgress();
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [level, setLevel] = useState<Difficulty | "all">("all");
  const [query, setQuery] = useState("");

  const allProjects = useMemo(() => {
    const items: Array<{
      key: string;
      slug: string;
      languageName: string;
      shortName: string;
      badgeColor: string;
      category: CategoryId;
      level: Difficulty;
      title: string;
      description: string;
      skills: string[];
      estimatedTime: string;
    }> = [];

    for (const lang of ALL_LANGUAGES) {
      for (const tier of ["beginner", "intermediate", "advanced"] as const) {
        const mappedLevel: Difficulty =
          tier === "beginner" ? "Beginner" : tier === "intermediate" ? "Intermediate" : "Advanced";
        for (const p of lang.projects[tier]) {
          items.push({
            key: `${lang.slug}:${tier}:${p.title}`,
            slug: lang.slug,
            languageName: lang.name,
            shortName: lang.shortName,
            badgeColor: lang.badgeColor,
            category: lang.category,
            level: mappedLevel,
            title: p.title,
            description: p.description,
            skills: p.skills,
            estimatedTime: p.estimatedTime,
          });
        }
      }
    }
    return items;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allProjects.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (level !== "all" && p.level !== level) return false;
      if (q) {
        const hay = `${p.title} ${p.description} ${p.languageName} ${p.skills.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allProjects, category, level, query]);

  const builtCount = hydrated ? progress.completedProjects.length : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Hands-On Builds
          </p>
          <h1 className="mt-1.5 text-3xl font-bold text-fg sm:text-4xl">
            Project Ideas Library
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
            Practice with {allProjects.length} beginner, intermediate, and advanced project ideas across every topic.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-medium text-muted">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          <strong className="text-fg">{builtCount}</strong> marked built
        </span>
      </div>

      {/* Filters */}
      <div className="surface-card mt-8 grid gap-3 p-4 md:grid-cols-12">
        <div className="relative md:col-span-6">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects by title, language, or skill..."
            className="w-full rounded-lg border border-border bg-bg py-2 pl-9 pr-3 text-sm text-fg placeholder:text-muted focus:border-primary focus:outline-none"
          />
        </div>
        <select
          aria-label="Filter projects by category"
          value={category}
          onChange={(e) => setCategory(e.target.value as CategoryId | "all")}
          className="rounded-lg border border-border bg-bg px-3 py-2 text-sm text-fg focus:border-primary focus:outline-none md:col-span-3"
        >
          <option value="all">All categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
        <select
          aria-label="Filter projects by difficulty"
          value={level}
          onChange={(e) => setLevel(e.target.value as Difficulty | "all")}
          className="rounded-lg border border-border bg-bg px-3 py-2 text-sm text-fg focus:border-primary focus:outline-none md:col-span-3"
        >
          <option value="all">All difficulties</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
      </div>

      <p className="mt-5 text-xs font-medium text-muted">
        Showing <strong className="text-fg">{filtered.length}</strong> projects
      </p>

      <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => {
          const done = hydrated && progress.completedProjects.includes(project.key);
          const badgeClass =
            project.level === "Beginner"
              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              : project.level === "Intermediate"
              ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
              : "bg-rose-500/10 text-rose-600 dark:text-rose-400";

          return (
            <article key={project.key} className="surface-card flex flex-col p-5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg font-mono text-[10px] font-bold text-white"
                    style={{ backgroundColor: project.badgeColor }}
                  >
                    {project.shortName}
                  </span>
                  <span className="text-xs font-semibold text-fg">{project.languageName}</span>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeClass}`}>
                  {project.level}
                </span>
              </div>

              <h2 className="mt-3 text-base font-bold text-fg">{project.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-surface-elevated px-2 py-0.5 text-[11px] font-medium text-fg"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-border/80 pt-3.5 text-xs">
                <button
                  type="button"
                  onClick={() => toggleProjectComplete(project.key)}
                  className={`inline-flex items-center gap-1.5 font-semibold transition-colors ${
                    done ? "text-emerald-600 dark:text-emerald-400" : "text-muted hover:text-fg"
                  }`}
                >
                  {done ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
                  {done ? "Built" : "Mark built"}
                </button>
                <div className="flex items-center gap-3">
                  <span className="text-muted">{project.estimatedTime}</span>
                  <Link
                    href={`/courses/${project.slug}#projects`}
                    className="inline-flex items-center gap-0.5 font-semibold text-primary hover:underline"
                  >
                    Guide
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
