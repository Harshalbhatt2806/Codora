/**
 * Browser-only storage helpers for progress, bookmarks, articles, libraries, and practice.
 * No database or login is required. Everything stays in the visitor's own browser.
 */

export interface StoredProgress {
  completedLessons: string[];
  bookmarks: string[];
  quizScores: Record<string, { bestScore: number; total: number; attempts: number }>;
  roadmapSteps: Record<string, number[]>;
  completedProjects: string[];
  lastVisitedSlug: string | null;
  completedArticles: string[];
  bookmarkedArticles: string[];
  learnedLibraries: string[];
  solvedPractice: string[];
  revisePractice: string[];
  practiceDates: Record<string, number>;
}

export const STORAGE_KEY = "ysn_learning_state_v1";
export const THEME_KEY = "ysn_theme_preference_v1";

export const DEFAULT_PROGRESS: StoredProgress = {
  completedLessons: [],
  bookmarks: [],
  quizScores: {},
  roadmapSteps: {},
  completedProjects: [],
  lastVisitedSlug: null,
  completedArticles: [],
  bookmarkedArticles: [],
  learnedLibraries: [],
  solvedPractice: [],
  revisePractice: [],
  practiceDates: {},
};

export function getTodayKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function computeStreak(dateMap: Record<string, number>, minValue = 1): number {
  let streak = 0;
  const cursor = new Date();
  const todayKey = getTodayKey(cursor);
  // If nothing recorded today yet, check starting from yesterday so active streaks stay visible
  if ((dateMap[todayKey] ?? 0) < minValue) {
    cursor.setDate(cursor.getDate() - 1);
  }
  for (let i = 0; i < 365; i++) {
    const key = getTodayKey(cursor);
    if ((dateMap[key] ?? 0) >= minValue) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function loadProgress(): StoredProgress {
  if (typeof window === "undefined") {
    return DEFAULT_PROGRESS;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      quizScores: parsed.quizScores && typeof parsed.quizScores === "object" ? parsed.quizScores : {},
      roadmapSteps:
        parsed.roadmapSteps && typeof parsed.roadmapSteps === "object" ? parsed.roadmapSteps : {},
      completedProjects: Array.isArray(parsed.completedProjects) ? parsed.completedProjects : [],
      lastVisitedSlug: typeof parsed.lastVisitedSlug === "string" ? parsed.lastVisitedSlug : null,
      completedArticles: Array.isArray(parsed.completedArticles) ? parsed.completedArticles : [],
      bookmarkedArticles: Array.isArray(parsed.bookmarkedArticles) ? parsed.bookmarkedArticles : [],
      learnedLibraries: Array.isArray(parsed.learnedLibraries) ? parsed.learnedLibraries : [],
      solvedPractice: Array.isArray(parsed.solvedPractice) ? parsed.solvedPractice : [],
      revisePractice: Array.isArray(parsed.revisePractice) ? parsed.revisePractice : [],
      practiceDates:
        parsed.practiceDates && typeof parsed.practiceDates === "object" ? parsed.practiceDates : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(state: StoredProgress): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}

export function clearProgress(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore errors
  }
}
