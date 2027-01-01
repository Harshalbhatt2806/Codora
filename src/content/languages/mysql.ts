import type { LanguageContent } from "@/types/content";

export const mysqlContent: LanguageContent = {
  slug: "mysql",
  name: "MySQL",
  shortName: "MySQL",
  category: "databases",
  difficulty: "Beginner",
  estimatedMinutes: 55,
  badgeColor: "#0369a1",
  tagline: "Reliable, widely deployed relational database for web applications.",
  summary:
    "MySQL is an open-source relational database known for predictable performance, simple administration, and broad hosting support. Paired with InnoDB storage, it delivers ACID transactions, foreign keys, full-text search, and JSON columns.",
  uses: [
    "Powering websites, blogs, and e-commerce catalogs",
    "Storing relational transactional data for PHP, Node.js, Python, and Java apps",
    "Supporting read replicas for high-traffic web workloads",
    "Running affordable shared or managed SQL deployments",
    "Hybrid tables combining relational rows with JSON attributes",
  ],
  theory: [
    {
      title: "1. InnoDB Engine & UTF8MB4",
      content:
        "Modern MySQL uses the InnoDB engine by default, giving you row-level locking, crash recovery, transactions, and foreign keys. Always create databases using utf8mb4 so emojis and international scripts store accurately.",
      keyPoints: [
        "Set CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci (or 0900_ai_ci).",
        "Use BIGINT UNSIGNED AUTO_INCREMENT or UUIDs thoughtfully for primary keys.",
        "Store currency in DECIMAL(12,2), never FLOAT.",
      ],
    },
    {
      title: "2. Indexing & EXPLAIN",
      content:
        "InnoDB stores table data inside the primary key clustered index. Adding composite indexes matching your WHERE and ORDER BY column order dramatically reduces full table scans.",
      keyPoints: [
        "Run EXPLAIN before slow SELECT queries to verify index usage.",
        "Place equality columns before range columns in composite indexes.",
        "Avoid wrapping indexed columns inside functions inside WHERE.",
      ],
    },
    {
      title: "3. Safe Backups & Users",
      content:
        "Create dedicated application database users with least-privilege permissions instead of connecting apps as root. Schedule automated mysqldump backups and verify restores periodically.",
      keyPoints: [
        "Never expose MySQL port 3306 directly to the public internet.",
        "Use parameterized statements to prevent injection.",
        "Keep transactions short to avoid lock contention.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Creating Normalized InnoDB Tables",
      language: "sql",
      code: `CREATE TABLE categories (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE articles (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  category_id INT UNSIGNED NOT NULL,
  title VARCHAR(160) NOT NULL,
  published_at DATETIME NULL,
  INDEX idx_articles_cat_pub (category_id, published_at),
  CONSTRAINT fk_articles_category
    FOREIGN KEY (category_id) REFERENCES categories(id)
    ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
      explanation:
        "The composite index aligns with filtering by category and sorting by publish date, while utf8mb4 supports full Unicode text.",
      output: "Creates two linked InnoDB tables with foreign key integrity.",
    },
    {
      title: "Upsert Pattern with ON DUPLICATE KEY",
      language: "sql",
      code: `INSERT INTO topic_views (slug, view_count)
VALUES ('mysql', 1)
ON DUPLICATE KEY UPDATE view_count = view_count + 1;`,
      explanation:
        "Inserts a new counter row if absent or increments atomically when the unique slug already exists.",
      output: "Atomically maintains per-topic view totals in one query.",
    },
  ],
  cheatSheet: [
    { topic: "Create DB", syntax: "CREATE DATABASE app CHARACTER SET utf8mb4;", note: "Full Unicode support" },
    { topic: "Show tables", syntax: "SHOW TABLES;", note: "Lists current DB tables" },
    { topic: "Inspect plan", syntax: "EXPLAIN SELECT * FROM users WHERE email = 'a@b.c';", note: "Checks index use" },
    { topic: "Upsert", syntax: "INSERT ... ON DUPLICATE KEY UPDATE col = col + 1;", note: "Insert or update" },
    { topic: "Backup", syntax: "mysqldump -u app -p app > backup.sql", note: "Logical dump" },
    { topic: "Date format", syntax: "DATE_FORMAT(created_at, '%Y-%m-%d')", note: "Readable dates" },
  ],
  quiz: [
    {
      question: "Why should you use utf8mb4 instead of legacy utf8 in MySQL?",
      options: [
        "It uses less disk space for integers",
        "MySQL's legacy utf8 only supports up to 3-byte characters and truncates emojis",
        "utf8mb4 disables indexes",
        "utf8 is removed from SQL",
      ],
      correctIndex: 1,
      explanation: "utf8mb4 supports full 4-byte Unicode characters including emojis and extended scripts.",
    },
    {
      question: "Which column type is best suited for storing exact monetary amounts?",
      options: ["FLOAT", "DOUBLE", "DECIMAL(12, 2)", "VARCHAR(10)"],
      correctIndex: 2,
      explanation: "DECIMAL stores exact base-10 digits without binary floating-point rounding errors.",
    },
    {
      question: "What does EXPLAIN reveal?",
      options: [
        "Database password rules",
        "How MySQL plans to scan tables and use indexes for a query",
        "HTML markup",
        "Backup timestamps",
      ],
      correctIndex: 1,
      explanation: "EXPLAIN helps pinpoint full table scans and missing indexes before queries slow down production.",
    },
    {
      question: "Which storage engine supports transactions and foreign keys in MySQL?",
      options: ["CSV", "MyISAM", "InnoDB", "BLACKHOLE"],
      correctIndex: 2,
      explanation: "InnoDB is MySQL's default transactional engine with row-level locking and foreign key constraints.",
    },
  ],
  interviewQuestions: [
    {
      question: "How does InnoDB's clustered index work?",
      answer: "Row data itself is stored inside the primary key B-tree index. Secondary indexes store the indexed columns plus the primary key value to locate the full row.",
      level: "Intermediate",
    },
    {
      question: "Compare InnoDB and MyISAM.",
      answer: "InnoDB supports ACID transactions, row-level locking, crash recovery, and foreign keys. MyISAM uses table-level locking and lacks transactions, making InnoDB the standard choice.",
      level: "Beginner",
    },
    {
      question: "What is the leftmost prefix rule for composite indexes?",
      answer: "An index on (a, b, c) can speed up lookups filtering on (a), (a, b), or (a, b, c), but generally not queries filtering only on (b) or (c).",
      level: "Intermediate",
    },
    {
      question: "How do read replicas help scale MySQL?",
      answer: "Writes go to the primary node and replicate asynchronously to replicas, allowing heavy SELECT traffic like reports and feeds to scale horizontally across replicas.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Setup & Data Types", description: "Install MySQL, configure utf8mb4, and pick proper column types.", topics: ["utf8mb4", "InnoDB", "DECIMAL", "DATETIME"] },
    { step: 2, title: "Schemas & Constraints", description: "Design normalized tables with foreign keys.", topics: ["Primary keys", "Foreign keys", "UNIQUE", "NOT NULL"] },
    { step: 3, title: "Queries & Upserts", description: "Write joins, CTEs, JSON queries, and atomic upserts.", topics: ["Joins", "Upserts", "JSON functions"] },
    { step: 4, title: "Indexing & EXPLAIN", description: "Optimize composite indexes and eliminate slow scans.", topics: ["B-tree", "Leftmost prefix", "EXPLAIN"] },
    { step: 5, title: "Backups & Security", description: "Lock down users, TLS, and regular backup restores.", topics: ["Least privilege", "mysqldump", "Replication"] },
  ],
  projects: {
    beginner: [
      { title: "Inventory Database Schema", description: "Create product, supplier, and stock movement tables with integrity checks and sample queries.", skills: ["InnoDB", "DECIMAL", "Foreign keys"], estimatedTime: "4 hours" },
    ],
    intermediate: [
      { title: "Optimized Forum Schema", description: "Benchmark thread/post queries with and without composite indexes using EXPLAIN.", skills: ["Composite indexes", "EXPLAIN", "Pagination"], estimatedTime: "8 hours" },
    ],
    advanced: [
      { title: "Automated Backup & Audit Setup", description: "Add trigger-based change logs, least-privilege app users, and scripted restore checks.", skills: ["Security", "Triggers", "Backups"], estimatedTime: "12 hours" },
    ],
  },
};
