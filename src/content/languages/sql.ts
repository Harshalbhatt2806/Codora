import type { LanguageContent } from "@/types/content";

export const sqlContent: LanguageContent = {
  slug: "sql",
  name: "SQL",
  shortName: "SQL",
  category: "databases",
  difficulty: "Beginner",
  estimatedMinutes: 60,
  badgeColor: "#0284c7",
  tagline: "The universal language for querying relational data.",
  summary:
    "SQL (Structured Query Language) lets you define schemas, insert records, join related tables, aggregate summaries, and protect data integrity across almost every relational database system.",
  uses: [
    "Querying, filtering, and joining business records across tables",
    "Building analytics dashboards and revenue or progress summaries",
    "Enforcing data rules with primary keys, foreign keys, and constraints",
    "Migrating and transforming structured datasets safely",
    "Backing web APIs with reliable ACID transactions",
  ],
  theory: [
    {
      title: "1. Tables, Keys & Relationships",
      content:
        "Relational databases store data in tables linked by keys. A primary key uniquely identifies each row; a foreign key links a row to a record in another table, modeling one-to-many or many-to-many relationships cleanly.",
      keyPoints: [
        "Normalize repeated entities into separate tables to avoid update anomalies.",
        "Always add NOT NULL, UNIQUE, and CHECK constraints where rules matter.",
        "Select explicit column names instead of SELECT * in production queries.",
      ],
    },
    {
      title: "2. Filtering, Joins & Aggregations",
      content:
        "Use WHERE to filter rows before grouping, JOIN to combine related tables, GROUP BY with COUNT/SUM/AVG to summarize metrics, and HAVING to filter grouped results.",
      keyPoints: [
        "INNER JOIN returns only matching rows; LEFT JOIN keeps all left rows.",
        "Use aliases (c, l) to keep multi-table queries concise and readable.",
        "Remember logical order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY.",
      ],
    },
    {
      title: "3. Transactions & Indexes",
      content:
        "Transactions group multiple statements so either all succeed (COMMIT) or none take effect (ROLLBACK). Indexes speed up frequent WHERE, JOIN, and ORDER BY lookups on large tables.",
      keyPoints: [
        "Always include a WHERE clause before running UPDATE or DELETE.",
        "Use parameterized queries to eliminate SQL injection completely.",
        "Check query execution plans before adding speculative indexes.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Joining Courses with Lesson Counts",
      language: "sql",
      code: `SELECT
  c.title AS course_title,
  COUNT(l.id) AS lesson_count,
  COALESCE(SUM(l.minutes), 0) AS total_minutes
FROM courses c
LEFT JOIN lessons l ON l.course_id = c.id
WHERE c.is_published = TRUE
GROUP BY c.id, c.title
HAVING COUNT(l.id) > 0
ORDER BY total_minutes DESC;`,
      explanation:
        "LEFT JOIN pairs courses with lessons, GROUP BY rolls up totals per course, and HAVING filters out empty courses.",
      output: "Returns published courses ordered by total duration descending.",
    },
    {
      title: "CTE for Clean Multi-Step Reporting",
      language: "sql",
      code: `WITH completed_counts AS (
  SELECT user_id, COUNT(*) AS done_count
  FROM lesson_progress
  WHERE completed = TRUE
  GROUP BY user_id
)
SELECT user_id, done_count
FROM completed_counts
WHERE done_count >= 5
ORDER BY done_count DESC;`,
      explanation:
        "Common Table Expressions (WITH ...) break complex queries into named, readable steps.",
      output: "Lists learners who have completed five or more lessons.",
    },
  ],
  cheatSheet: [
    { topic: "Select rows", syntax: "SELECT id, name FROM users WHERE active = TRUE;", note: "Filter explicitly" },
    { topic: "Left join", syntax: "FROM a LEFT JOIN b ON b.a_id = a.id", note: "Keeps unmatched left rows" },
    { topic: "Group & filter", syntax: "GROUP BY cat HAVING COUNT(*) > 2", note: "Filter aggregated groups" },
    { topic: "Insert", syntax: "INSERT INTO tags (name) VALUES ('sql');", note: "Add new row" },
    { topic: "Safe update", syntax: "UPDATE items SET done = TRUE WHERE id = 1;", note: "Always check WHERE" },
    { topic: "CTE", syntax: "WITH step AS (SELECT ...) SELECT * FROM step;", note: "Readable subquery" },
  ],
  quiz: [
    {
      question: "What is the key difference between WHERE and HAVING?",
      options: [
        "They are interchangeable",
        "WHERE filters rows before grouping; HAVING filters groups after GROUP BY",
        "HAVING only works with DELETE",
        "WHERE runs after ORDER BY",
      ],
      correctIndex: 1,
      explanation: "Aggregates like COUNT(*) cannot be filtered in WHERE because groups have not been formed yet.",
    },
    {
      question: "Which JOIN returns every row from the left table even when no match exists on the right?",
      options: ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "SELF JOIN"],
      correctIndex: 1,
      explanation: "LEFT JOIN preserves all left-table rows, filling unmatched right columns with NULL.",
    },
    {
      question: "Why should SQL comparisons against NULL use IS NULL instead of = NULL?",
      options: [
        "= NULL is slower",
        "NULL represents an unknown value, so = NULL evaluates to unknown, never true",
        "SQL forbids = in WHERE",
        "IS NULL converts NULL to 0",
      ],
      correctIndex: 1,
      explanation: "In SQL three-valued logic, always test emptiness with IS NULL or IS NOT NULL.",
    },
    {
      question: "What does ROLLBACK do inside a transaction?",
      options: [
        "Deletes the table",
        "Undoes all changes made since the transaction began",
        "Creates an index",
        "Exports rows to CSV",
      ],
      correctIndex: 1,
      explanation: "ROLLBACK restores the database to its consistent state prior to BEGIN.",
    },
  ],
  interviewQuestions: [
    {
      question: "Explain ACID properties in relational databases.",
      answer: "Atomicity (all-or-nothing), Consistency (valid constraints preserved), Isolation (concurrent transactions do not corrupt each other), and Durability (committed changes survive crashes).",
      level: "Intermediate",
    },
    {
      question: "What is the difference between DELETE, TRUNCATE, and DROP?",
      answer: "DELETE removes matching rows row-by-row (supports WHERE). TRUNCATE clears all rows quickly while keeping table structure. DROP removes the entire table definition and data.",
      level: "Beginner",
    },
    {
      question: "What is a window function in SQL?",
      answer: "Functions like ROW_NUMBER(), RANK(), or SUM() OVER (...) compute values across related rows without collapsing the result into one row per group.",
      level: "Intermediate",
    },
    {
      question: "When can adding too many indexes hurt performance?",
      answer: "Every INSERT, UPDATE, and DELETE must also maintain affected indexes, slowing writes and increasing storage footprint.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "SELECT & Filtering", description: "Query columns cleanly with WHERE, ORDER BY, and LIMIT.", topics: ["SELECT", "WHERE", "NULL handling", "ORDER BY"] },
    { step: 2, title: "Joins & Modeling", description: "Design normalized tables with foreign keys.", topics: ["INNER/LEFT JOIN", "Primary/Foreign keys", "Normalization"] },
    { step: 3, title: "Aggregations & CTEs", description: "Summarize datasets cleanly and break up logic.", topics: ["GROUP BY", "HAVING", "COALESCE", "WITH CTEs"] },
    { step: 4, title: "Writes & Transactions", description: "Modify data safely with ACID guarantees.", topics: ["INSERT/UPDATE", "Constraints", "BEGIN/COMMIT/ROLLBACK"] },
    { step: 5, title: "Window Functions & Tuning", description: "Rank results and optimize slow queries.", topics: ["ROW_NUMBER()", "Indexes", "EXPLAIN"] },
  ],
  projects: {
    beginner: [
      { title: "Library Catalog Schema", description: "Design tables for books, authors, and loans with sample queries for overdue items.", skills: ["DDL", "Foreign keys", "JOIN"], estimatedTime: "4 hours" },
    ],
    intermediate: [
      { title: "Course Analytics Queries", description: "Write CTEs and aggregations to report completion rates, streaks, and popular modules.", skills: ["CTEs", "GROUP BY", "COALESCE"], estimatedTime: "7 hours" },
    ],
    advanced: [
      { title: "Leaderboard & Audit Queries", description: "Use window functions for rankings, running totals, and safe transactional ledger transfers.", skills: ["Window functions", "Transactions", "Indexes"], estimatedTime: "12 hours" },
    ],
  },
};
