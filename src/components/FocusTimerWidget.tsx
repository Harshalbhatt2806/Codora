"use client";

import { Coffee, Flame, Pause, Play, RotateCcw } from "lucide-react";
import { formatClock } from "@/lib/timerStorage";
import { useLearningTimer } from "./LearningTimerProvider";
import { ProgressRing } from "./MotionPrimitives";

export function FocusTimerWidget({ compact = false }: { compact?: boolean }) {
  const {
    focusMode,
    focusRemaining,
    focusRunning,
    startFocus,
    pauseFocus,
    resetFocus,
    switchFocusMode,
    state,
  } = useLearningTimer();

  const total = focusMode === "study" ? 25 * 60 : 5 * 60;
  const pct = Math.round(((total - focusRemaining) / total) * 100);
  const ringColor = focusMode === "study" ? "var(--color-primary)" : "var(--color-accent)";

  return (
    <div className={compact ? "space-y-4" : "surface-card p-6"}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-fg">Focus Timer (25 / 5)</h3>
          <p className="text-xs text-muted">
            {focusMode === "study" ? "Deep focus study block" : "Short recharge break"}
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
          <Flame className="h-3 w-3" />
          {state.focusSessionsCompleted} done
        </span>
      </div>

      {/* Mode switch */}
      <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-border bg-bg p-1">
        <button
          type="button"
          onClick={() => switchFocusMode("study")}
          className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-colors ${
            focusMode === "study"
              ? "bg-primary text-primary-fg"
              : "text-muted hover:text-fg"
          }`}
        >
          Study · 25m
        </button>
        <button
          type="button"
          onClick={() => switchFocusMode("break")}
          className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-colors ${
            focusMode === "break"
              ? "bg-accent text-accent-fg"
              : "text-muted hover:text-fg"
          }`}
        >
          <Coffee className="h-3.5 w-3.5" />
          Break · 5m
        </button>
      </div>

      <div className="flex justify-center py-2">
        <ProgressRing percent={pct} size={compact ? 124 : 156} stroke={10} color={ringColor}>
          <span className="font-mono text-2xl font-bold text-fg sm:text-3xl">
            {formatClock(focusRemaining)}
          </span>
          <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
            {focusRunning ? "Running" : focusMode}
          </span>
        </ProgressRing>
      </div>

      <div className="flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={focusRunning ? pauseFocus : startFocus}
          className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-5 py-2 text-xs font-semibold"
        >
          {focusRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {focusRunning ? "Pause" : "Start"}
        </button>
        <button
          type="button"
          onClick={() => resetFocus()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-bg px-4 py-2 text-xs font-semibold text-fg hover:border-primary/60"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>
    </div>
  );
}
