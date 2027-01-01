export type DailyGoalMinutes = 15 | 30 | 60;

export interface TimerState {
  totalSeconds: number;
  secondsByDate: Record<string, number>;
  secondsByTopic: Record<string, number>;
  dailyGoalMinutes: DailyGoalMinutes;
  focusSessionsCompleted: number;
}

export const TIMER_STORAGE_KEY = "ysn_learning_timer_v1";

export const DEFAULT_TIMER_STATE: TimerState = {
  totalSeconds: 0,
  secondsByDate: {},
  secondsByTopic: {},
  dailyGoalMinutes: 30,
  focusSessionsCompleted: 0,
};

export function loadTimerState(): TimerState {
  if (typeof window === "undefined") return DEFAULT_TIMER_STATE;
  try {
    const raw = window.localStorage.getItem(TIMER_STORAGE_KEY);
    if (!raw) return DEFAULT_TIMER_STATE;
    const parsed = JSON.parse(raw) as Partial<TimerState>;
    const goal = parsed.dailyGoalMinutes;
    return {
      totalSeconds: typeof parsed.totalSeconds === "number" ? Math.max(0, parsed.totalSeconds) : 0,
      secondsByDate:
        parsed.secondsByDate && typeof parsed.secondsByDate === "object" ? parsed.secondsByDate : {},
      secondsByTopic:
        parsed.secondsByTopic && typeof parsed.secondsByTopic === "object"
          ? parsed.secondsByTopic
          : {},
      dailyGoalMinutes: goal === 15 || goal === 30 || goal === 60 ? goal : 30,
      focusSessionsCompleted:
        typeof parsed.focusSessionsCompleted === "number" ? parsed.focusSessionsCompleted : 0,
    };
  } catch {
    return DEFAULT_TIMER_STATE;
  }
}

export function saveTimerState(state: TimerState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(TIMER_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage issues gracefully
  }
}

export function clearTimerState(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(TIMER_STORAGE_KEY);
  } catch {
    // Ignore errors
  }
}

export function formatDurationCompact(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) return `${hrs}h ${mins}m`;
  if (mins > 0) return `${mins}m ${String(secs).padStart(2, "0")}s`;
  return `${secs}s`;
}

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
