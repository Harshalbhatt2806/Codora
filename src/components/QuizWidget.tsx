"use client";

import { useState } from "react";
import { Award, CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import type { QuizQuestion } from "@/types/content";
import { useProgress } from "./ProgressProvider";

interface QuizWidgetProps {
  slug: string;
  title?: string;
  questions: QuizQuestion[];
  saveScore?: boolean;
}

export function QuizWidget({
  slug,
  title = "Quick Knowledge Check",
  questions,
  saveScore = true,
}: QuizWidgetProps) {
  const { recordQuizScore, progress, hydrated } = useProgress();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const total = questions.length;
  const answeredCount = Object.keys(answers).length;
  const score = questions.reduce(
    (sum, q, idx) => (answers[idx] === q.correctIndex ? sum + 1 : sum),
    0
  );
  const savedRecord = hydrated ? progress.quizScores[slug] : undefined;

  const handleSelect = (questionIndex: number, optionIndex: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionIndex]: optionIndex }));
  };

  const handleSubmit = () => {
    if (answeredCount < total) return;
    setSubmitted(true);
    if (saveScore) {
      recordQuizScore(slug, score, total);
    }
  };

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const pct = total > 0 ? Math.round((score / total) * 100) : 0;

  return (
    <div className="surface-card p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
        <div>
          <h3 className="text-lg font-semibold text-fg">{title}</h3>
          <p className="mt-1 text-sm text-muted">
            Answer all {total} questions to check your score and see explanations.
          </p>
        </div>
        {savedRecord && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Award className="h-3.5 w-3.5" />
            Best: {savedRecord.bestScore}/{savedRecord.total}
          </span>
        )}
      </div>

      <div className="mt-6 space-y-6">
        {questions.map((q, qIdx) => {
          const picked = answers[qIdx];
          return (
            <fieldset key={`${qIdx}-${q.question}`} className="space-y-2.5">
              <legend className="text-sm font-semibold text-fg sm:text-base">
                {qIdx + 1}. {q.question}
              </legend>
              <div className="grid gap-2">
                {q.options.map((opt, oIdx) => {
                  const isPicked = picked === oIdx;
                  const isCorrect = oIdx === q.correctIndex;
                  let style = "border-border bg-bg text-fg hover:border-primary/50";
                  if (submitted) {
                    if (isCorrect) {
                      style = "border-emerald-500/70 bg-emerald-500/10 text-fg";
                    } else if (isPicked && !isCorrect) {
                      style = "border-rose-500/70 bg-rose-500/10 text-fg";
                    } else {
                      style = "border-border bg-bg text-muted opacity-80";
                    }
                  } else if (isPicked) {
                    style = "border-primary bg-primary/10 text-fg";
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelect(qIdx, oIdx)}
                      disabled={submitted}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${style}`}
                    >
                      <span>{opt}</span>
                      {submitted && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                      )}
                      {submitted && isPicked && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                      )}
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <p className="rounded-lg bg-surface-elevated px-3.5 py-2.5 text-xs leading-relaxed text-muted">
                  <strong className="text-fg">Why: </strong>
                  {q.explanation}
                </p>
              )}
            </fieldset>
          );
        })}
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
        {!submitted ? (
          <>
            <p className="text-xs text-muted">
              {answeredCount} of {total} answered
            </p>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={answeredCount < total}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-fg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
            >
              Check Score
            </button>
          </>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold text-fg">
                {score}/{total}
              </span>
              <span className="text-sm text-muted">
                ({pct}%) —{" "}
                {pct === 100
                  ? "Perfect score!"
                  : pct >= 75
                  ? "Great grasp of the topic."
                  : "Review the explanations and try again."}
              </span>
            </div>
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-4 py-2 text-sm font-semibold text-fg transition-colors hover:border-primary/60"
            >
              <RotateCcw className="h-4 w-4" />
              Retake Quiz
            </button>
          </>
        )}
      </div>
    </div>
  );
}
