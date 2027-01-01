import type { LanguageContent } from "@/types/content";

export const csharpContent: LanguageContent = {
  slug: "csharp",
  name: "C#",
  shortName: "C#",
  category: "backend",
  difficulty: "Intermediate",
  estimatedMinutes: 65,
  badgeColor: "#7c3aed",
  tagline: "Modern, expressive language for web APIs, desktop apps, and games.",
  summary:
    "C# combines static typing, crisp syntax, properties, pattern matching, async/await, and LINQ queries. It powers high-performance web APIs, cross-platform apps, cloud services, and game scripting.",
  uses: [
    "High-performance REST and minimal web APIs",
    "Desktop utilities and cross-platform productivity apps",
    "2D and 3D game development and simulations",
    "Enterprise back-office systems and background workers",
    "Command-line developer tools and automation",
  ],
  theory: [
    {
      title: "1. Types, Properties & Records",
      content:
        "C# supports concise auto-properties ({ get; set; }), nullable reference types to catch null mistakes at compile time, and immutable record types for clean data models.",
      keyPoints: [
        "Enable <Nullable>enable</Nullable> in project files for null safety.",
        "Use PascalCase for public methods/properties and camelCase for locals.",
        "Prefer record types for DTOs and message payloads.",
      ],
    },
    {
      title: "2. LINQ & Pattern Matching",
      content:
        "LINQ lets you filter, sort, group, and project collections with unified readable methods (Where, Select, OrderBy, GroupBy). Switch expressions pair cleanly with pattern matching for expressive branching.",
      keyPoints: [
        "LINQ queries use deferred execution until enumerated (ToList, FirstOrDefault).",
        "Use switch expressions for concise value mapping.",
        "Prefer Any() over Count() > 0 to check non-emptiness.",
      ],
    },
    {
      title: "3. Async/Await & Resource Safety",
      content:
        "Tasks with async/await keep web servers responsive during I/O operations. The using declaration guarantees streams, database connections, and HTTP resources dispose cleanly.",
      keyPoints: [
        "Never block async code with .Result or .Wait() on request threads.",
        "Pass CancellationToken through async service layers.",
        "Suffix async methods with Async by convention.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "LINQ Pipeline with Record Models",
      language: "csharp",
      code: `public record Lesson(string Title, string Level, int Minutes);

var lessons = new List<Lesson>
{
    new("C# Syntax", "Beginner", 35),
    new("LINQ Queries", "Intermediate", 45),
    new("Async Patterns", "Advanced", 55),
};

var titles = lessons
    .Where(l => l.Minutes >= 40)
    .OrderBy(l => l.Minutes)
    .Select(l => $"{l.Title} ({l.Minutes}m)")
    .ToList();

titles.ForEach(Console.WriteLine);`,
      explanation:
        "Where filters, OrderBy sorts, and Select projects formatted strings before ToList() executes the query once.",
      output: "LINQ Queries (45m)\nAsync Patterns (55m)",
    },
    {
      title: "Pattern Matching Switch Expression",
      language: "csharp",
      code: `static string EstimateLabel(int minutes) => minutes switch
{
    <= 20 => "Quick Read",
    <= 50 => "Standard Lesson",
    _ => "Deep Dive",
};

Console.WriteLine(EstimateLabel(45));`,
      explanation:
        "Relational patterns make threshold logic concise, readable, and checked for exhaustiveness.",
      output: "Standard Lesson",
    },
  ],
  cheatSheet: [
    { topic: "Record", syntax: "public record Item(int Id, string Name);", note: "Immutable value-based model" },
    { topic: "LINQ filter", syntax: "items.Where(x => x.Active).ToList()", note: "Deferred query pipeline" },
    { topic: "Null coalesce", syntax: "string name = input ?? \"Guest\";", note: "Safe fallback value" },
    { topic: "String interp", syntax: "$\"Total: {total:C}\"", note: "Formatted inline string" },
    { topic: "Using decl", syntax: "using var stream = File.OpenRead(path);", note: "Disposes at scope end" },
    { topic: "Async method", syntax: "public async Task<string> LoadAsync()", note: "Non-blocking I/O" },
  ],
  quiz: [
    {
      question: "What does LINQ's deferred execution mean?",
      options: [
        "Queries run in a background thread automatically",
        "The query runs only when iterated or materialized (e.g., ToList)",
        "Results are deleted after reading",
        "It only supports integers",
      ],
      correctIndex: 1,
      explanation: "Deferred execution lets you compose additional filters before enumerating the collection once.",
    },
    {
      question: "Why should you avoid .Result or .Wait() inside async methods?",
      options: [
        "They double string length",
        "They block threads and can cause deadlocks or thread-pool starvation",
        "They skip try/catch blocks",
        "They disable garbage collection",
      ],
      correctIndex: 1,
      explanation: "Awaiting Tasks frees the thread until completion instead of stalling it.",
    },
    {
      question: "Which operator provides a fallback when the left side is null?",
      options: ["&&", "??", "::", "=>"],
      correctIndex: 1,
      explanation: "The null-coalescing operator (??) evaluates the right-hand expression only if the left is null.",
    },
    {
      question: "What does a using declaration ensure for IDisposable objects?",
      options: [
        "Automatic JSON serialization",
        "Deterministic disposal when leaving the current scope",
        "Compile-time encryption",
        "Parallel loop execution",
      ],
      correctIndex: 1,
      explanation: "It guarantees unmanaged resources like file handles and sockets are released promptly.",
    },
  ],
  interviewQuestions: [
    {
      question: "Explain value types vs reference types in C#.",
      answer: "Value types (int, double, struct) hold data directly and copy on assignment. Reference types (class, string, arrays) hold references to heap objects.",
      level: "Beginner",
    },
    {
      question: "What is the difference between IEnumerable<T> and IQueryable<T>?",
      answer: "IEnumerable<T> executes LINQ operations in memory on the application side. IQueryable<T> builds expression trees that providers translate into remote queries such as SQL.",
      level: "Intermediate",
    },
    {
      question: "How do nullable reference types improve code quality?",
      answer: "They let the compiler warn whenever code may dereference a potentially null reference without checking, catching NullReferenceException bugs before runtime.",
      level: "Intermediate",
    },
    {
      question: "Why pass a CancellationToken into async APIs?",
      answer: "When a client disconnects or a request times out, canceling the token stops expensive database or network work immediately instead of wasting server resources.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Core C# & Null Safety", description: "Master types, properties, records, and nullable references.", topics: ["Types", "Properties", "Records", "Nullability"] },
    { step: 2, title: "Collections & LINQ", description: "Query and aggregate data cleanly.", topics: ["List/Dictionary", "LINQ", "Pattern matching"] },
    { step: 3, title: "Async & File I/O", description: "Write responsive non-blocking workflows.", topics: ["async/await", "Task", "CancellationToken", "using"] },
    { step: 4, title: "Web APIs", description: "Expose fast typed REST endpoints with DI.", topics: ["Minimal APIs", "DI", "Validation", "Middleware"] },
    { step: 5, title: "Testing & Performance", description: "Ship maintainable production code.", topics: ["Unit tests", "Span<T> basics", "Structured logs"] },
  ],
  projects: {
    beginner: [
      { title: "Personal Expense CLI", description: "Log, filter, and group spending categories using records and LINQ.", skills: ["LINQ", "Records", "JSON"], estimatedTime: "5 hours" },
    ],
    intermediate: [
      { title: "Minimal Notes API", description: "Create a typed REST API with validation, async storage, and clean error responses.", skills: ["Async", "DI", "Minimal API"], estimatedTime: "10 hours" },
    ],
    advanced: [
      { title: "Background Job Runner", description: "Build a queued worker service supporting CancellationToken shutdown, retries, and status endpoints.", skills: ["Tasks", "Channels", "Resilience"], estimatedTime: "16 hours" },
    ],
  },
};
