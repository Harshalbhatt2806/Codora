import type { LanguageContent } from "@/types/content";

export const kotlinContent: LanguageContent = {
  slug: "kotlin",
  name: "Kotlin",
  shortName: "Kt",
  category: "mobile",
  difficulty: "Intermediate",
  estimatedMinutes: 65,
  badgeColor: "#9333ea",
  tagline: "Concise, null-safe language for mobile apps and modern JVM backends.",
  summary:
    "Kotlin delivers expressive syntax, built-in null safety, data classes, extension functions, and lightweight coroutines. It interoperates seamlessly with existing JVM libraries while dramatically cutting boilerplate.",
  uses: [
    "Native mobile apps with modern declarative UI toolkits",
    "Concise REST APIs and microservices running on the JVM",
    "Shared multiplatform business logic libraries",
    "Build scripts and type-safe DSL configurations",
    "Gradual modernization of existing Java codebases",
  ],
  theory: [
    {
      title: "1. Null Safety & Data Classes",
      content:
        "Kotlin distinguishes non-null String from nullable String? in the type system. data class generates equals, hashCode, toString, copy, and destructuring in one line.",
      keyPoints: [
        "Prefer immutable val over mutable var whenever possible.",
        "Use the Elvis operator (?:) for clean default fallbacks.",
        "Use copy() on data classes to update immutable state safely.",
      ],
    },
    {
      title: "2. Collections & Scope Functions",
      content:
        "Extension functions let you add helpers to existing types without subclassing. Scope functions (let, apply, run, also) streamline null checks and object configuration when used sparingly.",
      keyPoints: [
        "Read-only List/Map interfaces communicate intent clearly.",
        "Use filter, map, and associateBy for clean collection transforms.",
        "Avoid deeply nesting scope functions to preserve readability.",
      ],
    },
    {
      title: "3. Coroutines & Structured Concurrency",
      content:
        "Coroutines make async code sequential and readable without callback hell. Structured concurrency ties child coroutines to a scope so cancelling a screen automatically cancels pending network work.",
      keyPoints: [
        "Use suspend functions for non-blocking I/O work.",
        "Switch dispatchers cleanly with withContext(Dispatchers.IO).",
        "Use StateFlow to expose observable UI state updates.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Data Class & Functional Collection Pipeline",
      language: "kotlin",
      code: `data class Topic(val name: String, val minutes: Int, val done: Boolean)

fun main() {
    val topics = listOf(
        Topic("Null Safety", 25, true),
        Topic("Coroutines", 45, false),
        Topic("Flows", 40, false),
    )

    val remaining = topics
        .filterNot { it.done }
        .sumOf { it.minutes }

    val next = topics.firstOrNull { !it.done }?.name ?: "All done!"
    println("Next: \$next (\$remaining mins left)")
}`,
      explanation:
        "data class cuts boilerplate, filterNot and sumOf read like plain English, and ?. with ?: handle empty lists safely.",
      output: "Next: Coroutines (85 mins left)",
    },
    {
      title: "Extension Function Helper",
      language: "kotlin",
      code: `fun String.toSlug(): String =
    trim().lowercase().replace(Regex("[^a-z0-9]+"), "-").trim('-')

fun main() {
    println("Kotlin Coroutines 101".toSlug())
}`,
      explanation:
        "Extension functions attach domain helpers cleanly without modifying the underlying String class.",
      output: "kotlin-coroutines-101",
    },
  ],
  cheatSheet: [
    { topic: "Variables", syntax: "val a = 1; var b = 2", note: "Read-only vs mutable" },
    { topic: "Elvis fallback", syntax: "val name = input ?: \"Guest\"", note: "Default when null" },
    { topic: "Data class", syntax: "data class User(val id: Int, val name: String)", note: "Built-in equals/copy" },
    { topic: "When expr", syntax: "when (x) { 1 -> \"One\"; else -> \"Other\" }", note: "Exhaustive branching" },
    { topic: "Suspend fn", syntax: "suspend fun fetch(): Data", note: "Non-blocking coroutine call" },
    { topic: "Extension", syntax: "fun Int.double() = this * 2", note: "Clean helper method" },
  ],
  quiz: [
    {
      question: "What does the Elvis operator (?:) do in Kotlin?",
      options: [
        "Throws an exception on null",
        "Returns the left operand if non-null, otherwise evaluates the right operand",
        "Checks reference equality",
        "Starts a coroutine",
      ],
      correctIndex: 1,
      explanation: "?: provides a concise fallback expression whenever a nullable value evaluates to null.",
    },
    {
      question: "Which keyword declares a read-only reference in Kotlin?",
      options: ["let", "const", "val", "final"],
      correctIndex: 2,
      explanation: "val cannot be reassigned after initialization (use var only when reassignment is needed).",
    },
    {
      question: "What is the main benefit of structured concurrency with coroutines?",
      options: [
        "Coroutines run forever in the background",
        "Child tasks automatically cancel and clean up when their parent scope ends",
        "It disables exceptions",
        "It replaces classes",
      ],
      correctIndex: 1,
      explanation: "Structured concurrency prevents leaked background tasks when users leave a screen or requests time out.",
    },
    {
      question: "Which feature lets you add helper methods to existing types without inheritance?",
      options: ["Extension functions", "Abstract classes", "Companion objects", "Generics"],
      correctIndex: 0,
      explanation: "Extension functions add readable domain utilities while keeping original classes untouched.",
    },
  ],
  interviewQuestions: [
    {
      question: "Explain val vs const val in Kotlin.",
      answer: "val is a read-only runtime property. const val is a compile-time constant restricted to primitives and Strings at top-level or inside objects.",
      level: "Beginner",
    },
    {
      question: "How do coroutines differ from OS threads?",
      answer: "Coroutines suspend cheaply without blocking an underlying OS thread, allowing thousands of concurrent tasks on a small thread pool.",
      level: "Intermediate",
    },
    {
      question: "What is a sealed interface useful for?",
      answer: "Restricting all direct implementations to the same package/module so when expressions verify exhaustiveness at compile time — perfect for UI state models.",
      level: "Intermediate",
    },
    {
      question: "Explain cold Flow vs hot StateFlow.",
      answer: "A cold Flow runs its producer block freshly for each collector. StateFlow is hot, always holds a latest value, and shares updates across multiple collectors.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Core Syntax & Null Safety", description: "Master val/var, nullable types, when, and Elvis.", topics: ["val/var", "Nullability", "when", "Elvis"] },
    { step: 2, title: "Data & Sealed Classes", description: "Model immutable states clearly without boilerplate.", topics: ["data class", "sealed interface", "copy()"] },
    { step: 3, title: "Collections & Extensions", description: "Write concise functional transforms and helpers.", topics: ["filter/map", "Extensions", "Scope funcs"] },
    { step: 4, title: "Coroutines & Flow", description: "Coordinate concurrent I/O and reactive state streams.", topics: ["suspend", "Scopes", "StateFlow", "Dispatchers"] },
    { step: 5, title: "App Architecture & Tests", description: "Ship clean layered mobile or backend modules.", topics: ["DI", "Unit tests", "Interoperability"] },
  ],
  projects: {
    beginner: [
      { title: "Habit Checklist Logic", description: "Model tasks using data classes, sealed filter states, and collection pipelines.", skills: ["data class", "Collections", "Null safety"], estimatedTime: "4 hours" },
    ],
    intermediate: [
      { title: "Coroutine Feed Aggregator", description: "Fetch multiple mocked sources in parallel with timeouts and graceful fallback errors.", skills: ["Coroutines", "async/await", "Errors"], estimatedTime: "9 hours" },
    ],
    advanced: [
      { title: "Reactive StateFlow Store", description: "Build a testable unidirectional state container with undo history and unit tests.", skills: ["StateFlow", "Sealed classes", "Tests"], estimatedTime: "14 hours" },
    ],
  },
};
