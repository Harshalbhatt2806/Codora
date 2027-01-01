import type { OriginalChallenge } from "@/types/extras";

/**
 * 100% original coding challenges written for this platform.
 * Edit, add, or remove challenges easily without changing any UI code.
 */
export const OUR_CHALLENGES: OriginalChallenge[] = [
  {
    id: "our-1",
    platform: "ours",
    title: "Count Vowels Safely",
    topic: "Strings",
    difficulty: "Easy",
    prompt: "Given a string of arbitrary characters, return the total count of English vowels (a, e, i, o, u), ignoring uppercase and lowercase differences.",
    constraints: ["0 ≤ text.length ≤ 100,000", "Handle empty strings and punctuation cleanly."],
    hints: ["Lowercase each character once or check against a Set of vowels.", "Use a single linear scan without regex overhead if desired."],
    solutionLanguage: "javascript",
    solution: `function countVowels(text) {
  const vowels = new Set(["a", "e", "i", "o", "u"]);
  let count = 0;
  for (const ch of text.toLowerCase()) {
    if (vowels.has(ch)) count += 1;
  }
  return count;
}

console.log(countVowels("Hello World!")); // 3`,
    explanation: "Lowercasing once normalizes A/a together. Checking membership in a Set keeps each lookup O(1), yielding a clean single-pass counter.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1) extra (Set size is constant 5)",
    sheets: ["beginner-50", "dsa-150"],
  },
  {
    id: "our-2",
    platform: "ours",
    title: "Find Second Largest Distinct Value",
    topic: "Arrays",
    difficulty: "Easy",
    prompt: "Given an integer array, return the second largest distinct integer. Return null if fewer than two distinct integers exist.",
    constraints: ["Handle negative numbers properly.", "Do not sort the entire array."],
    hints: ["Track two variables: largest and secondLargest initialized to -Infinity.", "Skip values equal to largest when updating secondLargest."],
    solutionLanguage: "javascript",
    solution: `function secondLargest(nums) {
  let max = -Infinity;
  let second = -Infinity;
  for (const n of nums) {
    if (n > max) {
      second = max;
      max = n;
    } else if (n < max && n > second) {
      second = n;
    }
  }
  return second === -Infinity ? null : second;
}

console.log(secondLargest([4, 9, 9, 2, 7])); // 7`,
    explanation: "Maintaining the top two distinct values in one pass avoids O(n log n) sorting and gracefully handles duplicates like [9, 9].",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    sheets: ["beginner-50", "dsa-150", "interview-prep"],
  },
  {
    id: "our-3",
    platform: "ours",
    title: "First Non-Repeating Character",
    topic: "Hashing",
    difficulty: "Easy",
    prompt: "Given a string, return the index of the first character that appears exactly once. Return -1 if every character repeats.",
    constraints: ["Strings may contain letters, digits, or spaces."],
    hints: ["Build a frequency map on pass 1.", "Return the first index with count === 1 on pass 2."],
    solutionLanguage: "javascript",
    solution: `function firstUniqueChar(text) {
  const counts = new Map();
  for (const ch of text) {
    counts.set(ch, (counts.get(ch) ?? 0) + 1);
  }
  for (let i = 0; i < text.length; i++) {
    if (counts.get(text[i]) === 1) return i;
  }
  return -1;
}

console.log(firstUniqueChar("swiss")); // 1 ('w')`,
    explanation: "Two linear passes using a Map give exact frequency tracking while preserving original index order.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(k) unique chars",
    sheets: ["beginner-50", "dsa-150", "interview-prep"],
  },
  {
    id: "our-4",
    platform: "ours",
    title: "Chunk Array Into Fixed Batches",
    topic: "Arrays",
    difficulty: "Easy",
    prompt: "Split an array into consecutive sub-arrays of length size. The final batch may hold fewer items if the total length does not divide evenly.",
    constraints: ["size ≥ 1", "Return [] for an empty input array."],
    hints: ["Advance a loop index by size each step.", "Use array.slice(i, i + size) to extract each batch cleanly."],
    solutionLanguage: "javascript",
    solution: `function chunk(items, size) {
  if (size <= 0) throw new Error("size must be positive");
  const out = [];
  for (let i = 0; i < items.length; i += size) {
    out.push(items.slice(i, i + size));
  }
  return out;
}

console.log(chunk([1, 2, 3, 4, 5], 2)); // [[1,2],[3,4],[5]]`,
    explanation: "Stepping by size and slicing avoids mutating the input array and handles trailing partial chunks automatically.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    sheets: ["beginner-50"],
  },
  {
    id: "our-5",
    platform: "ours",
    title: "Check Balanced Brackets",
    topic: "Stack",
    difficulty: "Easy",
    prompt: "Given a string containing (), {}, and [] characters alongside optional text, determine whether every opening bracket closes in the exact proper nested order.",
    constraints: ["Ignore non-bracket characters.", "Empty strings are balanced."],
    hints: ["Push opening brackets onto a stack.", "When seeing a closing bracket, confirm the top of the stack matches."],
    solutionLanguage: "javascript",
    solution: `function isBalanced(text) {
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const openers = new Set(Object.values(pairs));
  const stack = [];
  for (const ch of text) {
    if (openers.has(ch)) stack.push(ch);
    else if (pairs[ch]) {
      if (stack.pop() !== pairs[ch]) return false;
    }
  }
  return stack.length === 0;
}

console.log(isBalanced("{[a + (b * c)]}")); // true`,
    explanation: "A LIFO stack naturally models nested scopes so closing brackets always pair with the most recent unmatched opener.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    sheets: ["beginner-50", "dsa-150", "interview-prep"],
  },
  {
    id: "our-6",
    platform: "ours",
    title: "Compact Run-Length Encoder",
    topic: "Strings",
    difficulty: "Easy",
    prompt: "Compress consecutive repeated characters into character + count pairs (e.g., \"aaabbc\" -> \"a3b2c1\"). Return the original string if the encoded version is not shorter.",
    constraints: ["Assume input contains no digits."],
    hints: ["Track current run character and run length.", "Flush the final run after the loop completes."],
    solutionLanguage: "javascript",
    solution: `function compressRuns(s) {
  if (!s) return "";
  let out = "";
  let count = 1;
  for (let i = 1; i <= s.length; i++) {
    if (s[i] === s[i - 1]) {
      count += 1;
    } else {
      out += s[i - 1] + count;
      count = 1;
    }
  }
  return out.length < s.length ? out : s;
}

console.log(compressRuns("aaabbbccaa")); // "a3b3c2a2"`,
    explanation: "Iterating to i === s.length naturally flushes the trailing character group with zero duplicated code.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    sheets: ["beginner-50", "dsa-150"],
  },
  {
    id: "our-7",
    platform: "ours",
    title: "Longest Substring Without Repeats",
    topic: "Sliding Window",
    difficulty: "Medium",
    prompt: "Find the length of the longest contiguous substring containing zero duplicate characters.",
    constraints: ["0 ≤ text.length ≤ 100,000"],
    hints: ["Maintain a sliding window [left, right].", "Store each character's last seen index in a Map and jump left past duplicates."],
    solutionLanguage: "javascript",
    solution: `function longestUnique(s) {
  const seen = new Map();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (seen.has(ch) && seen.get(ch) >= left) {
      left = seen.get(ch) + 1;
    }
    seen.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}

console.log(longestUnique("abcbdeaf")); // 6 ("cbdeaf")`,
    explanation: "Jumping left forward to lastIndex + 1 ensures both pointers move strictly right, keeping runtime linear.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(min(n, alphabet))",
    sheets: ["dsa-150", "interview-prep"],
  },
  {
    id: "our-8",
    platform: "ours",
    title: "Group Words by Anagram Signature",
    topic: "Hashing",
    difficulty: "Medium",
    prompt: "Partition a list of lowercase words into groups where all words in a group contain the exact same letters with the same frequencies.",
    constraints: ["Preserve all input words including duplicates."],
    hints: ["Compute a canonical key per word (sorted characters or 26-letter count signature).", "Push words sharing the same key into a Map bucket."],
    solutionLanguage: "javascript",
    solution: `function groupAnagrams(words) {
  const groups = new Map();
  for (const word of words) {
    const key = word.split("").sort().join("");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(word);
  }
  return Array.from(groups.values());
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));`,
    explanation: "Every anagram shares an identical sorted character signature, grouping matches in one clean Map pass.",
    timeComplexity: "O(n · k log k)",
    spaceComplexity: "O(n · k)",
    sheets: ["dsa-150", "interview-prep"],
  },
  {
    id: "our-9",
    platform: "ours",
    title: "Merge Overlapping Time Intervals",
    topic: "Intervals",
    difficulty: "Medium",
    prompt: "Given an array of [start, end] study session intervals, merge all overlapping intervals and return the sorted non-overlapping schedule.",
    constraints: ["Intervals may touch at boundaries: [1, 3] and [3, 5] merge into [1, 5]."],
    hints: ["Sort intervals by start time ascending.", "Compare each interval's start with the end of the last merged interval."],
    solutionLanguage: "javascript",
    solution: `function mergeIntervals(intervals) {
  if (!intervals.length) return [];
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const out = [[...sorted[0]]];
  for (let i = 1; i < sorted.length; i++) {
    const [s, e] = sorted[i];
    const last = out[out.length - 1];
    if (s <= last[1]) last[1] = Math.max(last[1], e);
    else out.push([s, e]);
  }
  return out;
}

console.log(mergeIntervals([[1, 3], [2, 6], [8, 10], [10, 12]])); // [[1,6],[8,12]]`,
    explanation: "Sorting by start guarantees any overlap can only occur with the most recently pushed interval.",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
    sheets: ["dsa-150", "interview-prep"],
  },
  {
    id: "our-10",
    platform: "ours",
    title: "Minimum Coin Change Count",
    topic: "Dynamic Programming",
    difficulty: "Medium",
    prompt: "Given coin denominations and a target amount, compute the minimum number of coins required to form the amount exactly, or -1 if impossible.",
    constraints: ["Each coin denomination may be reused unlimited times."],
    hints: ["Create dp[0..amount] initialized to Infinity with dp[0] = 0.", "For each sub-amount a, try every coin ≤ a."],
    solutionLanguage: "javascript",
    solution: `function minCoins(coins, amount) {
  const dp = Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (coin <= a && dp[a - coin] + 1 < dp[a]) {
        dp[a] = dp[a - coin] + 1;
      }
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}

console.log(minCoins([1, 3, 4], 6)); // 2 (3 + 3)`,
    explanation: "Greedy picks 4+1+1 (3 coins), whereas bottom-up DP finds optimal 3+3 (2 coins) by combining smaller subproblems.",
    timeComplexity: "O(amount × coins)",
    spaceComplexity: "O(amount)",
    sheets: ["dsa-150", "interview-prep"],
  },
  {
    id: "our-11",
    platform: "ours",
    title: "Debounce Rapid Function Calls",
    topic: "JavaScript",
    difficulty: "Medium",
    prompt: "Write a debounce(fn, delayMs) helper that delays invoking fn until delayMs milliseconds have elapsed since the most recent call.",
    constraints: ["Preserve arguments and clear pending timers on repeated calls."],
    hints: ["Hold a timerId variable inside a closure.", "Call clearTimeout(timerId) before scheduling setTimeout."],
    solutionLanguage: "javascript",
    solution: `function debounce(fn, delayMs) {
  let timerId = null;
  return (...args) => {
    if (timerId) clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delayMs);
  };
}

const search = debounce((q) => console.log("Query:", q), 250);
search("r");
search("re");
search("react"); // Logs only "Query: react"`,
    explanation: "Closures keep timerId private across invocations so bursts of events collapse into one clean delayed execution.",
    timeComplexity: "O(1) per call",
    spaceComplexity: "O(1)",
    sheets: ["interview-prep"],
  },
  {
    id: "our-12",
    platform: "ours",
    title: "Design Fixed-Capacity Rate Limiter",
    topic: "System Design",
    difficulty: "Hard",
    prompt: "Implement a sliding-window rate limiter allowing at most maxRequests timestamps inside any windowMs interval for a given client key.",
    constraints: ["Evict expired timestamps lazily on each check.", "Return true if allowed, false if throttled."],
    hints: ["Store an array/queue of accepted timestamps per key.", "Shift out timestamps older than now - windowMs before comparing length."],
    solutionLanguage: "javascript",
    solution: `class SlidingRateLimiter {
  constructor(maxRequests, windowMs) {
    this.max = maxRequests;
    this.windowMs = windowMs;
    this.buckets = new Map();
  }

  allow(key, now = Date.now()) {
    const cutoff = now - this.windowMs;
    const list = (this.buckets.get(key) ?? []).filter((t) => t > cutoff);
    if (list.length >= this.max) {
      this.buckets.set(key, list);
      return false;
    }
    list.push(now);
    this.buckets.set(key, list);
    return true;
  }
}

const limiter = new SlidingRateLimiter(2, 1000);
console.log(limiter.allow("u1", 0), limiter.allow("u1", 200), limiter.allow("u1", 500)); // true true false`,
    explanation: "Pruning timestamps older than cutoff tracks exact rolling-window traffic without boundary burst spikes.",
    timeComplexity: "O(k) per check (k ≤ maxRequests)",
    spaceComplexity: "O(clients × maxRequests)",
    sheets: ["dsa-150", "interview-prep"],
  },
];
