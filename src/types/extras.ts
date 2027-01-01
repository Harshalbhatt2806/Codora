export type ArticleTopicId =
  | "data-structures"
  | "algorithms"
  | "oop"
  | "dbms"
  | "operating-systems"
  | "computer-networks"
  | "system-design"
  | "aptitude";

export type ArticleDifficulty = "Beginner" | "Intermediate" | "Advanced";

export type DiagramKind =
  | "array-linked-list"
  | "bst-traversal"
  | "binary-search"
  | "sorting-bars"
  | "oop-pillars"
  | "design-patterns"
  | "acid-flow"
  | "db-indexing"
  | "process-states"
  | "cpu-scheduling"
  | "tcp-handshake"
  | "http-lifecycle"
  | "load-balancer"
  | "cache-aside"
  | "time-speed-distance"
  | "probability-tree";

export interface ArticleSection {
  title: string;
  content: string;
  keyPoints?: string[];
}

export interface ArticleComplexity {
  operation: string;
  best: string;
  average: string;
  worst: string;
  space: string;
}

export interface ArticleCode {
  cpp: string;
  java: string;
  python: string;
  javascript: string;
}

export interface ArticleContent {
  slug: string;
  title: string;
  topic: ArticleTopicId;
  difficulty: ArticleDifficulty;
  readMinutes: number;
  summary: string;
  diagram: DiagramKind;
  diagramCaption: string;
  sections: ArticleSection[];
  code: ArticleCode;
  codeNote: string;
  complexity: ArticleComplexity[];
  relatedSlugs: string[];
}

export interface ArticleTopicMeta {
  id: ArticleTopicId;
  name: string;
  description: string;
  accent: string;
}

export type LibraryCategoryId =
  | "web"
  | "animation-ui"
  | "backend"
  | "python-ai"
  | "testing";

export interface LibraryEntry {
  slug: string;
  name: string;
  category: LibraryCategoryId;
  language: string;
  accent: string;
  summary: string;
  install: string;
  exampleLanguage: string;
  example: string;
  projectIdea: string;
  docsUrl: string;
}

export interface LibraryCategoryMeta {
  id: LibraryCategoryId;
  name: string;
  description: string;
}

export type PracticePlatform =
  | "leetcode"
  | "hackerrank"
  | "geeksforgeeks"
  | "ours";

export type StudySheetId = "beginner-50" | "dsa-150" | "interview-prep";

export interface ExternalProblem {
  id: string;
  platform: "leetcode" | "hackerrank" | "geeksforgeeks";
  title: string;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  url: string;
  sheets: StudySheetId[];
}

export interface OriginalChallenge {
  id: string;
  platform: "ours";
  title: string;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  prompt: string;
  constraints: string[];
  hints: string[];
  solutionLanguage: string;
  solution: string;
  explanation: string;
  timeComplexity: string;
  spaceComplexity: string;
  sheets: StudySheetId[];
}

export type PracticeItem = ExternalProblem | OriginalChallenge;
