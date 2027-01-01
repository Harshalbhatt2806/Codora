import type { LanguageContent } from "@/types/content";

export const rubyContent: LanguageContent = {
  slug: "ruby",
  name: "Ruby",
  shortName: "Rb",
  category: "backend",
  difficulty: "Beginner",
  estimatedMinutes: 55,
  badgeColor: "#be123c",
  tagline: "Expressive, developer-friendly language designed for clean readability.",
  summary:
    "Ruby treats everything as an object and emphasizes human-friendly syntax. With blocks, iterators, expressive string helpers, and powerful web conventions, Ruby lets small teams build and iterate rapidly.",
  uses: [
    "Rapid web application and API backends",
    "Automation scripts and developer build tasks",
    "Text parsing, templating, and file processing",
    "Prototyping software ideas quickly with minimal boilerplate",
    "Expressive automated test suites",
  ],
  theory: [
    {
      title: "1. Everything Is an Object & Blocks",
      content:
        "Even numbers and booleans have methods in Ruby (3.times { ... }). Passing anonymous blocks to methods like map, select, and each creates crisp, readable data pipelines.",
      keyPoints: [
        "Use symbols (:status) for lightweight immutable hash keys.",
        "Use string interpolation (\"Hi #{name}\") inside double quotes.",
        "Add # frozen_string_literal: true at the top of files for memory efficiency.",
      ],
    },
    {
      title: "2. Hashes, Arrays & Enumerable",
      content:
        "Including the Enumerable module grants rich helpers — select, reject, map, reduce, group_by, and any? — across collections with one consistent interface.",
      keyPoints: [
        "Methods ending in ? return booleans; methods ending in ! signal caution/mutation.",
        "Use dig() to access nested hash values safely without nil crashes.",
        "Prefer non-mutating transforms unless modifying in place is deliberate.",
      ],
    },
    {
      title: "3. Classes, Modules & Mixins",
      content:
        "Modules namespace constants cleanly and act as mixins when included in classes, allowing behavior reuse without deep inheritance trees.",
      keyPoints: [
        "Use attr_reader instead of attr_accessor when fields should stay read-only.",
        "Keep methods short and rely on implicit last-expression returns.",
        "Manage gems cleanly with Bundler and a Gemfile.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Grouping Topics with Enumerable",
      language: "ruby",
      code: `# frozen_string_literal: true

lessons = [
  { title: "Ruby Basics", track: :backend, minutes: 35 },
  { title: "Blocks & Procs", track: :backend, minutes: 40 },
  { title: "HTML Intro", track: :frontend, minutes: 25 },
]

backend_titles = lessons
  .select { |item| item[:track] == :backend }
  .map { |item| "#{item[:title]} (#{item[:minutes]}m)" }

puts backend_titles`,
      explanation:
        "Symbols (:backend) make crisp hash keys, and chained Enumerable methods keep the intent immediately readable.",
      output: "Ruby Basics (35m)\nBlocks & Procs (40m)",
    },
    {
      title: "Clean Read-Only Data Class",
      language: "ruby",
      code: `# frozen_string_literal: true

class Course
  attr_reader :title, :minutes

  def initialize(title:, minutes:)
    @title = title
    @minutes = minutes
  end

  def short?
    @minutes <= 30
  end
end

c = Course.new(title: "Ruby Intro", minutes: 25)
puts "#{c.title} short? #{c.short?}"`,
      explanation:
        "Keyword arguments improve clarity at call sites, and the predicate method short? follows Ruby naming conventions.",
      output: "Ruby Intro short? true",
    },
  ],
  cheatSheet: [
    { topic: "Interpolation", syntax: "\"Score: #{score}\"", note: "Double quotes only" },
    { topic: "Filter array", syntax: "nums.select { |n| n.even? }", note: "Returns matching items" },
    { topic: "Transform", syntax: "names.map(&:upcase)", note: "Shorthand symbol-to-proc" },
    { topic: "Safe nested read", syntax: "data.dig(:user, :name)", note: "Returns nil safely" },
    { topic: "Predicate method", syntax: "def ready?; @ok; end", note: "Ends with ?" },
    { topic: "Run script", syntax: "ruby app.rb", note: "Executes file directly" },
  ],
  quiz: [
    {
      question: "What does a trailing question mark (?) signify on a Ruby method name by convention?",
      options: ["It raises an error", "It returns a boolean truthy/falsy result", "It runs asynchronously", "It mutates memory"],
      correctIndex: 1,
      explanation: "Predicate methods like empty?, nil?, and include? communicate boolean intent clearly.",
    },
    {
      question: "Why are symbols often preferred over strings as hash keys?",
      options: [
        "Strings cannot be hash keys",
        "Symbols are immutable and reused efficiently in memory",
        "Symbols encrypt values",
        "Symbols sort randomly",
      ],
      correctIndex: 1,
      explanation: "Identical symbols refer to the same interned object, making comparisons fast and clean.",
    },
    {
      question: "What does hash.dig(:a, :b) do if :a is missing?",
      options: ["Raises KeyError", "Returns nil safely", "Creates :a automatically", "Exits Ruby"],
      correctIndex: 1,
      explanation: "dig navigates nested structures safely and returns nil if any intermediate key is absent.",
    },
    {
      question: "What does # frozen_string_literal: true do?",
      options: [
        "Prevents printing strings",
        "Makes plain string literals immutable to reduce allocations",
        "Removes spaces from strings",
        "Turns strings into symbols",
      ],
      correctIndex: 1,
      explanation: "Freezing string literals avoids creating duplicate mutable string objects on every execution.",
    },
  ],
  interviewQuestions: [
    {
      question: "Compare blocks, Procs, and lambdas in Ruby.",
      answer: "Blocks are anonymous chunks passed directly to methods. Procs are reusable block objects with lenient argument counts. Lambdas enforce strict argument counts and return only from themselves rather than the enclosing method.",
      level: "Intermediate",
    },
    {
      question: "What is the difference between include and extend for modules?",
      answer: "include adds a module's methods as instance methods on the class. extend adds them as class-level singleton methods.",
      level: "Intermediate",
    },
    {
      question: "Explain attr_reader vs attr_accessor.",
      answer: "attr_reader generates only a getter method, keeping the attribute read-only outside the class. attr_accessor generates both getter and setter methods.",
      level: "Beginner",
    },
    {
      question: "How does Ruby's Enumerable module promote clean design?",
      answer: "Any class implementing just an each method can include Enumerable and immediately gain dozens of consistent iteration, search, and transformation methods.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Core Syntax & Enumerable", description: "Master strings, symbols, hashes, arrays, and blocks.", topics: ["Symbols", "Blocks", "map/select", "dig"] },
    { step: 2, title: "OOP & Mixins", description: "Design clean classes, modules, and keyword args.", topics: ["Classes", "Modules", "Keyword args", "attr_reader"] },
    { step: 3, title: "Files & Gems", description: "Read files safely and manage dependencies with Bundler.", topics: ["File/JSON", "Gemfile", "Bundler"] },
    { step: 4, title: "Web Backends", description: "Build routes, controllers, and database models.", topics: ["HTTP routing", "Migrations", "REST JSON"] },
    { step: 5, title: "Testing & Refactoring", description: "Write expressive specs and keep methods concise.", topics: ["Unit specs", "Mocks", "Code style"] },
  ],
  projects: {
    beginner: [
      { title: "Study Log CLI", description: "Record daily learning notes and print weekly totals grouped by topic.", skills: ["Hashes", "Enumerable", "JSON"], estimatedTime: "4 hours" },
    ],
    intermediate: [
      { title: "Markdown Frontmatter Scanner", description: "Scan folders of Markdown posts, validate metadata fields, and output a summary table.", skills: ["File I/O", "Classes", "Parsing"], estimatedTime: "8 hours" },
    ],
    advanced: [
      { title: "Lightweight Task API", description: "Build a modular JSON backend with service classes, input checks, and full unit tests.", skills: ["Architecture", "Gems", "Testing"], estimatedTime: "14 hours" },
    ],
  },
};
