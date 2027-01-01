import type { CategoryId, CategoryMeta, LanguageContent } from "@/types/content";

import { htmlContent } from "./languages/html";
import { cssContent } from "./languages/css";
import { javascriptContent } from "./languages/javascript";
import { typescriptContent } from "./languages/typescript";
import { reactContent } from "./languages/react";
import { angularContent } from "./languages/angular";
import { vueContent } from "./languages/vue";

import { nodejsContent } from "./languages/nodejs";
import { pythonContent } from "./languages/python";
import { djangoContent } from "./languages/django";
import { javaContent } from "./languages/java";
import { springBootContent } from "./languages/spring-boot";
import { csharpContent } from "./languages/csharp";
import { phpContent } from "./languages/php";
import { laravelContent } from "./languages/laravel";
import { goContent } from "./languages/go";
import { rubyContent } from "./languages/ruby";
import { rustContent } from "./languages/rust";

import { sqlContent } from "./languages/sql";
import { mysqlContent } from "./languages/mysql";
import { postgresqlContent } from "./languages/postgresql";
import { mongodbContent } from "./languages/mongodb";
import { firebaseContent } from "./languages/firebase";

import { flutterContent } from "./languages/flutter";
import { dartContent } from "./languages/dart";
import { kotlinContent } from "./languages/kotlin";
import { swiftContent } from "./languages/swift";
import { reactNativeContent } from "./languages/react-native";

import { cContent } from "./languages/c";
import { cppContent } from "./languages/cpp";
import { rContent } from "./languages/r";
import { arduinoContent } from "./languages/arduino";
import { gitContent } from "./languages/git";
import { dockerContent } from "./languages/docker";

import { mernContent } from "./languages/mern";
import { meanContent } from "./languages/mean";
import { djangoReactContent } from "./languages/django-react";

/**
 * Category metadata displayed on Home, Courses, Roadmaps, Projects, Quizzes, and Cheat Sheets.
 */
export const CATEGORIES: CategoryMeta[] = [
  {
    id: "frontend",
    name: "Frontend",
    description: "Markup, styling, interactive logic, and modern UI frameworks for the browser.",
    accent: "#0d9488",
  },
  {
    id: "backend",
    name: "Backend",
    description: "Server-side languages and frameworks for APIs, automation, and scalable services.",
    accent: "#4f46e5",
  },
  {
    id: "databases",
    name: "Databases",
    description: "Relational SQL systems, document stores, and managed cloud data platforms.",
    accent: "#0284c7",
  },
  {
    id: "mobile",
    name: "Mobile",
    description: "Native and cross-platform toolkits for phones and tablets.",
    accent: "#d97706",
  },
  {
    id: "others",
    name: "Others",
    description: "Systems programming, statistics, hardware, version control, and containers.",
    accent: "#64748b",
  },
  {
    id: "full-stack",
    name: "Full Stack",
    description: "Complete multi-layer web stacks connecting UI, APIs, and databases together.",
    accent: "#9333ea",
  },
];

/**
 * Master list of all tutorial languages & topics.
 * To add a new language: create a file in `src/content/languages/<slug>.ts`,
 * import it above, and add it to this array. Zero design edits needed.
 */
export const ALL_LANGUAGES: LanguageContent[] = [
  // Frontend (7)
  htmlContent,
  cssContent,
  javascriptContent,
  typescriptContent,
  reactContent,
  angularContent,
  vueContent,
  // Backend (11)
  nodejsContent,
  pythonContent,
  djangoContent,
  javaContent,
  springBootContent,
  csharpContent,
  phpContent,
  laravelContent,
  goContent,
  rubyContent,
  rustContent,
  // Databases (5)
  sqlContent,
  mysqlContent,
  postgresqlContent,
  mongodbContent,
  firebaseContent,
  // Mobile (5)
  flutterContent,
  dartContent,
  kotlinContent,
  swiftContent,
  reactNativeContent,
  // Others (6)
  cContent,
  cppContent,
  rContent,
  arduinoContent,
  gitContent,
  dockerContent,
  // Full Stack (3)
  mernContent,
  meanContent,
  djangoReactContent,
];

export function getCategoryById(id: CategoryId): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function getLanguageBySlug(slug: string): LanguageContent | undefined {
  return ALL_LANGUAGES.find((item) => item.slug === slug);
}

export function getLanguagesByCategory(category: CategoryId): LanguageContent[] {
  return ALL_LANGUAGES.filter((item) => item.category === category);
}

export function getAdjacentLanguages(slug: string): {
  prev: LanguageContent | null;
  next: LanguageContent | null;
} {
  const index = ALL_LANGUAGES.findIndex((item) => item.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? ALL_LANGUAGES[index - 1] : null,
    next: index < ALL_LANGUAGES.length - 1 ? ALL_LANGUAGES[index + 1] : null,
  };
}

export function getTotalStats() {
  const totalLanguages = ALL_LANGUAGES.length;
  const totalQuizzes = ALL_LANGUAGES.reduce((sum, l) => sum + l.quiz.length, 0);
  const totalProjects = ALL_LANGUAGES.reduce(
    (sum, l) =>
      sum + l.projects.beginner.length + l.projects.intermediate.length + l.projects.advanced.length,
    0
  );
  const totalInterviewQs = ALL_LANGUAGES.reduce(
    (sum, l) => sum + l.interviewQuestions.length,
    0
  );
  const totalCheatItems = ALL_LANGUAGES.reduce((sum, l) => sum + l.cheatSheet.length, 0);
  const totalExamples = ALL_LANGUAGES.reduce((sum, l) => sum + l.codeExamples.length, 0);

  return {
    totalLanguages,
    totalCategories: CATEGORIES.length,
    totalQuizzes,
    totalProjects,
    totalInterviewQs,
    totalCheatItems,
    totalExamples,
  };
}
