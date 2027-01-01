import type { LanguageContent } from "@/types/content";

export const rustContent: LanguageContent = {
  slug: "rust",
  name: "Rust",
  shortName: "Rs",
  category: "backend",
  difficulty: "Advanced",
  estimatedMinutes: 80,
  badgeColor: "#b45309",
  tagline: "Systems-level speed with compile-time memory safety.",
  summary:
    "Rust delivers predictable native performance without a garbage collector. Its ownership and borrowing rules catch dangling pointers, memory leaks, and data races at compile time, making it a strong choice for reliable services and tools.",
  uses: [
    "High-performance web services and low-latency APIs",
    "Fast command-line tools, compilers, and linters",
    "WebAssembly modules running near-native speed in browsers",
    "Embedded software and resource-constrained devices",
    "Security-critical parsers and networking engines",
  ],
  theory: [
    {
      title: "1. Ownership & Borrowing",
      content:
        "Every value in Rust has a single owner and is freed automatically when that owner leaves scope. You can lend access via references: either multiple immutable borrows (&T) or one exclusive mutable borrow (&mut T).",
      keyPoints: [
        "Prefer borrowing (&str, &[T]) over cloning unless ownership is required.",
        "Bindings are immutable by default; opt into mutation with mut.",
        "Trust compiler diagnostics — they explain exact lifetime fixes.",
      ],
    },
    {
      title: "2. Enums, Option & Result",
      content:
        "Rust replaces null pointers and unchecked exceptions with Option<T> and Result<T, E>. Exhaustive match expressions force you to handle missing values and errors explicitly before code compiles.",
      keyPoints: [
        "Use the ? operator to propagate Result errors cleanly.",
        "Avoid unwrap() in production paths; handle errors or provide context.",
        "Model state transitions cleanly using rich enums.",
      ],
    },
    {
      title: "3. Traits, Iterators & Cargo",
      content:
        "Traits define shared behavior similar to interfaces with zero runtime overhead when statically dispatched. Iterators chain cleanly and compile down to tight loops. Cargo handles builds, formatting, tests, and dependencies seamlessly.",
      keyPoints: [
        "Run cargo clippy to catch subtle idioms and performance tips.",
        "Use derive macros like #[derive(Debug, Clone)] to cut boilerplate.",
        "Write unit tests right next to functions inside #[cfg(test)] modules.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Safe Parsing with Result and Option",
      language: "rust",
      code: `fn parse_minutes(input: &str) -> Result<u32, String> {
    let value: u32 = input
        .trim()
        .parse()
        .map_err(|_| format!("Invalid number: '{input}'"))?;

    if value == 0 {
        return Err("Duration must be greater than zero.".to_string());
    }
    Ok(value)
}

fn main() {
    match parse_minutes("45") {
        Ok(mins) => println!("Lesson length: {mins} minutes"),
        Err(msg) => eprintln!("Error: {msg}"),
    }
}`,
      explanation:
        "Result makes both success and failure explicit in the return type, and match guarantees both cases are handled.",
      output: "Lesson length: 45 minutes",
    },
    {
      title: "Zero-Cost Iterator Pipeline",
      language: "rust",
      code: `struct Lesson {
    title: &'static str,
    minutes: u32,
}

fn main() {
    let lessons = [
        Lesson { title: "Ownership", minutes: 35 },
        Lesson { title: "Traits", minutes: 45 },
        Lesson { title: "Async", minutes: 50 },
    ];

    let total: u32 = lessons
        .iter()
        .filter(|l| l.minutes >= 40)
        .map(|l| l.minutes)
        .sum();

    println!("Total deep-dive minutes: {total}");
}`,
      explanation:
        "iter() borrows elements without copying strings, and Rust compiles the chained iterator into fast machine code.",
      output: "Total deep-dive minutes: 95",
    },
  ],
  cheatSheet: [
    { topic: "Mutable var", syntax: "let mut count = 0;", note: "Immutable by default" },
    { topic: "Borrow", syntax: "fn show(s: &str)", note: "Shared read-only reference" },
    { topic: "Error propagate", syntax: "let data = read()?;" , note: "Returns Err early" },
    { topic: "Option match", syntax: "match opt { Some(v) => ..., None => ... }", note: "No null crashes" },
    { topic: "Run tests", syntax: "cargo test", note: "Runs unit & doc tests" },
    { topic: "Linter", syntax: "cargo clippy", note: "Idiomatic suggestions" },
  ],
  quiz: [
    {
      question: "Which borrowing combination is valid simultaneously in safe Rust?",
      options: [
        "Two mutable references to the same value",
        "One mutable reference and one immutable reference",
        "Multiple immutable references to the same value",
        "Dangling reference after drop",
      ],
      correctIndex: 2,
      explanation: "Rust enforces aliasing XOR mutability: many readers OR one exclusive writer.",
    },
    {
      question: "How does Rust prevent null-pointer exceptions?",
      options: [
        "By wrapping everything in try/catch",
        "By modeling absent values explicitly with Option<T>",
        "By using garbage collection",
        "By ignoring empty references",
      ],
      correctIndex: 1,
      explanation: "Callers must explicitly handle Some(value) and None before using optional data.",
    },
    {
      question: "What does the ? operator do on a Result<T, E>?",
      options: [
        "Panics immediately on error",
        "Unwraps Ok(value) or returns Err(e) early from the function",
        "Retries the call three times",
        "Converts errors into booleans",
      ],
      correctIndex: 1,
      explanation: "The ? operator keeps error-handling code linear and readable.",
    },
    {
      question: "Which tool checks idiomatic Rust style and common mistakes?",
      options: ["cargo fmt", "cargo clippy", "rustc --html", "cargo vendor"],
      correctIndex: 1,
      explanation: "clippy inspects code for subtle bugs, needless clones, and cleaner patterns.",
    },
  ],
  interviewQuestions: [
    {
      question: "Explain Rust's three ownership rules.",
      answer: "1) Each value has one owner variable. 2) There can only be one owner at a time (moving transfers ownership). 3) When the owner goes out of scope, the value is dropped and its memory freed.",
      level: "Beginner",
    },
    {
      question: "What is the difference between String and &str?",
      answer: "String is an owned, growable, heap-allocated UTF-8 buffer. &str is a borrowed string slice pointing to UTF-8 text without owning it.",
      level: "Beginner",
    },
    {
      question: "How do lifetimes prevent dangling references?",
      answer: "Lifetime annotations ('a) let the borrow checker verify that every returned reference remains valid for at least as long as the caller uses it.",
      level: "Intermediate",
    },
    {
      question: "Why does Rust achieve fearless concurrency?",
      answer: "Traits like Send and Sync combined with ownership rules guarantee at compile time that data cannot be mutated simultaneously across threads without synchronization primitives.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Cargo & Basics", description: "Master immutability, types, control flow, and Cargo.", topics: ["Cargo", "mut", "Match", "Tuples"] },
    { step: 2, title: "Ownership & Borrowing", description: "Build intuition for moves, references, and slices.", topics: ["Moves", "&T / &mut T", "String vs &str", "Lifetimes"] },
    { step: 3, title: "Enums & Error Handling", description: "Use Option, Result, and ? idiomatically.", topics: ["Enums", "Option", "Result", "Error types"] },
    { step: 4, title: "Structs, Traits & Iterators", description: "Write expressive zero-cost abstractions.", topics: ["Traits", "Generics", "Iterators", "Closures"] },
    { step: 5, title: "Concurrency & Web", description: "Explore safe threads, async tasks, and fast APIs.", topics: ["Send/Sync", "Async", "CLI & HTTP"] },
  ],
  projects: {
    beginner: [
      { title: "CLI Text Search Tool", description: "Search files line-by-line for matching terms with case-insensitive flags and clean Result errors.", skills: ["Ownership", "Result", "Iterators"], estimatedTime: "6 hours" },
    ],
    intermediate: [
      { title: "JSON Config Validator", description: "Parse and validate structured config files with descriptive line-level error reports.", skills: ["Enums", "Traits", "Testing"], estimatedTime: "11 hours" },
    ],
    advanced: [
      { title: "Fast Static File Server", description: "Build a concurrent HTTP server with safe path resolution, MIME detection, and clean logging.", skills: ["Concurrency", "Lifetimes", "Networking"], estimatedTime: "18 hours" },
    ],
  },
};
