import type { LanguageContent } from "@/types/content";

export const javaContent: LanguageContent = {
  slug: "java",
  name: "Java",
  shortName: "Java",
  category: "backend",
  difficulty: "Intermediate",
  estimatedMinutes: 70,
  badgeColor: "#ea580c",
  tagline: "Strongly typed, battle-tested language for scalable backends.",
  summary:
    "Java runs on the JVM (Java Virtual Machine), combining static typing, automatic garbage collection, strong concurrency tools, and cross-platform portability. It powers large-scale banking systems, web APIs, and distributed platforms.",
  uses: [
    "High-reliability enterprise backend services and APIs",
    "Distributed message processing and streaming pipelines",
    "Mobile apps and embedded smart-card systems",
    "Large team codebases benefiting from strict compile-time checks",
    "High-throughput financial and e-commerce platforms",
  ],
  theory: [
    {
      title: "1. Classes, Objects & Records",
      content:
        "Everything in Java belongs inside a class. Modern Java includes record types for concise immutable data carriers, cutting boilerplate getters, equals, hashCode, and toString methods.",
      keyPoints: [
        "Encapsulate fields as private and expose clear public methods.",
        "Program to interfaces (List<String>) rather than concrete classes.",
        "Prefer immutable records for API payloads and DTOs.",
      ],
    },
    {
      title: "2. Collections & Streams",
      content:
        "The Collections Framework gives you ArrayList, HashMap, and HashSet. The Stream API lets you filter, map, and aggregate collections declaratively with clean lambda pipelines.",
      keyPoints: [
        "Use List.of() and Map.of() for small immutable collections.",
        "Prefer Optional<T> as a return type instead of returning null.",
        "Use try-with-resources to close files and streams automatically.",
      ],
    },
    {
      title: "3. Exceptions & Memory Safety",
      content:
        "Java manages memory automatically via garbage collection and distinguishes checked exceptions (compile-time enforced) from unchecked runtime exceptions. Clear exception messages simplify debugging in production.",
      keyPoints: [
        "Avoid swallowing exceptions silently inside empty catch blocks.",
        "Use StringBuilder when assembling strings inside loops.",
        "Understand equals() and hashCode() contracts for map keys.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Filtering Courses with Records and Streams",
      language: "java",
      code: `import java.util.List;

public class Main {
    record Course(String title, int minutes) {}

    public static void main(String[] args) {
        List<Course> courses = List.of(
            new Course("Java Core", 60),
            new Course("SQL Basics", 35),
            new Course("Streams API", 45)
        );

        List<String> longCourses = courses.stream()
            .filter(c -> c.minutes() >= 45)
            .map(Course::title)
            .toList();

        System.out.println("Selected: " + longCourses);
    }
}`,
      explanation:
        "record creates a clean immutable Course type, and the Stream pipeline filters and maps titles in a readable chain.",
      output: "Selected: [Java Core, Streams API]",
    },
    {
      title: "Safe File Reading with Try-With-Resources",
      language: "java",
      code: `import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class ReaderDemo {
    public static String readText(String filename) throws IOException {
        try (var lines = Files.lines(Path.of(filename))) {
            return String.join("\n", lines.toList());
        }
    }
}`,
      explanation:
        "try-with-resources automatically closes the underlying file stream when the block exits.",
      output: "Returns file contents safely with no leaked file descriptors.",
    },
  ],
  cheatSheet: [
    { topic: "Record", syntax: "record User(String id, String name) {}", note: "Immutable data carrier" },
    { topic: "Immutable list", syntax: "List<String> xs = List.of(\"a\", \"b\");", note: "Cannot add/remove items" },
    { topic: "Stream filter", syntax: "list.stream().filter(x -> x > 0).toList();", note: "Declarative pipeline" },
    { topic: "Optional", syntax: "opt.orElse(\"fallback\")", note: "Avoids null surprises" },
    { topic: "HashMap", syntax: "map.getOrDefault(key, 0)", note: "Safe lookup default" },
    { topic: "Compile & run", syntax: "javac Main.java && java Main", note: "Or single-file: java Main.java" },
  ],
  quiz: [
    {
      question: "What benefit does a Java record provide?",
      options: [
        "It replaces the JVM",
        "It generates immutable fields, constructor, equals, hashCode, and toString automatically",
        "It disables type checking",
        "It runs in the browser",
      ],
      correctIndex: 1,
      explanation: "Records concisely model immutable data carriers with minimal boilerplate.",
    },
    {
      question: "Why should equals() and hashCode() always be overridden together?",
      options: [
        "To improve font rendering",
        "Hash-based collections like HashMap rely on equal objects producing the same hash code",
        "Java refuses to compile otherwise",
        "To make loops run backwards",
      ],
      correctIndex: 1,
      explanation: "If two equal objects return different hash codes, HashMap and HashSet lookups break silently.",
    },
    {
      question: "Which construct guarantees an AutoCloseable resource closes when finished?",
      options: ["switch expression", "try-with-resources", "while loop", "instanceof"],
      correctIndex: 1,
      explanation: "try-with-resources closes every declared resource even when exceptions are thrown.",
    },
    {
      question: "What does JVM stand for?",
      options: ["Java Visual Manager", "Java Virtual Machine", "JSON Value Mapper", "Just-in-time Variable Mode"],
      correctIndex: 1,
      explanation: "The JVM executes compiled Java bytecode across different operating systems.",
    },
  ],
  interviewQuestions: [
    {
      question: "Compare abstract classes and interfaces in Java.",
      answer: "A class can implement multiple interfaces but extend only one abstract class. Abstract classes can hold instance state and constructors, while interfaces define contracts (and can include default/static methods).",
      level: "Beginner",
    },
    {
      question: "Explain the difference between checked and unchecked exceptions.",
      answer: "Checked exceptions (like IOException) must be handled with try/catch or declared with throws. Unchecked exceptions (subclasses of RuntimeException) represent programming bugs or unrecoverable states and are not forced at compile time.",
      level: "Intermediate",
    },
    {
      question: "Why is String immutable in Java?",
      answer: "Immutability enables safe sharing across threads, string pool caching, reliable hash code caching for maps, and security for file paths and network addresses.",
      level: "Intermediate",
    },
    {
      question: "What are virtual threads in modern Java?",
      answer: "Virtual threads are lightweight JVM-managed threads that allow massive numbers of concurrent I/O-bound tasks using simple blocking code style without exhausting OS platform threads.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Syntax & OOP Basics", description: "Master types, control flow, classes, interfaces, and records.", topics: ["Types", "Classes", "Interfaces", "Records"] },
    { step: 2, title: "Collections & Generics", description: "Store and process data safely with generic collections.", topics: ["ArrayList", "HashMap", "Generics", "Comparable"] },
    { step: 3, title: "Streams & Optional", description: "Write expressive functional data pipelines.", topics: ["Lambdas", "Streams", "Optional", "Collectors"] },
    { step: 4, title: "I/O & Exceptions", description: "Handle files, HTTP clients, and errors gracefully.", topics: ["NIO Files", "try-with-resources", "Exceptions"] },
    { step: 5, title: "Concurrency & Testing", description: "Build dependable multi-threaded services.", topics: ["Executors", "Virtual threads", "Unit tests"] },
  ],
  projects: {
    beginner: [
      { title: "Console Bank Ledger", description: "Model accounts, deposits, transfers, and formatted transaction logs using records and lists.", skills: ["Records", "Exceptions", "Collections"], estimatedTime: "5 hours" },
    ],
    intermediate: [
      { title: "Word Frequency Analyzer", description: "Scan text files with Streams and produce top-N frequency reports exported to CSV.", skills: ["Files NIO", "Streams", "HashMap"], estimatedTime: "8 hours" },
    ],
    advanced: [
      { title: "Concurrent Task Scheduler", description: "Execute queued jobs with retries, timeouts, and structured execution logs using ExecutorService.", skills: ["Concurrency", "Collections", "Logging"], estimatedTime: "16 hours" },
    ],
  },
};
