"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@config";
import { computeStreak, getTodayKey } from "@/lib/storage";
import {
  DEFAULT_TIMER_STATE,
  clearTimerState,
  loadTimerState,
  saveTimerState,
  type DailyGoalMinutes,
  type TimerState,
} from "@/lib/timerStorage";
import { useCelebration } from "./CelebrationProvider";

const IDLE_LIMIT_MS = 2 * 60 * 1000; // Pause after 2 minutes of inactivity
const FOCUS_STUDY_SECONDS = 25 * 60;
const FOCUS_BREAK_SECONDS = 5 * 60;

export type FocusMode = "study" | "break";

interface LearningTimerContextValue {
  state: TimerState;
  hydrated: boolean;
  isTrackingRoute: boolean;
  activeTopicLabel: string | null;
  isPaused: boolean;
  pauseReason: "hidden" | "idle" | null;
  sessionSeconds: number;
  todaySeconds: number;
  weekSeconds: number;
  learningStreak: number;
  setDailyGoal: (minutes: DailyGoalMinutes) => void;
  resetTimers: () => void;
  // Focus timer (25/5)
  focusMode: FocusMode;
  focusRemaining: number;
  focusRunning: boolean;
  startFocus: () => void;
  pauseFocus: () => void;
  resetFocus: (mode?: FocusMode) => void;
  switchFocusMode: (mode: FocusMode) => void;
}

const LearningTimerContext = createContext<LearningTimerContextValue | null>(null);

function resolveTrackingTopic(pathname: string): string | null {
  if (pathname.startsWith("/courses/")) {
    return pathname.replace("/courses/", "").split("/")[0] || "courses";
  }
  if (pathname.startsWith("/articles/")) {
    return `article:${pathname.replace("/articles/", "").split("/")[0] || "cs"}`;
  }
  if (pathname === "/practice" || pathname.startsWith("/practice/")) {
    return "practice";
  }
  if (pathname === "/libraries" || pathname.startsWith("/libraries/")) {
    return "libraries";
  }
  return null;
}

function prettifyTopic(topic: string | null): string | null {
  if (!topic) return null;
  if (topic.startsWith("article:")) {
    return topic.replace("article:", "").replace(/-/g, " ");
  }
  return topic.replace(/-/g, " ");
}

export function LearningTimerProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { celebrate } = useCelebration();

  const [state, setState] = useState<TimerState>(DEFAULT_TIMER_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isIdle, setIsIdle] = useState(false);

  // Focus Pomodoro state
  const [focusMode, setFocusMode] = useState<FocusMode>("study");
  const [focusRemaining, setFocusRemaining] = useState(FOCUS_STUDY_SECONDS);
  const [focusRunning, setFocusRunning] = useState(false);

  const lastActivityRef = useRef<number>(Date.now());
  const stateRef = useRef<TimerState>(DEFAULT_TIMER_STATE);
  const unsavedTicksRef = useRef<number>(0);

  const trackingTopic = resolveTrackingTopic(pathname);
  const isTrackingRoute = Boolean(siteConfig.features.enableLearningTimers && trackingTopic);

  useEffect(() => {
    const loaded = loadTimerState();
    setState(loaded);
    stateRef.current = loaded;
    setHydrated(true);
  }, []);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  // Reset per-page session counter when changing learning page
  useEffect(() => {
    setSessionSeconds(0);
  }, [pathname]);

  // Track tab visibility and user activity for 2-minute idle pause
  useEffect(() => {
    const handleVisibility = () => {
      const visible = document.visibilityState === "visible";
      setIsVisible(visible);
      if (visible) {
        lastActivityRef.current = Date.now();
        setIsIdle(false);
      }
    };

    const bumpActivity = () => {
      lastActivityRef.current = Date.now();
      setIsIdle((prev) => (prev ? false : prev));
    };

    window.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("pointerdown", bumpActivity, { passive: true });
    window.addEventListener("keydown", bumpActivity, { passive: true });
    window.addEventListener("scroll", bumpActivity, { passive: true });
    window.addEventListener("touchstart", bumpActivity, { passive: true });
    window.addEventListener("mousemove", bumpActivity, { passive: true });

    return () => {
      window.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pointerdown", bumpActivity);
      window.removeEventListener("keydown", bumpActivity);
      window.removeEventListener("scroll", bumpActivity);
      window.removeEventListener("touchstart", bumpActivity);
      window.removeEventListener("mousemove", bumpActivity);
    };
  }, []);

  // Main automatic tracking tick (every 1s)
  useEffect(() => {
    if (!hydrated || !isTrackingRoute || !trackingTopic) return;

    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") {
        setIsVisible(false);
        return;
      }
      if (Date.now() - lastActivityRef.current > IDLE_LIMIT_MS) {
        setIsIdle(true);
        return;
      }

      const today = getTodayKey();
      setSessionSeconds((s) => s + 1);
      setState((prev) => {
        const next: TimerState = {
          ...prev,
          totalSeconds: prev.totalSeconds + 1,
          secondsByDate: {
            ...prev.secondsByDate,
            [today]: (prev.secondsByDate[today] ?? 0) + 1,
          },
          secondsByTopic: {
            ...prev.secondsByTopic,
            [trackingTopic]: (prev.secondsByTopic[trackingTopic] ?? 0) + 1,
          },
        };
        unsavedTicksRef.current += 1;
        if (unsavedTicksRef.current >= 5) {
          saveTimerState(next);
          unsavedTicksRef.current = 0;
        }
        return next;
      });
    }, 1000);

    return () => {
      window.clearInterval(timer);
      saveTimerState(stateRef.current);
      unsavedTicksRef.current = 0;
    };
  }, [hydrated, isTrackingRoute, trackingTopic]);

  // Focus Pomodoro countdown tick
  useEffect(() => {
    if (!focusRunning) return;
    const interval = window.setInterval(() => {
      setFocusRemaining((prev) => {
        if (prev <= 1) {
          setFocusRunning(false);
          if (focusMode === "study") {
            setState((current) => {
              const next = {
                ...current,
                focusSessionsCompleted: current.focusSessionsCompleted + 1,
              };
              saveTimerState(next);
              return next;
            });
            celebrate("25-min focus session done! Take a 5-min break.");
            setFocusMode("break");
            return FOCUS_BREAK_SECONDS;
          } else {
            celebrate("Break complete! Ready for the next session.");
            setFocusMode("study");
            return FOCUS_STUDY_SECONDS;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [focusRunning, focusMode, celebrate]);

  const setDailyGoal = useCallback((minutes: DailyGoalMinutes) => {
    setState((prev) => {
      const next = { ...prev, dailyGoalMinutes: minutes };
      saveTimerState(next);
      return next;
    });
  }, []);

  const resetTimers = useCallback(() => {
    clearTimerState();
    setState(DEFAULT_TIMER_STATE);
    setSessionSeconds(0);
    setFocusRunning(false);
    setFocusMode("study");
    setFocusRemaining(FOCUS_STUDY_SECONDS);
  }, []);

  const startFocus = useCallback(() => setFocusRunning(true), []);
  const pauseFocus = useCallback(() => setFocusRunning(false), []);
  const resetFocus = useCallback(
    (mode?: FocusMode) => {
      const target = mode ?? focusMode;
      setFocusRunning(false);
      setFocusMode(target);
      setFocusRemaining(target === "study" ? FOCUS_STUDY_SECONDS : FOCUS_BREAK_SECONDS);
    },
    [focusMode]
  );
  const switchFocusMode = useCallback((mode: FocusMode) => {
    setFocusRunning(false);
    setFocusMode(mode);
    setFocusRemaining(mode === "study" ? FOCUS_STUDY_SECONDS : FOCUS_BREAK_SECONDS);
  }, []);

  const todayKey = getTodayKey();
  const todaySeconds = hydrated ? state.secondsByDate[todayKey] ?? 0 : 0;

  let weekSeconds = 0;
  if (hydrated) {
    const cursor = new Date();
    for (let i = 0; i < 7; i++) {
      weekSeconds += state.secondsByDate[getTodayKey(cursor)] ?? 0;
      cursor.setDate(cursor.getDate() - 1);
    }
  }

  // Count a streak day when learner hits at least 1 minute of active study
  const learningStreak = hydrated ? computeStreak(state.secondsByDate, 60) : 0;
  const pauseReason = !isVisible ? "hidden" : isIdle ? "idle" : null;

  return (
    <LearningTimerContext.Provider
      value={{
        state,
        hydrated,
        isTrackingRoute,
        activeTopicLabel: prettifyTopic(trackingTopic),
        isPaused: Boolean(pauseReason),
        pauseReason,
        sessionSeconds,
        todaySeconds,
        weekSeconds,
        learningStreak,
        setDailyGoal,
        resetTimers,
        focusMode,
        focusRemaining,
        focusRunning,
        startFocus,
        pauseFocus,
        resetFocus,
        switchFocusMode,
      }}
    >
      {children}
    </LearningTimerContext.Provider>
  );
}

export function useLearningTimer() {
  const ctx = useContext(LearningTimerContext);
  if (!ctx) throw new Error("useLearningTimer must be used inside LearningTimerProvider");
  return ctx;
}
