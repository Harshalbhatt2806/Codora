import type { LanguageContent } from "@/types/content";

export const mongodbContent: LanguageContent = {
  slug: "mongodb",
  name: "MongoDB",
  shortName: "Mongo",
  category: "databases",
  difficulty: "Beginner",
  estimatedMinutes: 55,
  badgeColor: "#15803d",
  tagline: "Flexible document database built around JSON-like records.",
  summary:
    "MongoDB stores data as BSON documents inside collections instead of rigid rows and tables. Nested objects and arrays match application objects naturally, making rapid iteration, content catalogs, and aggregation pipelines effortless.",
  uses: [
    "Content catalogs with varying attributes per item",
    "Event logs, user activity feeds, and telemetry snapshots",
    "Real-time prototypes with evolving document shapes",
    "APIs built around rich nested JSON payloads",
    "Analytics rollups powered by the aggregation pipeline",
  ],
  theory: [
    {
      title: "1. Embedding vs Referencing",
      content:
        "Model data based on how your app reads it. Embed small tightly coupled sub-documents accessed together; reference separate collections when records grow unboundedly or update independently.",
      keyPoints: [
        "Avoid unbounded arrays growing infinitely inside a single document.",
        "Limit individual document size well below the 16 MB BSON cap.",
        "Add JSON Schema validation rules for critical fields.",
      ],
    },
    {
      title: "2. CRUD & Atomic Operators",
      content:
        "Update operators like $set, $inc, $push, and $addToSet modify specific fields atomically without replacing the whole document. Always add projections to return only needed fields.",
      keyPoints: [
        "Never replace a document with raw user input — use explicit $set fields.",
        "Use upsert: true carefully with unique indexes to avoid race duplicates.",
        "Sanitize query operators so user objects cannot inject $ne or $gt.",
      ],
    },
    {
      title: "3. Aggregation Pipeline & Indexes",
      content:
        "Aggregation stages ($match, $group, $sort, $project, $lookup) process documents step-by-step inside the database. Always place $match early so indexes shrink the working set.",
      keyPoints: [
        "Use explain(\"executionStats\") to confirm IXSCAN instead of COLLSCAN.",
        "Follow the ESR rule (Equality, Sort, Range) for compound indexes.",
        "Use TTL indexes to auto-expire temporary logs or tokens.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Aggregation Pipeline Summary",
      language: "javascript",
      code: `db.lessons.aggregate([
  { $match: { published: true } },
  {
    $group: {
      _id: "$category",
      count: { $sum: 1 },
      totalMinutes: { $sum: "$minutes" },
    },
  },
  { $sort: { totalMinutes: -1 } },
]);`,
      explanation:
        "$match filters published lessons first (using an index), $group totals counts and durations per category, and $sort orders the summary.",
      output: "[{ \"_id\": \"backend\", \"count\": 11, \"totalMinutes\": 710 }, ...]",
    },
    {
      title: "Atomic Counter Update",
      language: "javascript",
      code: `db.tutorials.updateOne(
  { slug: "mongodb" },
  {
    $inc: { views: 1 },
    $set: { lastViewedAt: new Date() },
  },
  { upsert: false }
);`,
      explanation:
        "$inc safely increments views even under concurrent requests without reading the document first.",
      output: "{ matchedCount: 1, modifiedCount: 1 }",
    },
  ],
  cheatSheet: [
    { topic: "Find w/ project", syntax: "db.col.find({ active: true }, { title: 1 })", note: "Fetch specific fields" },
    { topic: "Atomic update", syntax: "updateOne({ id }, { $set: { a: 1 }, $inc: { n: 1 } })", note: "Field-level update" },
    { topic: "Compound index", syntax: "db.col.createIndex({ cat: 1, createdAt: -1 })", note: "Follow ESR order" },
    { topic: "TTL expire", syntax: "db.logs.createIndex({ at: 1 }, { expireAfterSeconds: 86400 })", note: "Auto-deletes old docs" },
    { topic: "Unique add", syntax: "{ $addToSet: { tags: \"nosql\" } }", note: "Prevents duplicate entries" },
    { topic: "Stats check", syntax: "db.col.find(...).explain(\"executionStats\")", note: "Verify IXSCAN" },
  ],
  quiz: [
    {
      question: "When should you reference a separate collection instead of embedding documents?",
      options: [
        "When data is tiny and never changes",
        "When the child list can grow unboundedly or is queried/updated independently",
        "When documents only have two fields",
        "Never — always embed everything",
      ],
      correctIndex: 1,
      explanation: "Referencing prevents bloating documents past size limits and simplifies independent updates.",
    },
    {
      question: "Why should $match usually appear at the start of an aggregation pipeline?",
      options: [
        "MongoDB requires it first syntactically",
        "It shrinks documents early and allows MongoDB to use indexes",
        "It formats JSON dates",
        "It sorts alphabetically",
      ],
      correctIndex: 1,
      explanation: "Filtering early reduces memory and CPU work for all downstream stages.",
    },
    {
      question: "What does the ESR guideline stand for in compound indexing?",
      options: [
        "Encode, Store, Read",
        "Equality, Sort, Range",
        "Execute, Scan, Return",
        "Entity, Schema, Relation",
      ],
      correctIndex: 1,
      explanation: "Ordering index keys Equality -> Sort -> Range minimizes scanned keys and in-memory sorting.",
    },
    {
      question: "What does $addToSet do when updating an array field?",
      options: [
        "Replaces the array completely",
        "Appends the value only if it is not already present",
        "Deletes duplicates across all documents",
        "Sorts the array descending",
      ],
      correctIndex: 1,
      explanation: "$addToSet treats the array like a set for idempotent tag or list updates.",
    },
  ],
  interviewQuestions: [
    {
      question: "Explain BSON vs JSON.",
      answer: "BSON (Binary JSON) adds richer native types such as ObjectId, Date, Decimal128, and Binary data while supporting fast traversal and compact binary encoding.",
      level: "Beginner",
    },
    {
      question: "What is the risk of an unbounded embedded array?",
      answer: "Documents have a 16 MB limit, and continually growing arrays cause expensive document moves, index updates, and large network reads.",
      level: "Intermediate",
    },
    {
      question: "What is a COLLSCAN vs IXSCAN in explain output?",
      answer: "COLLSCAN scans every document in the collection (slow on large datasets). IXSCAN uses an index to jump directly to matching entries.",
      level: "Intermediate",
    },
    {
      question: "Does MongoDB support multi-document ACID transactions?",
      answer: "Yes, on replica sets and sharded clusters, though single-document atomic writes are faster and preferred through good schema modeling.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Documents & CRUD", description: "Work with collections, ObjectIds, filters, and projections.", topics: ["find", "insertOne", "updateOne", "Operators"] },
    { step: 2, title: "Schema Design", description: "Balance embedding and referencing for real access patterns.", topics: ["Embed vs ref", "Schema validation", "16 MB rule"] },
    { step: 3, title: "Aggregation Pipeline", description: "Summarize and reshape collections cleanly.", topics: ["$match", "$group", "$sort", "$lookup"] },
    { step: 4, title: "Indexing & Explain", description: "Tune queries using ESR compound and TTL indexes.", topics: ["ESR", "IXSCAN", "TTL index"] },
    { step: 5, title: "Safety & Scaling", description: "Prevent query injection and plan replica sets.", topics: ["Sanitization", "Transactions", "Backups"] },
  ],
  projects: {
    beginner: [
      { title: "Product Catalog Collection", description: "Model varied product specs using documents, projections, and text search.", skills: ["CRUD", "Projections", "Validation"], estimatedTime: "4 hours" },
    ],
    intermediate: [
      { title: "Analytics Aggregation Suite", description: "Build multi-stage pipelines summarizing monthly activity, tags, and durations.", skills: ["$match", "$group", "$sort"], estimatedTime: "8 hours" },
    ],
    advanced: [
      { title: "TTL Event Logger & Tuning", description: "Store rotating logs with TTL auto-expiry and benchmark compound indexes using explain stats.", skills: ["ESR", "TTL", "explain"], estimatedTime: "12 hours" },
    ],
  },
};
