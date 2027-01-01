"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_PROGRESS,
  clearProgress as clearStored,
  getTodayKey,
  loadProgress,
  saveProgress,
  type StoredProgress,
} from "@/lib/storage";
import { useCelebration } from "./CelebrationProvider";

interface ProgressContextValue {
  progress: StoredProgress;
  hydrated: boolean;
  toggleLessonComplete: (slug: string) => void;
  toggleBookmark: (slug: string) => void;
  recordQuizScore: (slug: string, score: number, total: number) => void;
  toggleRoadmapStep: (slug: string, step: number) => void;
  toggleProjectComplete: (projectKey: string) => void;
  toggleArticleComplete: (slug: string) => void;
  toggleArticleBookmark: (slug: string) => void;
  toggleLibraryLearned: (slug: string) => void;
  togglePracticeSolved: (id: string) => void;
  togglePracticeRevise: (id: string) => void;
  markVisited: (slug: string) => void;
  resetAllProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<StoredProgress>(DEFAULT_PROGRESS);
  const [hydrated, setHydrated] = useState(false);
  const { celebrate } = useCelebration();

  useEffect(() => {
    setProgress(loadProgress());
    setHydrated(true);
  }, []);

  const update = useCallback((updater: (prev: StoredProgress) => StoredProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      saveProgress(next);
      return next;
    });
  }, []);

  const toggleLessonComplete = useCallback(
    (slug: string) => {
      let nowDone = false;
      update((prev) => {
        const exists = prev.completedLessons.includes(slug);
        nowDone = !exists;
        return {
          ...prev,
          completedLessons: exists
            ? prev.completedLessons.filter((s) => s !== slug)
            : [...prev.completedLessons, slug],
        };
      });
      if (nowDone) celebrate("Lesson completed! Nice work.");
    },
    [update, celebrate]
  );

  const toggleBookmark = useCallback(
    (slug: string) => {
      update((prev) => {
        const exists = prev.bookmarks.includes(slug);
        return {
          ...prev,
          bookmarks: exists
            ? prev.bookmarks.filter((s) => s !== slug)
            : [...prev.bookmarks, slug],
        };
      });
    },
    [update]
  );

  const recordQuizScore = useCallback(
    (slug: string, score: number, total: number) => {
      update((prev) => {
        const current = prev.quizScores[slug];
        const bestScore = current ? Math.max(current.bestScore, score) : score;
        const attempts = current ? current.attempts + 1 : 1;
        return {
          ...prev,
          quizScores: {
            ...prev.quizScores,
            [slug]: { bestScore, total, attempts },
          },
        };
      });
      if (total > 0 && score / total >= 0.75) {
        celebrate(`Great quiz score: ${score}/${total}!`);
      }
    },
    [update, celebrate]
  );

  const toggleRoadmapStep = useCallback(
    (slug: string, step: number) => {
      update((prev) => {
        const existing = prev.roadmapSteps[slug] ?? [];
        const has = existing.includes(step);
        const nextSteps = has
          ? existing.filter((n) => n !== step)
          : [...existing, step].sort((a, b) => a - b);
        return {
          ...prev,
          roadmapSteps: {
            ...prev.roadmapSteps,
            [slug]: nextSteps,
          },
        };
      });
    },
    [update]
  );

  const toggleProjectComplete = useCallback(
    (projectKey: string) => {
      let nowDone = false;
      update((prev) => {
        const exists = prev.completedProjects.includes(projectKey);
        nowDone = !exists;
        return {
          ...prev,
          completedProjects: exists
            ? prev.completedProjects.filter((k) => k !== projectKey)
            : [...prev.completedProjects, projectKey],
        };
      });
      if (nowDone) celebrate("Project marked built!");
    },
    [update, celebrate]
  );

  const toggleArticleComplete = useCallback(
    (slug: string) => {
      let nowDone = false;
      update((prev) => {
        const exists = prev.completedArticles.includes(slug);
        nowDone = !exists;
        return {
          ...prev,
          completedArticles: exists
            ? prev.completedArticles.filter((s) => s !== slug)
            : [...prev.completedArticles, slug],
        };
      });
      if (nowDone) celebrate("Article completed! Keep going.");
    },
    [update, celebrate]
  );

  const toggleArticleBookmark = useCallback(
    (slug: string) => {
      update((prev) => {
        const exists = prev.bookmarkedArticles.includes(slug);
        return {
          ...prev,
          bookmarkedArticles: exists
            ? prev.bookmarkedArticles.filter((s) => s !== slug)
            : [...prev.bookmarkedArticles, slug],
        };
      });
    },
    [update]
  );

  const toggleLibraryLearned = useCallback(
    (slug: string) => {
      update((prev) => {
        const exists = prev.learnedLibraries.includes(slug);
        return {
          ...prev,
          learnedLibraries: exists
            ? prev.learnedLibraries.filter((s) => s !== slug)
            : [...prev.learnedLibraries, slug],
        };
      });
    },
    [update]
  );

  const togglePracticeSolved = useCallback(
    (id: string) => {
      let nowSolved = false;
      update((prev) => {
        const exists = prev.solvedPractice.includes(id);
        nowSolved = !exists;
        const today = getTodayKey();
        const nextDates = { ...prev.practiceDates };
        if (nowSolved) {
          nextDates[today] = (nextDates[today] ?? 0) + 1;
        }
        return {
          ...prev,
          solvedPractice: exists
            ? prev.solvedPractice.filter((item) => item !== id)
            : [...prev.solvedPractice, id],
          revisePractice: exists
            ? prev.revisePractice
            : prev.revisePractice.filter((item) => item !== id),
          practiceDates: nextDates,
        };
      });
      if (nowSolved) celebrate("Challenge solved!");
    },
    [update, celebrate]
  );

  const togglePracticeRevise = useCallback(
    (id: string) => {
      update((prev) => {
        const exists = prev.revisePractice.includes(id);
        return {
          ...prev,
          revisePractice: exists
            ? prev.revisePractice.filter((item) => item !== id)
            : [...prev.revisePractice, id],
        };
      });
    },
    [update]
  );

  const markVisited = useCallback(
    (slug: string) => {
      update((prev) =>
        prev.lastVisitedSlug === slug ? prev : { ...prev, lastVisitedSlug: slug }
      );
    },
    [update]
  );

  const resetAllProgress = useCallback(() => {
    clearStored();
    setProgress(DEFAULT_PROGRESS);
  }, []);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        hydrated,
        toggleLessonComplete,
        toggleBookmark,
        recordQuizScore,
        toggleRoadmapStep,
        toggleProjectComplete,
        toggleArticleComplete,
        toggleArticleBookmark,
        toggleLibraryLearned,
        togglePracticeSolved,
        togglePracticeRevise,
        markVisited,
        resetAllProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used inside ProgressProvider");
  return ctx;
}
