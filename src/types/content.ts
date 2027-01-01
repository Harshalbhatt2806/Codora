export type CategoryId =
  | "frontend"
  | "backend"
  | "databases"
  | "mobile"
  | "others"
  | "full-stack";

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  description: string;
  accent: string;
}

export interface TheorySection {
  title: string;
  content: string;
  keyPoints?: string[];
}

export interface CodeExample {
  title: string;
  language: string;
  code: string;
  explanation: string;
  output?: string;
}

export interface CheatSheetItem {
  topic: string;
  syntax: string;
  note: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface InterviewQuestion {
  question: string;
  answer: string;
  level: Difficulty;
}

export interface RoadmapStep {
  step: number;
  title: string;
  description: string;
  topics: string[];
}

export interface ProjectIdea {
  title: string;
  description: string;
  skills: string[];
  estimatedTime: string;
}

export interface LanguageProjects {
  beginner: ProjectIdea[];
  intermediate: ProjectIdea[];
  advanced: ProjectIdea[];
}

export interface LiveEditorStarter {
  html: string;
  css: string;
  js: string;
}

export interface LanguageContent {
  slug: string;
  name: string;
  shortName: string;
  category: CategoryId;
  difficulty: Difficulty;
  estimatedMinutes: number;
  badgeColor: string;
  tagline: string;
  summary: string;
  uses: string[];
  theory: TheorySection[];
  codeExamples: CodeExample[];
  cheatSheet: CheatSheetItem[];
  quiz: QuizQuestion[];
  interviewQuestions: InterviewQuestion[];
  roadmap: RoadmapStep[];
  projects: LanguageProjects;
  hasLiveEditor?: boolean;
  starterCode?: LiveEditorStarter;
}
