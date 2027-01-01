"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CheckCircle2, Compass } from "lucide-react";
import { ALL_LANGUAGES, CATEGORIES } from "@/content";
import type { CategoryId } from "@/types/content";
import { useProgress } from "./ProgressProvider";

export function RoadmapsClient() {
  const { progress, hydrated, toggleRoadmapStep } = useProgress();
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("frontend");

  const langs = ALL_LANGUAGES.filter((l) => l.category === selectedCategory);
  const activeCat = CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          Step-by-Step Paths
        </p>
        <h1 className="mt-1.5 text-3xl font-bold text-fg sm:text-4xl">
          Interactive Learning Roadmaps
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
          Choose a track and check off milestones as you learn. Your progress saves automatically in your browser.
        </p>
      </div>

      {/* Track selector */}
      <div className="mt-8 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                active
                  ? "border-primary bg-primary text-primary-fg"
                  : "border-border bg-surface text-muted hover:border-primary/50 hover:text-fg"
              }`}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      {activeCat && (
        <div className="surface-card mt-6 flex flex-wrap items-center justify-between gap-4 p-5">
          <div className="flex items-center gap-3">
            <span
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white"
              style={{ backgroundColor: activeCat.accent }}
            >
              <Compass className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-fg">{activeCat.name} Track</h2>
              <p className="text-sm text-muted">{activeCat.description}</p>
            </div>
          </div>
          <Link
            href={`/courses?category=${activeCat.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
          >
            Open track courses
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      {/* Language roadmaps */}
      <div className="mt-8 space-y-6">
        {langs.map((lang) => {
          const done = hydrated ? progress.roadmapSteps[lang.slug] ?? [] : [];
          const pct = Math.round((done.length / lang.roadmap.length) * 100);

          return (
            <section key={lang.slug} className="surface-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
                <div className="flex items-center gap-3">
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl font-mono text-xs font-bold text-white"
                    style={{ backgroundColor: lang.badgeColor }}
                  >
                    {lang.shortName}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-fg">{lang.name}</h3>
                    <p className="text-xs text-muted">
                      {done.length} of {lang.roadmap.length} milestones completed ({pct}%)
                    </p>
                  </div>
                </div>
                <Link
                  href={`/courses/${lang.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-bg px-3.5 py-1.5 text-xs font-semibold text-fg hover:border-primary/60 hover:text-primary"
                >
                  Open Full Guide
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-surface-elevated">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>

              <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-5">
                {lang.roadmap.map((step) => {
                  const checked = done.includes(step.step);
                  return (
                    <button
                      key={step.step}
                      type="button"
                      onClick={() => toggleRoadmapStep(lang.slug, step.step)}
                      className={`flex flex-col rounded-xl border p-4 text-left transition-colors ${
                        checked
                          ? "border-emerald-500/50 bg-emerald-500/10"
                          : "border-border bg-bg hover:border-primary/50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-bold text-primary">
                          Step {step.step}
                        </span>
                        <CheckCircle2
                          className={`h-4 w-4 ${
                            checked ? "text-emerald-500" : "text-border"
                          }`}
                        />
                      </div>
                      <h4 className="mt-2 text-sm font-bold text-fg">{step.title}</h4>
                      <p className="mt-1 flex-1 text-xs leading-relaxed text-muted">
                        {step.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
