import type { LanguageContent } from "@/types/content";

export const postgresqlContent: LanguageContent = {
  slug: "postgresql",
  name: "PostgreSQL",
  shortName: "PG",
  category: "databases",
  difficulty: "Intermediate",
  estimatedMinutes: 65,
  badgeColor: "#336791",
  tagline: "Advanced open-source relational database packed with rich data types.",
  summary:
    "PostgreSQL excels at strict data integrity, complex analytics, full-text search, JSONB document storage, partial indexes, and extensible SQL features — making it a top pick for modern backends of any scale.",
  uses: [
    "Mission-critical transactional backends and SaaS applications",
    "Hybrid relational + JSONB schemas with GIN indexing",
    "Built-in full-text search and geospatial queries via extensions",
    "Analytical reporting using window functions and CTEs",
    "High-concurrency workloads powered by MVCC",
  ],
  theory: [
    {
      title: "1. Rich Types: JSONB, UUID & Arrays",
      content:
        "Beyond standard SQL types, PostgreSQL offers binary-indexed JSONB, native UUIDs, arrays, ranges, and TIMESTAMPTZ (always store timestamps with timezone in UTC).",
      keyPoints: [
        "Prefer TIMESTAMPTZ over TIMESTAMP for consistent global times.",
        "Use JSONB (not JSON) when you plan to query or index nested fields.",
        "Use TEXT instead of arbitrary VARCHAR lengths unless a strict rule applies.",
      ],
    },
    {
      title: "2. MVCC & Reliable Transactions",
      content:
        "Multi-Version Concurrency Control lets readers see a consistent snapshot without blocking writers, and writers proceed without blocking readers. Even DDL schema changes run inside transactions!",
      keyPoints: [
        "Use INSERT ... ON CONFLICT DO UPDATE for clean atomic upserts.",
        "Use RETURNING * to get inserted or updated rows in a single round-trip.",
        "Keep autovacuum healthy so dead row tuples are reclaimed.",
      ],
    },
    {
      title: "3. Smart Indexing & EXPLAIN ANALYZE",
      content:
        "PostgreSQL supports B-tree, GIN (for JSONB/arrays/full-text), partial indexes (WHERE active = true), and expression indexes. Always measure with EXPLAIN ANALYZE on realistic row counts.",
      keyPoints: [
        "Create partial indexes to shrink index size on skewed status columns.",
        "Use pg_trgm or tsvector for fast flexible text search.",
        "Create large production indexes with CREATE INDEX CONCURRENTLY.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Upsert with RETURNING & TIMESTAMPTZ",
      language: "sql",
      code: `CREATE TABLE user_bookmarks (
  user_id UUID NOT NULL,
  slug TEXT NOT NULL,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  saved_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, slug)
);

INSERT INTO user_bookmarks (user_id, slug, metadata)
VALUES ('11111111-1111-1111-1111-111111111111', 'postgresql', '{"pinned": true}')
ON CONFLICT (user_id, slug)
DO UPDATE SET metadata = EXCLUDED.metadata, saved_at = NOW()
RETURNING slug, metadata, saved_at;`,
      explanation:
        "ON CONFLICT handles duplicates atomically, and RETURNING sends back the final row without issuing a second SELECT.",
      output: "Returns the saved bookmark row with updated metadata and UTC timestamp.",
    },
    {
      title: "Partial Index & JSONB GIN Index",
      language: "sql",
      code: `CREATE INDEX idx_active_bookmarks
  ON user_bookmarks (saved_at DESC)
  WHERE (metadata->>'pinned') = 'true';

CREATE INDEX idx_bookmarks_meta_gin
  ON user_bookmarks USING GIN (metadata);`,
      explanation:
        "The partial index stays tiny by indexing only pinned rows, while the GIN index speeds up flexible JSONB containment queries.",
      output: "Faster pinned feeds and fast JSONB lookups.",
    },
  ],
  cheatSheet: [
    { topic: "Timestamp", syntax: "TIMESTAMPTZ DEFAULT NOW()", note: "Timezone-aware UTC time" },
    { topic: "Upsert", syntax: "ON CONFLICT (id) DO UPDATE SET ...", note: "Atomic conflict handling" },
    { topic: "Return row", syntax: "INSERT ... RETURNING id;", note: "Saves extra SELECT" },
    { topic: "JSONB read", syntax: "meta->>'key' / meta @> '{\"a\":1}'", note: "Text vs containment" },
    { topic: "Measure plan", syntax: "EXPLAIN ANALYZE SELECT ...;", note: "Actual runtime metrics" },
    { topic: "Inspect CLI", syntax: "\\dt  \\d table_name  \\di", note: "psql shortcuts" },
  ],
  quiz: [
    {
      question: "Why is JSONB usually preferred over JSON in PostgreSQL?",
      options: [
        "JSONB removes strings",
        "JSONB stores parsed binary data, runs faster queries, and supports GIN indexing",
        "JSON only allows numbers",
        "JSONB skips validation",
      ],
      correctIndex: 1,
      explanation: "JSONB avoids reparsing text on every read and enables powerful containment operators with GIN indexes.",
    },
    {
      question: "What does a partial index allow you to do?",
      options: [
        "Index only half of each string",
        "Index only rows matching a WHERE predicate, reducing size and write cost",
        "Encrypt indexes automatically",
        "Skip primary keys",
      ],
      correctIndex: 1,
      explanation: "Partial indexes are ideal for queries targeting a small subset such as active or pending rows.",
    },
    {
      question: "What does MVCC guarantee for concurrent queries?",
      options: [
        "Tables lock completely during reads",
        "Readers do not block writers and writers do not block readers",
        "Transactions cannot roll back",
        "Only one client can connect",
      ],
      correctIndex: 1,
      explanation: "Each transaction reads a consistent snapshot while updates create new row versions.",
    },
    {
      question: "Which command builds an index without blocking table writes?",
      options: [
        "CREATE INDEX FAST",
        "CREATE INDEX CONCURRENTLY",
        "ALTER INDEX NOWAIT",
        "BUILD INDEX ONLINE",
      ],
      correctIndex: 1,
      explanation: "CONCURRENTLY takes longer to build but avoids exclusive write locks on busy tables.",
    },
  ],
  interviewQuestions: [
    {
      question: "Explain what VACUUM and autovacuum do in PostgreSQL.",
      answer: "Because MVCC keeps old row versions after updates and deletes, VACUUM marks those dead tuples reusable, updates planner statistics, and prevents transaction ID wraparound.",
      level: "Intermediate",
    },
    {
      question: "When would you choose a GIN index over a B-tree index?",
      answer: "Use B-tree for scalar equality, range comparisons, and sorting. Use GIN for multi-value data such as JSONB documents, arrays, and full-text tsvector columns.",
      level: "Intermediate",
    },
    {
      question: "How does RETURNING improve application efficiency?",
      answer: "It returns computed defaults, generated IDs, or updated columns directly from INSERT, UPDATE, or DELETE in one database round-trip.",
      level: "Beginner",
    },
    {
      question: "What causes lock waits during migrations on large tables?",
      answer: "Adding NOT NULL without a safe pattern, rewriting column types, or creating non-concurrent indexes can hold ACCESS EXCLUSIVE locks. Stage migrations carefully to stay zero-downtime.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Core Types & psql", description: "Master TIMESTAMPTZ, UUID, TEXT, and psql meta-commands.", topics: ["psql", "Types", "Constraints", "RETURNING"] },
    { step: 2, title: "JSONB & Arrays", description: "Combine relational guarantees with flexible document fields.", topics: ["JSONB", "Operators", "Arrays", "ON CONFLICT"] },
    { step: 3, title: "Advanced SQL", description: "Write CTEs, window functions, and lateral joins.", topics: ["CTEs", "Window funcs", "FILTER clause"] },
    { step: 4, title: "Indexes & Full-Text", description: "Tune queries with EXPLAIN ANALYZE and specialized indexes.", topics: ["B-tree", "GIN", "Partial indexes", "tsvector"] },
    { step: 5, title: "MVCC & Operations", description: "Manage pooling, vacuuming, and safe migrations.", topics: ["MVCC", "Autovacuum", "PgBouncer", "Backups"] },
  ],
  projects: {
    beginner: [
      { title: "Personal Knowledge Base DB", description: "Model notes, tags (array/join), and TIMESTAMPTZ audit columns with upsert queries.", skills: ["TEXT", "TIMESTAMPTZ", "ON CONFLICT"], estimatedTime: "4 hours" },
    ],
    intermediate: [
      { title: "Built-In Full-Text Search", description: "Implement weighted tsvector search with GIN indexing and ranked snippets across tutorial articles.", skills: ["tsvector", "GIN", "Ranking"], estimatedTime: "9 hours" },
    ],
    advanced: [
      { title: "Time-Series Metrics Summary", description: "Partition or index event logs, aggregate rollups with window functions, and tune via EXPLAIN ANALYZE.", skills: ["EXPLAIN ANALYZE", "Window functions", "Partial indexes"], estimatedTime: "14 hours" },
    ],
  },
};
