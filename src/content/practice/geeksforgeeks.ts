import type { ExternalProblem } from "@/types/extras";

/**
 * Curated list of links ONLY (title, topic, difficulty, official problem URL).
 * No problem statements, examples, solutions, or logos are copied.
 */
const GFG_RAW: Array<[string, string, string, "Easy" | "Medium" | "Hard", boolean, boolean]> = [
  ["missing-number-in-array1416", "Missing in Array", "Arrays", "Easy", true, true],
  ["second-largest3735", "Second Largest", "Arrays", "Easy", true, false],
  ["check-for-binary", "Check for Binary String", "Strings", "Easy", true, false],
  ["palindrome-string0817", "Palindrome String", "Strings", "Easy", true, false],
  ["reverse-a-string", "Reverse a String", "Strings", "Easy", true, false],
  ["reverse-a-linked-list", "Reverse a Linked List", "Linked List", "Easy", true, true],
  ["print-linked-list-elements", "Print Linked List", "Linked List", "Easy", true, false],
  ["parenthesis-checker2744", "Parenthesis Checker", "Stack", "Easy", true, true],
  ["binary-search-1587115620", "Binary Search", "Binary Search", "Easy", true, true],
  ["bubble-sort", "Bubble Sort", "Sorting", "Easy", true, false],
  ["insertion-sort", "Insertion Sort", "Sorting", "Easy", true, false],
  ["selection-sort", "Selection Sort", "Sorting", "Easy", true, false],
  ["subarray-with-given-sum-1587115621", "Indexes of Subarray Sum", "Sliding Window", "Medium", false, true],
  ["kadanes-algorithm-1587115620", "Kadane's Algorithm", "Arrays", "Medium", false, true],
  ["leaders-in-an-array-1587115620", "Array Leaders", "Arrays", "Easy", false, false],
  ["sort-an-array-of-0s-1s-and-2s4231", "Sort 0s, 1s and 2s", "Arrays", "Medium", false, true],
  ["equilibrium-point-1587115620", "Equilibrium Point", "Arrays", "Easy", false, false],
  ["majority-element-1587115620", "Majority Element", "Arrays", "Medium", false, true],
  ["find-duplicates-in-an-array", "Array Duplicates", "Hashing", "Easy", false, false],
  ["minimum-number-of-jumps-1587115620", "Minimum Jumps", "Greedy", "Medium", false, false],
  ["detect-loop-in-linked-list", "Detect Loop in Linked List", "Linked List", "Medium", false, true],
  ["finding-middle-element-in-a-linked-list", "Middle of a Linked List", "Linked List", "Easy", false, false],
  ["nth-node-from-end-of-linked-list", "Kth from End of Linked List", "Linked List", "Easy", false, false],
  ["merge-two-sorted-linked-lists", "Merge two sorted linked lists", "Linked List", "Medium", false, false],
  ["height-of-binary-tree", "Height of Binary Tree", "Trees", "Easy", false, false],
  ["level-order-traversal", "Level order traversal", "Trees", "Easy", false, false],
  ["left-view-of-binary-tree", "Left View of Binary Tree", "Trees", "Easy", false, true],
  ["check-for-bst", "Check for BST", "Trees", "Easy", false, true],
  ["diameter-of-binary-tree", "Diameter of a Binary Tree", "Trees", "Medium", false, false],
  ["lowest-common-ancestor-in-a-bst", "Lowest Common Ancestor in a BST", "Trees", "Easy", false, false],
  ["bfs-traversal-of-graph", "BFS of Graph", "Graphs", "Easy", false, true],
  ["depth-first-traversal-for-a-graph", "DFS of Graph", "Graphs", "Easy", false, true],
  ["detect-cycle-in-an-undirected-graph", "Undirected Graph Cycle", "Graphs", "Medium", false, true],
  ["topological-sort", "Topological Sort", "Graphs", "Medium", false, true],
  ["implementing-dijkstra-set-1-adjacency-matrix", "Dijkstra Algorithm", "Graphs", "Medium", false, true],
  ["0-1-knapsack-problem0945", "0 - 1 Knapsack Problem", "Dynamic Programming", "Medium", false, true],
  ["longest-common-subsequence-1587115620", "Longest Common Subsequence", "Dynamic Programming", "Medium", false, true],
  ["longest-increasing-subsequence-1587115620", "Longest Increasing Subsequence", "Dynamic Programming", "Medium", false, false],
  ["coin-change2448", "Coin Change (Count Ways)", "Dynamic Programming", "Medium", false, false],
  ["edit-distance3702", "Edit Distance", "Dynamic Programming", "Hard", false, false],
  ["n-meetings-in-one-room-1587115620", "N meetings in one room", "Greedy", "Easy", false, false],
  ["fractional-knapsack-1587115620", "Fractional Knapsack", "Greedy", "Medium", false, false],
  ["minimum-platforms-1587115620", "Minimum Platforms", "Greedy", "Medium", false, false],
  ["activity-selection-1587115620", "Activity Selection", "Greedy", "Easy", false, false],
  ["merge-sort", "Merge Sort", "Sorting", "Medium", false, false],
  ["quick-sort", "Quick Sort", "Sorting", "Medium", false, false],
  ["count-inversions-1587115620", "Count Inversions", "Sorting", "Medium", false, false],
  ["trapping-rain-water-1587115621", "Trapping Rain Water", "Two Pointers", "Hard", false, false],
];

export const GFG_PROBLEMS: ExternalProblem[] = GFG_RAW.map(
  ([slug, title, topic, difficulty, b50, prep], idx) => ({
    id: `gfg-${slug}`,
    platform: "geeksforgeeks",
    title,
    topic,
    difficulty,
    url: `https://www.geeksforgeeks.org/problems/${slug}/1`,
    sheets: [
      ...(b50 ? (["beginner-50"] as const) : []),
      ...(idx < 39 ? (["dsa-150"] as const) : []),
      ...(prep ? (["interview-prep"] as const) : []),
    ],
  })
);
