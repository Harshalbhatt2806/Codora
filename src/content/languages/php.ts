import type { LanguageContent } from "@/types/content";

export const phpContent: LanguageContent = {
  slug: "php",
  name: "PHP",
  shortName: "PHP",
  category: "backend",
  difficulty: "Beginner",
  estimatedMinutes: 60,
  badgeColor: "#6366f1",
  tagline: "Practical server-side scripting powering millions of dynamic sites.",
  summary:
    "Modern PHP (8+) is fast, typed, and purpose-built for the web. With typed properties, match expressions, named arguments, PDO prepared statements, and Composer packages, PHP makes dynamic sites and APIs straightforward to deploy.",
  uses: [
    "Server-rendered websites, blogs, and content management systems",
    "Form processing, contact endpoints, and JSON APIs",
    "Shared-hosting-friendly small business web tools",
    "Rapid CRUD portals connected to relational databases",
    "Template rendering and scheduled CLI scripts",
  ],
  theory: [
    {
      title: "1. Modern Typed PHP",
      content:
        "Add declare(strict_types=1); at the top of files to catch mismatched argument types immediately. Constructor property promotion and readonly classes eliminate repetitive boilerplate.",
      keyPoints: [
        "Always validate and escape output using htmlspecialchars($value, ENT_QUOTES, 'UTF-8').",
        "Use match expressions for strict, readable branching.",
        "Use Composer for autoloading and dependencies.",
      ],
    },
    {
      title: "2. Arrays & String Helpers",
      content:
        "PHP arrays act as both ordered lists and associative key-value maps. Combine array_map, array_filter, and clean helpers like str_contains() and str_starts_with() for readable data transforms.",
      keyPoints: [
        "Use === instead of == to avoid loose type juggling bugs.",
        "Use ?? (null coalescing) when reading optional request fields.",
        "Use json_encode/json_decode with JSON_THROW_ON_ERROR.",
      ],
    },
    {
      title: "3. Safe Database Access with PDO",
      content:
        "Never interpolate user input directly into SQL strings. PDO prepared statements bind values separately from query syntax, stopping SQL injection cleanly.",
      keyPoints: [
        "Set PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION.",
        "Hash passwords strictly with password_hash() and verify via password_verify().",
        "Keep database credentials in environment variables outside web root.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Typed Helper & Match Expression",
      language: "php",
      code: `<?php
declare(strict_types=1);

readonly class Lesson {
    public function __construct(
        public string $title,
        public int $minutes,
    ) {}
}

function labelFor(int $minutes): string {
    return match (true) {
        $minutes <= 25 => "Quick Lesson",
        $minutes <= 55 => "Core Guide",
        default => "Deep Tutorial",
    };
}

$lesson = new Lesson("Modern PHP", 40);
echo "{$lesson->title}: " . labelFor($lesson->minutes);`,
      explanation:
        "Constructor property promotion and readonly create an immutable class in four lines, while match returns the matching label cleanly.",
      output: "Modern PHP: Core Guide",
    },
    {
      title: "Safe PDO Prepared Query",
      language: "php",
      code: `<?php
declare(strict_types=1);

function findCourseBySlug(PDO $pdo, string $slug): ?array {
    $stmt = $pdo->prepare(
        "SELECT slug, title, minutes FROM courses WHERE slug = :slug LIMIT 1"
    );
    $stmt->execute([":slug" => $slug]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    return $row ?: null;
}`,
      explanation:
        "Binding :slug via execute() keeps untrusted input completely separated from the SQL command.",
      output: "Returns an associative array for the matching course, or null.",
    },
  ],
  cheatSheet: [
    { topic: "Strict types", syntax: "declare(strict_types=1);", note: "Top of PHP file" },
    { topic: "Escape HTML", syntax: "htmlspecialchars($s, ENT_QUOTES, \"UTF-8\")", note: "Prevents XSS" },
    { topic: "Null fallback", syntax: "$page = $_GET[\"p\"] ?? \"home\";", note: "Safe default read" },
    { topic: "Match expr", syntax: "match ($code) { 200 => \"OK\", default => \"Err\" }", note: "Strict comparison" },
    { topic: "JSON encode", syntax: "json_encode($data, JSON_THROW_ON_ERROR)", note: "Clean API output" },
    { topic: "Local server", syntax: "php -S localhost:8000", note: "Built-in dev server" },
  ],
  quiz: [
    {
      question: "How do you prevent SQL injection when running queries in PHP?",
      options: [
        "Use addslashes() on strings",
        "Use PDO prepared statements with bound parameters",
        "Disable error reporting",
        "Convert strings to uppercase",
      ],
      correctIndex: 1,
      explanation: "Prepared statements send SQL structure and parameter values separately so input cannot alter the query.",
    },
    {
      question: "Which function safely escapes dynamic text placed inside HTML?",
      options: ["urlencode()", "htmlspecialchars()", "strip_tags()", "trim()"],
      correctIndex: 1,
      explanation: "htmlspecialchars() converts special HTML characters like < and > into safe entities.",
    },
    {
      question: "What is the key advantage of match over switch in PHP 8?",
      options: [
        "match uses loose == comparisons",
        "match uses strict === comparisons and returns a value directly",
        "match loops automatically",
        "match disables strict types",
      ],
      correctIndex: 1,
      explanation: "match avoids accidental type coercion and fall-through bugs while acting as an expression.",
    },
    {
      question: "Which built-in function should hash user passwords?",
      options: ["md5()", "sha1()", "password_hash()", "base64_encode()"],
      correctIndex: 2,
      explanation: "password_hash() uses strong modern adaptive hashing (bcrypt/Argon2) with random salts.",
    },
  ],
  interviewQuestions: [
    {
      question: "Explain == vs === in PHP.",
      answer: "== performs loose comparison with automatic type juggling (which can produce surprising matches). === checks both value and exact type and should be your default.",
      level: "Beginner",
    },
    {
      question: "How does Composer autoloading work?",
      answer: "Composer reads PSR-4 namespace-to-directory rules in composer.json and generates vendor/autoload.php so classes load on demand without manual require chains.",
      level: "Intermediate",
    },
    {
      question: "What is the difference between include and require?",
      answer: "Both evaluate another PHP file, but include emits a warning and continues on failure whereas require throws a fatal error and stops execution.",
      level: "Beginner",
    },
    {
      question: "How does PHP handle memory per HTTP request?",
      answer: "In classic PHP-FPM setups, each request runs in an isolated lifecycle and releases all memory on completion, preventing cross-request leaks while requiring external caches (like Redis) for shared state.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Core PHP 8 Syntax", description: "Learn strict types, arrays, functions, and match.", topics: ["strict_types", "Arrays", "Functions", "match"] },
    { step: 2, title: "Forms & Security", description: "Process input, escape output, and handle sessions safely.", topics: ["Validation", "XSS escaping", "CSRF tokens", "Sessions"] },
    { step: 3, title: "OOP & Composer", description: "Structure clean namespaced classes and packages.", topics: ["Classes", "Readonly", "Interfaces", "PSR-4"] },
    { step: 4, title: "PDO & APIs", description: "Query relational databases safely and output JSON.", topics: ["PDO", "Prepared statements", "REST JSON"] },
    { step: 5, title: "Frameworks & Testing", description: "Move into structured web frameworks and automated tests.", topics: ["Routing", "DI", "Unit tests"] },
  ],
  projects: {
    beginner: [
      { title: "Simple Guestbook App", description: "Validate, escape, store, and display visitor entries in JSON or SQLite safely.", skills: ["Forms", "htmlspecialchars", "Validation"], estimatedTime: "4 hours" },
    ],
    intermediate: [
      { title: "Mini JSON Snippet API", description: "Build CRUD endpoints using PDO prepared statements, status codes, and strict typing.", skills: ["PDO", "JSON", "Routing"], estimatedTime: "9 hours" },
    ],
    advanced: [
      { title: "PSR-4 Micro Framework", description: "Write a clean router, middleware pipeline, env loader, and template renderer with Composer autoloading.", skills: ["OOP", "PSR-4", "Architecture"], estimatedTime: "16 hours" },
    ],
  },
};
