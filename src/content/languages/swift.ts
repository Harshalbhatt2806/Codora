import type { LanguageContent } from "@/types/content";

export const swiftContent: LanguageContent = {
  slug: "swift",
  name: "Swift",
  shortName: "Sw",
  category: "mobile",
  difficulty: "Intermediate",
  estimatedMinutes: 65,
  badgeColor: "#f97316",
  tagline: "Safe, fast, expressive language for native mobile and desktop apps.",
  summary:
    "Swift pairs clean modern syntax with compiled native speed, value types (structs/enums), optionals for null safety, protocol-oriented design, and structured async/await concurrency.",
  uses: [
    "Native mobile and tablet applications with declarative UIs",
    "Desktop utilities and creative productivity tools",
    "High-performance frameworks and command-line tools",
    "Server-side Swift APIs with low memory overhead",
    "Shared model layers backed by strong compile-time safety",
  ],
  theory: [
    {
      title: "1. Optionals & Value Types",
      content:
        "Swift favors structs and enums (value types) over classes to prevent accidental shared mutation. Optionals (String?) model absence explicitly and unwrap safely with if let, guard let, or ??.",
      keyPoints: [
        "Prefer let (constant) by default; use var only when mutating.",
        "Use guard let early inside functions to keep logic flat.",
        "Avoid force unwrapping (!) outside proven invariants.",
      ],
    },
    {
      title: "2. Enums with Associated Values & Protocols",
      content:
        "Swift enums can carry typed payloads per case, making state modeling crystal clear. Protocols define flexible contracts that structs, enums, and classes can all adopt cleanly.",
      keyPoints: [
        "Conform models to Codable for effortless JSON encoding/decoding.",
        "Use exhaustive switch statements with zero fallthrough surprises.",
        "Use extensions to organize protocol conformances tidily.",
      ],
    },
    {
      title: "3. Structured Concurrency",
      content:
        "async/await removes nested completion handlers. Tasks, async let, and Actors protect mutable state from data races at compile time.",
      keyPoints: [
        "Run independent network calls concurrently with async let.",
        "Mark UI-updating types @MainActor to keep mutations thread-safe.",
        "Propagate cancellation gracefully in long-running loops.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Enum State & Guard Unwrapping",
      language: "swift",
      code: `struct Lesson: Codable {
    let title: String
    let minutes: Int
}

enum LoadState {
    case idle
    case loaded([Lesson])
    case failed(String)
}

func summary(for state: LoadState) -> String {
    switch state {
    case .idle:
        return "Ready to load."
    case .loaded(let lessons):
        let total = lessons.reduce(0) { $0 + $1.minutes }
        return "\(lessons.count) lessons (\(total) min)"
    case .failed(let message):
        return "Error: \(message)"
    }
}

print(summary(for: .loaded([Lesson(title: "Swift", minutes: 45)])))`,
      explanation:
        "Codable handles JSON automatically, and associated values keep every state strongly typed without optional soup.",
      output: "1 lessons (45 min)",
    },
    {
      title: "Safe Optional Handling with guard let",
      language: "swift",
      code: `func greet(_ rawName: String?) -> String {
    guard let name = rawName?.trimmingCharacters(in: .whitespaces), !name.isEmpty else {
        return "Welcome, Learner!"
    }
    return "Welcome, \(name)!"
}

print(greet("   "))
print(greet("Developer"))`,
      explanation:
        "guard let handles missing or blank inputs upfront and leaves the unwrapped name available for the rest of the function.",
      output: "Welcome, Learner!\nWelcome, Developer!",
    },
  ],
  cheatSheet: [
    { topic: "Constant / Var", syntax: "let x = 1; var y = 2", note: "Prefer let by default" },
    { topic: "Safe unwrap", syntax: "guard let v = opt else { return }", note: "Flat early exit" },
    { topic: "Nil coalesce", syntax: "let label = title ?? \"Untitled\"", note: "Fallback value" },
    { topic: "JSON model", syntax: "struct Item: Codable { let id: Int }", note: "Auto JSON decode/encode" },
    { topic: "Filter & map", syntax: "nums.filter { $0 > 0 }.map { $0 * 2 }", note: "Trailing closures" },
    { topic: "Parallel async", syntax: "async let a = loadA(); async let b = loadB()", note: "Structured concurrency" },
  ],
  quiz: [
    {
      question: "Why does Swift prefer structs over classes for simple data models?",
      options: [
        "Structs cannot have methods",
        "Structs are copied by value, preventing unintended shared mutation across code",
        "Classes cannot hold strings",
        "Structs disable type checking",
      ],
      correctIndex: 1,
      explanation: "Value semantics make state updates easier to reason about and safer across threads.",
    },
    {
      question: "What advantage does guard let provide over nested if let blocks?",
      options: [
        "It skips type checking",
        "It exits early on missing values and keeps unwrapped constants in the outer scope",
        "It catches runtime crashes",
        "It creates threads",
      ],
      correctIndex: 1,
      explanation: "guard keeps the happy path unindented and readable.",
    },
    {
      question: "Which standard protocol enables automatic JSON encoding and decoding?",
      options: ["Printable", "Codable", "Hashable", "Sequence"],
      correctIndex: 1,
      explanation: "Codable combines Encodable and Decodable for clean JSON serialization.",
    },
    {
      question: "What is the purpose of an Actor in Swift concurrency?",
      options: [
        "Styling buttons",
        "Isolating mutable state so only one task accesses it at a time, avoiding data races",
        "Compressing images",
        "Managing routes",
      ],
      correctIndex: 1,
      explanation: "Actors serialize state access safely across concurrent tasks.",
    },
  ],
  interviewQuestions: [
    {
      question: "Explain value types vs reference types in Swift.",
      answer: "Structs, enums, and tuples are value types (independent copies on assignment). Classes and closures are reference types (multiple variables point to the same instance).",
      level: "Beginner",
    },
    {
      question: "What is the difference between weak and unowned references?",
      answer: "Both avoid retain cycles under ARC. weak references are optional and automatically become nil when the target deallocates. unowned assumes the target outlives the reference and crashes if accessed afterward.",
      level: "Intermediate",
    },
    {
      question: "How does ARC (Automatic Reference Counting) manage memory?",
      answer: "ARC tracks strong references to class instances at compile time and frees memory immediately once the strong reference count drops to zero.",
      level: "Intermediate",
    },
    {
      question: "Why use protocols with associated types?",
      answer: "They let protocols express generic requirements cleanly so value types conform without boxing overhead, enabling flexible reusable abstractions.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Syntax & Optionals", description: "Master let/var, optionals, guard let, and collections.", topics: ["Optionals", "guard", "Structs", "Closures"] },
    { step: 2, title: "Enums & Protocols", description: "Model states cleanly with associated values and Codable.", topics: ["Enums", "Protocols", "Extensions", "Codable"] },
    { step: 3, title: "Memory & ARC", description: "Avoid retain cycles with weak capture lists.", topics: ["ARC", "weak", "Value vs ref"] },
    { step: 4, title: "Structured Concurrency", description: "Write safe async/await workflows and Actors.", topics: ["async/await", "async let", "Actors", "@MainActor"] },
    { step: 5, title: "Declarative UI & Tests", description: "Compose responsive views and verify logic with unit tests.", topics: ["State", "Navigation", "Unit tests"] },
  ],
  projects: {
    beginner: [
      { title: "Study Timer Logic", description: "Build a countdown model using structs, enums for state, and clean formatting helpers.", skills: ["Structs", "Enums", "Optionals"], estimatedTime: "4 hours" },
    ],
    intermediate: [
      { title: "Offline Bookmark Decoder", description: "Decode JSON bookmark files safely with Codable and expose filtered search results.", skills: ["Codable", "Errors", "Collections"], estimatedTime: "8 hours" },
    ],
    advanced: [
      { title: "Actor-Backed Cache", description: "Implement an in-memory async response cache with expiry timestamps and zero data races.", skills: ["Actors", "async/await", "Testing"], estimatedTime: "14 hours" },
    ],
  },
};
