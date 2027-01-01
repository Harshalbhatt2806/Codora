"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { InterviewQuestion } from "@/types/content";

export function InterviewAccordion({ questions }: { questions: InterviewQuestion[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {questions.map((item, idx) => {
        const isOpen = openIndex === idx;
        const badgeStyle =
          item.level === "Beginner"
            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
            : item.level === "Intermediate"
            ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
            : "bg-rose-500/10 text-rose-600 dark:text-rose-400";

        return (
          <div key={item.question} className="surface-card overflow-hidden">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-surface-elevated/60"
            >
              <div className="space-y-1.5">
                <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeStyle}`}>
                  {item.level}
                </span>
                <p className="text-sm font-semibold text-fg sm:text-base">{item.question}</p>
              </div>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-primary" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-border bg-surface-elevated/40 px-5 py-4 text-sm leading-relaxed text-muted">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
