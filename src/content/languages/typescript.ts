import type { LanguageContent } from "@/types/content";

export const typescriptContent: LanguageContent = {
  slug: "typescript",
  name: "TypeScript",
  shortName: "TS",
  category: "frontend",
  difficulty: "Intermediate",
  estimatedMinutes: 60,
  badgeColor: "#3178c6",
  tagline: "JavaScript with static types for safer, clearer code.",
  summary:
    "TypeScript extends JavaScript with static type checking. It catches typos, missing properties, and mismatched arguments before your code runs, while powering smarter editor autocomplete and easier refactoring across larger apps.",
  uses: [
    "Building maintainable frontend apps and component libraries",
    "Typing backend API contracts and database responses end-to-end",
    "Preventing runtime undefined errors during team collaboration",
    "Documenting function inputs and outputs directly in code",
    "Scaling codebases confidently with safe automated refactors",
  ],
  theory: [
    {
      title: "1. Type Annotations & Inference",
      content:
        "TypeScript infers types automatically for most initialized variables, so you only need explicit annotations where intent matters — such as function parameters, public return types, and empty arrays.",
      keyPoints: [
        "Enable strict: true in tsconfig.json for the strongest safety.",
        "Avoid using any; prefer unknown when a value's shape is not yet verified.",
        "Let inference work on simple constants to keep code readable.",
      ],
    },
    {
      title: "2. Interfaces, Type Aliases & Unions",
      content:
        "Interfaces describe object shapes and support extension. Union types (string | number or \"loading\" | \"done\") model values that can be one of several exact possibilities, pairing cleanly with narrowing.",
      keyPoints: [
        "Use literal unions for state machines instead of multiple boolean flags.",
        "Use readonly properties to protect configuration and state objects.",
        "Narrow unions with typeof, in, or discriminant tags.",
      ],
    },
    {
      title: "3. Generics & Utility Types",
      content:
        "Generics let functions and types work with any data type while preserving exact type safety. Built-in helpers like Partial<T>, Pick<T, K>, Omit<T, K>, and Record<K, V> prevent duplicated type definitions.",
      keyPoints: [
        "Use generic wrappers like ApiResponse<T> for consistent data handling.",
        "Pick and Omit keep form types synced with model types.",
        "TypeScript erases all types at compile time, adding zero runtime overhead.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Discriminated Union for Async State",
      language: "typescript",
      code: `type LoadState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function describeState(state: LoadState<string[]>): string {
  switch (state.status) {
    case "idle":
      return "Ready to load.";
    case "loading":
      return "Fetching items...";
    case "success":
      return \`Loaded \${state.data.length} items.\`;
    case "error":
      return \`Error: \${state.message}\`;
  }
}

console.log(describeState({ status: "success", data: ["HTML", "CSS"] }));`,
      explanation:
        "The status property acts as a discriminant. Inside each switch branch, TypeScript knows the exact properties available.",
      output: "Loaded 2 items.",
    },
    {
      title: "Utility Types for Safe Updates",
      language: "typescript",
      code: `interface Course {
  id: string;
  title: string;
  minutes: number;
  published: boolean;
}

type CoursePatch = Partial<Omit<Course, "id">>;

function updateCourse(course: Course, patch: CoursePatch): Course {
  return { ...course, ...patch };
}

const sample: Course = { id: "ts-1", title: "TS Basics", minutes: 40, published: false };
console.log(updateCourse(sample, { published: true }));`,
      explanation:
        "Omit removes id so callers cannot overwrite it, and Partial makes every remaining field optional.",
      output: "{ id: \"ts-1\", title: \"TS Basics\", minutes: 40, published: true }",
    },
  ],
  cheatSheet: [
    { topic: "Basic annotation", syntax: "const count: number = 0;", note: "Explicit primitive type" },
    { topic: "Union type", syntax: "type Status = \"idle\" | \"ready\";", note: "Restricts allowed strings" },
    { topic: "Interface", syntax: "interface User { id: string; name: string; }", note: "Defines object shape" },
    { topic: "Optional field", syntax: "bio?: string;", note: "May be undefined" },
    { topic: "Generic fn", syntax: "function first<T>(arr: T[]): T | undefined", note: "Preserves item type" },
    { topic: "Utility types", syntax: "Partial<T>, Pick<T, K>, Omit<T, K>", note: "Transform existing types" },
  ],
  quiz: [
    {
      question: "What happens to TypeScript types after compilation to JavaScript?",
      options: [
        "They run inside a virtual machine",
        "They are erased completely at compile time",
        "They convert to JSON schemas",
        "They become HTML comments",
      ],
      correctIndex: 1,
      explanation: "TypeScript types exist only during development and type checking; emitted JavaScript contains no type syntax.",
    },
    {
      question: "Which type is safer than any when receiving unknown external data?",
      options: ["object", "unknown", "never", "void"],
      correctIndex: 1,
      explanation: "unknown requires you to narrow or validate the value before accessing properties or calling methods.",
    },
    {
      question: "What does Partial<User> produce?",
      options: [
        "Only required fields of User",
        "A copy of User where every property is optional",
        "An array of User objects",
        "A read-only version of User",
      ],
      correctIndex: 1,
      explanation: "Partial<T> marks every property on T as optional (?:).",
    },
    {
      question: "Which tsconfig option turns on TypeScript's strictest safety checks?",
      options: ["\"safe\": true", "\"strict\": true", "\"typed\": \"all\"", "\"checkAll\": true"],
      correctIndex: 1,
      explanation: "Enabling \"strict\": true activates strictNullChecks, noImplicitAny, and other helpful safeguards.",
    },
  ],
  interviewQuestions: [
    {
      question: "What is the difference between type and interface?",
      answer: "Both describe object shapes. Interfaces support declaration merging and are often used for object contracts and classes, while type aliases can also represent unions, intersections, tuples, and mapped types.",
      level: "Beginner",
    },
    {
      question: "Explain unknown vs any vs never.",
      answer: "any disables type checking completely. unknown accepts any value but forces checks before use. never represents values that can never happen, such as functions that always throw or exhaustive switch defaults.",
      level: "Intermediate",
    },
    {
      question: "What is structural typing in TypeScript?",
      answer: "TypeScript compares types by their shape (properties and types), not by their declared name. Two distinct types with identical compatible fields are interchangeable.",
      level: "Intermediate",
    },
    {
      question: "How do generics help avoid code duplication?",
      answer: "Generics parameterize functions, classes, and interfaces so a single implementation can preserve exact input-to-output types across many different data shapes.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Primitives & Strict Mode", description: "Configure tsconfig and learn annotations and inference.", topics: ["Primitives", "strict: true", "Arrays", "Functions"] },
    { step: 2, title: "Objects & Unions", description: "Model domain data accurately with literal unions.", topics: ["Interfaces", "Type aliases", "Optional props", "Narrowing"] },
    { step: 3, title: "Generics", description: "Write reusable type-safe helpers and containers.", topics: ["Generic functions", "Constraints", "Default types"] },
    { step: 4, title: "Utility & Mapped Types", description: "Transform types cleanly without repetition.", topics: ["Partial/Required", "Pick/Omit", "Record", "keyof"] },
    { step: 5, title: "App Architecture", description: "Type API layers, forms, and UI components cleanly.", topics: ["Discriminated unions", "Type guards", "Declaration files"] },
  ],
  projects: {
    beginner: [
      { title: "Typed Shopping Cart Logic", description: "Write cart add, remove, and discount functions with strict interfaces and zero any usage.", skills: ["Interfaces", "Arrays", "Strict mode"], estimatedTime: "3 hours" },
    ],
    intermediate: [
      { title: "Typed Local Storage Wrapper", description: "Create a generic storage helper that safely parses JSON and validates fallback values.", skills: ["Generics", "unknown", "Type guards"], estimatedTime: "5 hours" },
      { title: "CLI Task Manager", description: "Build a command-line task tool using discriminated union commands and JSON persistence.", skills: ["Unions", "Utility types", "Node types"], estimatedTime: "8 hours" },
    ],
    advanced: [
      { title: "Schema-Safe Form Validator", description: "Design a tiny typed validator library where validation errors automatically infer exact field names.", skills: ["Mapped types", "Generics", "Template literals"], estimatedTime: "14 hours" },
    ],
  },
};
