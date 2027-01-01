"use client";

import Link from "next/link";
import { useState } from "react";
import { BarChart3, Clock, PauseCircle, Timer, X } from "lucide-react";
import { formatClock } from "@/lib/timerStorage";
import { useLearningTimer } from "./LearningTimerProvider";
import { FocusTimerWidget } from "./FocusTimerWidget";
import { ProgressRing } from "./MotionPrimitives";

/**
 * Small unobtrusive floating timer shown on lessons, articles, practice, and libraries.
 * Shows active time, pause status (hidden/idle 2 min), daily goal ring, and expandable 25/5 focus timer.
 */
export function LiveTimerPill() {
  const {
    hydrated,
    isTrackingRoute,
    isPaused,
    pauseReason,
    sessionSeconds,
    todaySeconds,
    state,
    focusRunning,
    focusRemaining,
  } = useLearningTimer();
  const [open, setOpen] = useState(false);

  if (!hydrated || !isTrackingRoute) return null;

  const goalSeconds = state.dailyGoalMinutes * 60;
  const pct = Math.min(100, Math.round((todaySeconds / goalSeconds) * 100));

  return (
    <div className="no-print fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
      {open && (
        <div className="surface-card w-[290px] p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between border-b border-border pb-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
              <Timer className="h-3.5 w-3.5" />
              Learning Timer
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-muted hover:text-fg"
              aria-label="Close timer panel"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <FocusTimerWidget compact />

          <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs">
            <span className="text-muted">Today: {pct}% of {state.dailyGoalMinutes}m</span>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
              onClick={() => setOpen(false)}
            >
              <BarChart3 className="h-3.5 w-3.5" />
              Dashboard
            </Link>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="surface-card inline-flex items-center gap-2.5 rounded-full px-3.5 py-2 text-xs font-semibold text-fg shadow-lg hover:border-primary/60"
        aria-label="Toggle learning and focus timer"
      >
        <ProgressRing percent={pct} size={26} stroke={3}>
          {isPaused ? (
            <PauseCircle className="h-3 w-3 text-amber-500" />
          ) : (
            <Clock className="h-3 w-3 text-primary" />
          )}
        </ProgressRing>
        <span className="font-mono">{formatClock(focusRunning ? focusRemaining : sessionSeconds)}</span>
        <span className="hidden text-[11px] text-muted sm:inline">
          {focusRunning
            ? "Focus"
            : isPaused
            ? pauseReason === "idle"
              ? "Idle"
              : "Paused"
            : "Active"}
        </span>
      </button>
    </div>
  );
}
