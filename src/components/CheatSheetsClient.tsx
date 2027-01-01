"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Check, Copy, Printer, Search } from "lucide-react";
import { ALL_LANGUAGES, CATEGORIES } from "@/content";
import type { CategoryId } from "@/types/content";

function CopySnippetButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="no-print inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-bg text-muted transition-colors hover:border-primary/60 hover:text-primary"
      aria-label="Copy syntax snippet"
      title="Copy syntax"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
    </button>
  );
}

export function CheatSheetsClient() {
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_LANGUAGES.map((lang) => {
      if (category !== "all" && lang.category !== category) return null;
      if (!q) return lang;
      const matchesName = lang.name.toLowerCase().includes(q);
      const rows = lang.cheatSheet.filter((r) =>
        `${r.topic} ${r.syntax} ${r.note}`.toLowerCase().includes(q)
      );
      if (matchesName) return lang;
      if (rows.length === 0) return null;
      return { ...lang, cheatSheet: rows };
    }).filter((item): item is (typeof ALL_LANGUAGES)[number] => item !== null);
  }, [category, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Quick Reference
          </p>
          <h1 className="mt-1.5 text-3xl font-bold text-fg sm:text-4xl">
            Developer Cheat Sheets
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
            Fast, printable syntax tables with one-click copy buttons for every language and stack.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-fg hover:border-primary/60"
        >
          <Printer className="h-4 w-4" />
          Print Sheets
        </button>
      </div>

      {/* Controls */}
      <div className="no-print surface-card mt-8 grid gap-3 p-4 md:grid-cols-12">
        <div className="relative md:col-span-7">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search syntax, commands, or languages..."
            className="w-full rounded-lg border border-border bg-bg py-2 pl-9 pr-3 text-sm text-fg placeholder:text-muted focus:border-primary focus:outline-none"
          />
        </div>
        <select
          aria-label="Filter cheat sheets by category"
          value={category}
          onChange={(e) => setCategory(e.target.value as CategoryId | "all")}
          className="rounded-lg border border-border bg-bg px-3 py-2 text-sm text-fg focus:border-primary focus:outline-none md:col-span-5"
        >
          <option value="all">All categories ({ALL_LANGUAGES.length})</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {filtered.map((lang) => (
          <section key={lang.slug} className="surface-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-border bg-surface-elevated/70 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono text-[10px] font-bold text-white"
                  style={{ backgroundColor: lang.badgeColor }}
                >
                  {lang.shortName}
                </span>
                <h2 className="text-base font-bold text-fg">{lang.name}</h2>
              </div>
              <Link
                href={`/courses/${lang.slug}`}
                className="no-print text-xs font-semibold text-primary hover:underline"
              >
                Full guide →
              </Link>
            </div>
            <div className="divide-y divide-border/70">
              {lang.cheatSheet.map((row) => (
                <div
                  key={`${lang.slug}-${row.topic}`}
                  className="flex flex-col gap-2 px-5 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-fg">{row.topic}</p>
                    <p className="mt-0.5 text-[11px] text-muted">{row.note}</p>
                  </div>
                  <div className="flex items-center gap-2 sm:max-w-[58%]">
                    <code className="code-scroll overflow-x-auto rounded-md bg-[#0b1220] px-2.5 py-1 font-mono text-[11.5px] text-slate-100">
                      {row.syntax}
                    </code>
                    <CopySnippetButton text={row.syntax} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
