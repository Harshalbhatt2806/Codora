import type { ExternalProblem } from "@/types/extras";

/**
 * Curated list of links ONLY (title, topic, difficulty, official problem URL).
 * No problem statements, examples, solutions, or logos are copied.
 */
const HR_RAW: Array<[string, string, string, "Easy" | "Medium" | "Hard", boolean, boolean]> = [
  ["solve-me-first", "Solve Me First", "Basics", "Easy", true, false],
  ["simple-array-sum", "Simple Array Sum", "Arrays", "Easy", true, false],
  ["compare-the-triplets", "Compare the Triplets", "Arrays", "Easy", true, false],
  ["a-very-big-sum", "A Very Big Sum", "Math", "Easy", true, false],
  ["diagonal-difference", "Diagonal Difference", "Matrix", "Easy", true, false],
  ["plus-minus", "Plus Minus", "Arrays", "Easy", true, false],
  ["staircase", "Staircase", "Strings", "Easy", true, false],
  ["mini-max-sum", "Mini-Max Sum", "Arrays", "Easy", true, false],
  ["birthday-cake-candles", "Birthday Cake Candles", "Arrays", "Easy", true, false],
  ["time-conversion", "Time Conversion", "Strings", "Easy", true, false],
  ["grading", "Grading Students", "Math", "Easy", true, false],
  ["apple-and-orange", "Apple and Orange", "Math", "Easy", true, false],
  ["kangaroo", "Number Line Jumps", "Math", "Easy", true, false],
  ["breaking-best-and-worst-records", "Breaking the Records", "Arrays", "Easy", true, false],
  ["divisible-sum-pairs", "Divisible Sum Pairs", "Arrays", "Easy", true, false],
  ["migratory-birds", "Migratory Birds", "Hashing", "Easy", true, false],
  ["sock-merchant", "Sales by Match", "Hashing", "Easy", true, false],
  ["counting-valleys", "Counting Valleys", "Strings", "Easy", true, false],
  ["repeated-string", "Repeated String", "Strings", "Easy", true, false],
  ["jumping-on-the-clouds", "Jumping on the Clouds", "Greedy", "Easy", true, false],
  ["2d-array", "2D Array - DS", "Matrix", "Easy", false, true],
  ["ctci-array-left-rotation", "Arrays: Left Rotation", "Arrays", "Easy", false, true],
  ["ctci-ransom-note", "Hash Tables: Ransom Note", "Hashing", "Easy", false, true],
  ["two-strings", "Two Strings", "Hashing", "Easy", false, false],
  ["ctci-making-anagrams", "Strings: Making Anagrams", "Strings", "Easy", false, false],
  ["balanced-brackets", "Balanced Brackets", "Stack", "Medium", false, true],
  ["ctci-queue-using-two-stacks", "Queues: A Tale of Two Stacks", "Stack", "Medium", false, true],
  ["new-year-chaos", "New Year Chaos", "Arrays", "Medium", false, false],
  ["sherlock-and-anagrams", "Sherlock and Anagrams", "Hashing", "Medium", false, false],
  ["count-triplets-1", "Count Triplets", "Hashing", "Medium", false, false],
  ["frequency-queries", "Frequency Queries", "Hashing", "Medium", false, false],
  ["largest-rectangle", "Largest Rectangle", "Stack", "Medium", false, false],
  ["sparse-arrays", "Sparse Arrays", "Hashing", "Medium", false, false],
  ["tree-level-order-traversal", "Tree: Level Order Traversal", "Trees", "Easy", false, false],
  ["tree-height-of-a-binary-tree", "Tree: Height of a Binary Tree", "Trees", "Easy", false, false],
];

export const HACKERRANK_PROBLEMS: ExternalProblem[] = HR_RAW.map(
  ([slug, title, topic, difficulty, b50, prep], idx) => ({
    id: `hr-${slug}`,
    platform: "hackerrank",
    title,
    topic,
    difficulty,
    url: `https://www.hackerrank.com/challenges/${slug}/problem`,
    sheets: [
      ...(b50 ? (["beginner-50"] as const) : []),
      ...(idx < 30 ? (["dsa-150"] as const) : []),
      ...(prep ? (["interview-prep"] as const) : []),
    ],
  })
);
