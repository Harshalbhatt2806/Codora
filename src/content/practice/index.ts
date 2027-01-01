import type { PracticeItem, StudySheetId } from "@/types/extras";
import { GFG_PROBLEMS } from "./geeksforgeeks";
import { HACKERRANK_PROBLEMS } from "./hackerrank";
import { LEETCODE_PROBLEMS } from "./leetcode";
import { OUR_CHALLENGES } from "./our-challenges";

export const STUDY_SHEETS: Array<{
  id: StudySheetId;
  name: string;
  description: string;
}> = [
  {
    id: "beginner-50",
    name: "Beginner 50",
    description: "Build core fluency in arrays, strings, hashing, loops, and basic stacks.",
  },
  {
    id: "dsa-150",
    name: "DSA 150",
    description: "Comprehensive coverage of trees, graphs, DP, sliding window, and greedy patterns.",
  },
  {
    id: "interview-prep",
    name: "Interview Preparation",
    description: "High-signal classic problems frequently discussed in technical interviews.",
  },
];

export const ALL_PRACTICE_ITEMS: PracticeItem[] = [
  ...OUR_CHALLENGES,
  ...LEETCODE_PROBLEMS,
  ...HACKERRANK_PROBLEMS,
  ...GFG_PROBLEMS,
];

export const PRACTICE_TOPICS: string[] = Array.from(
  new Set(ALL_PRACTICE_ITEMS.map((item) => item.topic))
).sort();

/** Deterministic daily challenge rotated by calendar date */
export function getDailyChallenge(date: Date = new Date()): PracticeItem {
  const dayNumber = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000
  );
  return OUR_CHALLENGES[dayNumber % OUR_CHALLENGES.length];
}
