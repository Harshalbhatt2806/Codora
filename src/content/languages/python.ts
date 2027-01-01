import type { LanguageContent } from "@/types/content";

export const pythonContent: LanguageContent = {
  slug: "python",
  name: "Python",
  shortName: "Py",
  category: "backend",
  difficulty: "Beginner",
  estimatedMinutes: 65,
  badgeColor: "#3776ab",
  tagline: "Clean, readable general-purpose language for APIs, data, and automation.",
  summary:
    "Python emphasizes readability and expressive syntax. Indentation defines code blocks, and a rich standard library helps beginners and experienced engineers build web backends, automation scripts, data pipelines, and analysis tools quickly.",
  uses: [
    "Backend web development and API services",
    "Automating repetitive file, spreadsheet, and system tasks",
    "Data cleaning, visualization, and scientific computing",
    "Writing quick prototypes, scrapers, and command-line utilities",
    "Machine learning workflows and analytical pipelines",
  ],
  theory: [
    {
      title: "1. Clean Syntax & Core Data Structures",
      content:
        "Python uses four-space indentation instead of curly braces. Mastering lists (ordered mutable), tuples (ordered immutable), dictionaries (key-value), and sets (unique items) solves most everyday problems concisely.",
      keyPoints: [
        "Use f-strings (f\"Hello {name}\") for readable string formatting.",
        "Use list and dictionary comprehensions for concise transforms.",
        "Prefer dict.get(\"key\", default) to avoid KeyError crashes.",
      ],
    },
    {
      title: "2. Functions, Type Hints & Modules",
      content:
        "Functions bundle reusable logic and can include optional type hints so editors catch mistakes early. Split growing scripts into small modules and always guard script entry points with if __name__ == \"__main__\":.",
      keyPoints: [
        "Use virtual environments (python -m venv .venv) per project.",
        "Keep default function arguments immutable (use None instead of []).",
        "Write clear docstrings summarizing inputs and return values.",
      ],
    },
    {
      title: "3. Context Managers & Exceptions",
      content:
        "The with statement guarantees files and connections close automatically even if an exception occurs. Catch specific exceptions (like ValueError or FileNotFoundError) rather than bare except blocks.",
      keyPoints: [
        "Always use with open(path, encoding=\"utf-8\") as f: for files.",
        "Raise helpful exception messages when validating inputs.",
        "Use try / except / else / finally thoughtfully.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Summarizing Study Hours with Comprehensions",
      language: "python",
      code: `sessions = [
    {"topic": "Python", "minutes": 45},
    {"topic": "SQL", "minutes": 30},
    {"topic": "Python", "minutes": 25},
]

totals: dict[str, int] = {}
for item in sessions:
    topic = item["topic"]
    totals[topic] = totals.get(topic, 0) + item["minutes"]

high_focus = [t for t, m in totals.items() if m >= 40]
print("Totals:", totals)
print("40+ min topics:", high_focus)`,
      explanation:
        "dict.get() safely initializes missing topic counts to zero, and the list comprehension filters topics meeting the threshold.",
      output: "Totals: {'Python': 70, 'SQL': 30}\n40+ min topics: ['Python']",
    },
    {
      title: "Safe File Reader with Context Manager",
      language: "python",
      code: `from pathlib import Path

def count_lines(filepath: str) -> int:
    path = Path(filepath)
    if not path.exists():
        return 0
    with path.open("r", encoding="utf-8") as handle:
        return sum(1 for _ in handle)

if __name__ == "__main__":
    print("Lines:", count_lines("notes.txt"))`,
      explanation:
        "pathlib provides clean cross-platform paths, and the generator expression counts lines without loading the entire file into memory.",
      output: "Lines: 0 (when notes.txt does not exist)",
    },
  ],
  cheatSheet: [
    { topic: "List comp", syntax: "[x * 2 for x in nums if x > 0]", note: "Filter + transform in one line" },
    { topic: "Dict lookup", syntax: "counts.get(key, 0)", note: "Safe default value" },
    { topic: "f-string", syntax: "f\"{name}: {score:.1f}%\"", note: "Formatted interpolation" },
    { topic: "Context manager", syntax: "with open(\"f.txt\", encoding=\"utf-8\") as f:", note: "Auto-closes file" },
    { topic: "Virtual env", syntax: "python -m venv .venv", note: "Isolates dependencies" },
    { topic: "Enumerate", syntax: "for i, item in enumerate(items):", note: "Index + value loop" },
  ],
  quiz: [
    {
      question: "Which built-in structure guarantees unique elements with fast membership tests?",
      options: ["list", "tuple", "set", "str"],
      correctIndex: 2,
      explanation: "Sets store unique hashable items and support O(1) average-time membership lookups.",
    },
    {
      question: "Why should you open files using a with statement?",
      options: [
        "It encrypts the file contents",
        "It guarantees the file closes cleanly even if an error happens",
        "It converts text to JSON automatically",
        "It disables buffering",
      ],
      correctIndex: 1,
      explanation: "Context managers handle setup and teardown reliably via __enter__ and __exit__.",
    },
    {
      question: "What bug occurs when using a mutable list as a default parameter (def add(x, items=[]))?",
      options: [
        "Syntax error",
        "The same list object is shared across every call",
        "Lists cannot be passed to functions",
        "Python deletes the parameter",
      ],
      correctIndex: 1,
      explanation: "Default arguments are evaluated once at function definition time; use None and create a new list inside.",
    },
    {
      question: "Which module is recommended for modern cross-platform file paths?",
      options: ["pathlib", "math", "random", "pickle"],
      correctIndex: 0,
      explanation: "pathlib.Path offers an expressive, readable object-oriented API for paths and files.",
    },
  ],
  interviewQuestions: [
    {
      question: "What is the difference between a list and a tuple?",
      answer: "Lists are mutable (items can be added, changed, or removed). Tuples are immutable, making them safer for fixed records and usable as dictionary keys when containing hashable values.",
      level: "Beginner",
    },
    {
      question: "How do generators save memory?",
      answer: "Generators yield one item at a time lazily instead of building an entire list in memory, which is ideal for processing large files or infinite streams.",
      level: "Intermediate",
    },
    {
      question: "Explain *args and **kwargs.",
      answer: "*args collects extra positional arguments into a tuple, while **kwargs collects extra keyword arguments into a dictionary, allowing flexible wrapper functions and decorators.",
      level: "Intermediate",
    },
    {
      question: "What is a decorator in Python?",
      answer: "A decorator is a callable that takes a function and returns a wrapped function with added behavior — commonly used for logging, timing, caching, and access checks.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Core Syntax & Collections", description: "Master variables, loops, lists, dicts, sets, and tuples.", topics: ["f-strings", "Lists/Dicts", "Sets", "Comprehensions"] },
    { step: 2, title: "Functions & Modules", description: "Organize clean reusable code with type hints.", topics: ["Type hints", "*args/**kwargs", "venv", "Imports"] },
    { step: 3, title: "Files & Error Handling", description: "Build reliable scripts that handle bad input cleanly.", topics: ["pathlib", "with", "json/csv", "Exceptions"] },
    { step: 4, title: "OOP & Iterators", description: "Model data cleanly with dataclasses and generators.", topics: ["Classes", "dataclasses", "Generators", "Decorators"] },
    { step: 5, title: "Testing & Web/Data", description: "Move into web APIs, automation, or data workflows.", topics: ["pytest", "HTTP APIs", "Asyncio"] },
  ],
  projects: {
    beginner: [
      { title: "CSV Expense Summarizer", description: "Parse an expense CSV and output totals grouped by category and month.", skills: ["csv", "dicts", "pathlib"], estimatedTime: "3 hours" },
    ],
    intermediate: [
      { title: "Bulk File Renamer CLI", description: "Safely preview and rename batches of files using patterns and an undo log.", skills: ["pathlib", "argparse", "JSON log"], estimatedTime: "7 hours" },
    ],
    advanced: [
      { title: "Link Health Checker", description: "Check lists of documentation URLs concurrently, detect broken links, and export a Markdown report.", skills: ["asyncio", "Logging", "Reports"], estimatedTime: "12 hours" },
    ],
  },
};
