import type { LanguageContent } from "@/types/content";

export const dartContent: LanguageContent = {
  slug: "dart",
  name: "Dart",
  shortName: "Dart",
  category: "mobile",
  difficulty: "Beginner",
  estimatedMinutes: 55,
  badgeColor: "#0175c2",
  tagline: "Clean, null-safe language optimized for smooth cross-platform UIs.",
  summary:
    "Dart blends sound null safety, crisp object-oriented syntax, async/await Futures, Streams, and modern pattern matching. It compiles both just-in-time for rapid development and ahead-of-time to fast native machine code.",
  uses: [
    "Powering cross-platform mobile, tablet, web, and desktop apps",
    "Building command-line utilities compiled to native binaries",
    "Writing shared domain models and validators across clients",
    "Handling reactive UI streams cleanly with async/await",
    "Rapid prototyping with strong static typing",
  ],
  theory: [
    {
      title: "1. Sound Null Safety",
      content:
        "Variables cannot hold null unless explicitly marked with ? (String?). This moves an entire category of runtime crashes to clear compile-time checks.",
      keyPoints: [
        "Use final for values assigned once and const for compile-time constants.",
        "Use ?? for fallback defaults and ?. for safe optional property reads.",
        "Avoid overuse of the ! assertion operator unless guaranteed non-null.",
      ],
    },
    {
      title: "2. Collections, Records & Patterns",
      content:
        "Dart supports concise collection-if, collection-for, spread (...), lightweight records ((title, minutes)), and exhaustive switch expressions on sealed classes.",
      keyPoints: [
        "Combine named parameters with required for readable constructors.",
        "Use sealed classes to model finite UI states cleanly.",
        "Prefer typed List<T> and Map<K, V> literals.",
      ],
    },
    {
      title: "3. Futures, Streams & Isolates",
      content:
        "Single asynchronous results use Future<T> with async/await. Continuous event sequences use Stream<T>. Heavy CPU computations run concurrently in isolated memory spaces called Isolates.",
      keyPoints: [
        "Use Future.wait([...]) to run independent async tasks in parallel.",
        "Always catch errors in async pipelines cleanly.",
        "Use Isolate.run() for expensive JSON parsing or crunching.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Sealed Class & Switch Expression",
      language: "dart",
      code: `sealed class LoadResult {}
class Loading extends LoadResult {}
class Ready extends LoadResult {
  Ready(this.items);
  final List<String> items;
}
class Failure extends LoadResult {
  Failure(this.message);
  final String message;
}

String describe(LoadResult result) => switch (result) {
  Loading() => 'Loading...',
  Ready(:final items) => 'Loaded \${items.length} lessons',
  Failure(:final message) => 'Error: \$message',
};

void main() {
  print(describe(Ready(['Dart', 'Async', 'Null Safety'])));
}`,
      explanation:
        "Because LoadResult is sealed, the compiler verifies that switch handles every possible subclass exhaustively.",
      output: "Loaded 3 lessons",
    },
    {
      title: "Null-Safe Summary Helper",
      language: "dart",
      code: `String formatAuthor(String? name) {
  final clean = name?.trim();
  return (clean == null || clean.isEmpty) ? 'Anonymous Learner' : clean;
}

void main() {
  print(formatAuthor('  '));
  print(formatAuthor('Learner'));
}`,
      explanation:
        "Safe navigation (?.) avoids crashing when name is null, returning a clean fallback string.",
      output: "Anonymous Learner\nLearner",
    },
  ],
  cheatSheet: [
    { topic: "Immutable var", syntax: "final name = 'Dart'; const pi = 3.14;", note: "Runtime vs compile constant" },
    { topic: "Nullable", syntax: "String? bio; bio ?? 'None'", note: "Safe fallback value" },
    { topic: "Named params", syntax: "void log({required String msg, int lvl = 1})", note: "Readable calls" },
    { topic: "Parallel async", syntax: "await Future.wait([a(), b()]);", note: "Concurrent futures" },
    { topic: "Collection if", syntax: "[ 'Home', if (isAdmin) 'Panel' ]", note: "Inline conditional item" },
    { topic: "Run script", syntax: "dart run bin/main.dart", note: "Executes Dart app" },
  ],
  quiz: [
    {
      question: "What is the difference between final and const in Dart?",
      options: [
        "final can be reassigned; const cannot",
        "final is set once at runtime; const must be known at compile time",
        "const only works for numbers",
        "They are identical",
      ],
      correctIndex: 1,
      explanation: "Use const whenever values are static compile-time constants and final for single-assignment runtime values.",
    },
    {
      question: "What does declaring String? denote?",
      options: ["A list of strings", "A nullable string that may hold null", "A private string", "A constant string"],
      correctIndex: 1,
      explanation: "The ? suffix opts a type into allowing null under sound null safety.",
    },
    {
      question: "Which Dart feature runs heavy CPU work without blocking the UI thread?",
      options: ["mixins", "Isolates", "enums", "typedefs"],
      correctIndex: 1,
      explanation: "Isolates have separate memory heaps and communicate via message passing, preventing UI jank.",
    },
    {
      question: "Why use a sealed class for app state?",
      options: [
        "To hide classes from tests",
        "To enable exhaustive compile-time checking in switch expressions",
        "To skip constructors",
        "To disable generics",
      ],
      correctIndex: 1,
      explanation: "The compiler alerts you immediately whenever a new state subclass is not handled.",
    },
  ],
  interviewQuestions: [
    {
      question: "How does sound null safety benefit runtime performance?",
      answer: "Because non-nullable types are guaranteed never to hold null at compile time, the compiler eliminates redundant null checks and prevents unexpected runtime null errors.",
      level: "Intermediate",
    },
    {
      question: "Compare Future and Stream.",
      answer: "A Future represents a single async value (or error) arriving once. A Stream delivers zero, one, or many values over time such as user events or socket messages.",
      level: "Beginner",
    },
    {
      question: "When would you use a mixin?",
      answer: "Mixins share reusable methods and behavior across unrelated classes without forcing single inheritance.",
      level: "Intermediate",
    },
    {
      question: "How does Dart compile differently for dev vs release?",
      answer: "Development builds use JIT compilation for fast hot reload, while release builds use AOT compilation into optimized native machine code for fast startup and predictable performance.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Types & Null Safety", description: "Master final, const, nullable types, and named parameters.", topics: ["final/const", "Null safety", "Parameters"] },
    { step: 2, title: "Collections & Patterns", description: "Write expressive lists, maps, records, and switches.", topics: ["Collection if/for", "Records", "Patterns"] },
    { step: 3, title: "Classes & Sealed Types", description: "Model domains cleanly with mixins, enums, and sealed classes.", topics: ["Classes", "Sealed", "Mixins", "Extensions"] },
    { step: 4, title: "Async Programming", description: "Handle Futures, Streams, and error paths safely.", topics: ["async/await", "Future.wait", "Streams", "Isolates"] },
    { step: 5, title: "Packages & Testing", description: "Organize pubspec dependencies and write crisp unit tests.", topics: ["pubspec.yaml", "dart test", "dart analyze"] },
  ],
  projects: {
    beginner: [
      { title: "Study Pace Calculator CLI", description: "Compute finish dates from remaining lessons using records and null-safe input parsing.", skills: ["Null safety", "Records", "CLI"], estimatedTime: "3 hours" },
    ],
    intermediate: [
      { title: "JSON Schema Checker", description: "Validate exported config files using sealed result types and clear error reporting.", skills: ["Sealed classes", "Patterns", "dart:convert"], estimatedTime: "7 hours" },
    ],
    advanced: [
      { title: "Parallel Log Analyzer", description: "Process large text logs off the main isolate and stream summarized counts cleanly.", skills: ["Isolates", "Streams", "Testing"], estimatedTime: "12 hours" },
    ],
  },
};
