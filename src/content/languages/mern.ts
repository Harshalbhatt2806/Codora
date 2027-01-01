import type { LanguageContent } from "@/types/content";

export const mernContent: LanguageContent = {
  slug: "mern",
  name: "MERN Stack",
  shortName: "MERN",
  category: "full-stack",
  difficulty: "Intermediate",
  estimatedMinutes: 80,
  badgeColor: "#14b8a6",
  tagline: "Full-stack JavaScript with MongoDB, Express, React, and Node.js.",
  summary:
    "The MERN stack uses JavaScript (or TypeScript) from database documents to API routes to interactive browser UI. MongoDB stores JSON-like documents, Express + Node.js serve REST APIs, and React renders responsive client interfaces.",
  uses: [
    "Single-language full-stack web apps and SaaS dashboards",
    "Rapid startup MVPs built with shared TypeScript types",
    "Social feeds, note workspaces, and content portals",
    "Real-time collaborative apps with WebSocket add-ons",
    "Learning end-to-end CRUD, routing, state, and deployment",
  ],
  theory: [
    {
      title: "1. How the Four Layers Connect",
      content:
        "React collects user input and calls REST endpoints over fetch. Express validates requests and forwards work to service/model modules inside Node.js. MongoDB stores and retrieves BSON documents and returns JSON back to React.",
      keyPoints: [
        "Keep a clear separation: routes -> controllers -> services -> models.",
        "Share request/response TypeScript types across client and server.",
        "Configure CORS strictly for known frontend origins.",
      ],
    },
    {
      title: "2. Security & Validation End-to-End",
      content:
        "Client-side checks improve UX, but backend validation is mandatory. Always validate incoming JSON schemas, sanitize query parameters against operator injection, and store secrets strictly in server environment variables.",
      keyPoints: [
        "Return consistent HTTP status codes and clean error objects.",
        "Never leak stack traces or raw database errors to the browser.",
        "Use HttpOnly, SameSite cookies instead of storing sensitive tokens in localStorage.",
      ],
    },
    {
      title: "3. Pagination, Caching & Deployment",
      content:
        "Always paginate MongoDB queries and add indexes matching filter/sort patterns. Deploy the frontend build behind a CDN and run the Node API cleanly behind health checks and graceful shutdown handlers.",
      keyPoints: [
        "Limit default list page sizes (e.g. 20 items).",
        "Handle loading, empty, and error states gracefully inside React.",
        "Seed sample data with an idempotent script for fast local setup.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Express REST Route with Validation",
      language: "javascript",
      code: `import express from "express";
const router = express.Router();

router.get("/api/tasks", async (req, res, next) => {
  try {
    const limit = Math.min(Number(req.query.limit) || 20, 100);
    const tasks = await Task.find({ archived: false })
      .sort({ createdAt: -1 })
      .limit(limit)
      .select("title status createdAt");
    res.json({ items: tasks });
  } catch (err) {
    next(err);
  }
});

export default router;`,
      explanation:
        "Bounds limit safely, projects only required fields, and delegates failures to centralized Express error middleware via next(err).",
      output: "GET /api/tasks -> { \"items\": [...] }",
    },
    {
      title: "React Data Loader with AbortController",
      language: "tsx",
      code: `import { useEffect, useState } from "react";

export function TaskFeed() {
  const [items, setItems] = useState<{ _id: string; title: string }[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/tasks", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Load failed"))))
      .then((data) => setItems(data.items))
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      });
    return () => controller.abort();
  }, []);

  if (error) return <p>{error}</p>;
  return <ul>{items.map((t) => <li key={t._id}>{t.title}</li>)}</ul>;
}`,
      explanation:
        "AbortController cancels pending requests cleanly if the user navigates away before the API responds.",
      output: "Safely renders live tasks returned by the Express/MongoDB backend.",
    },
  ],
  cheatSheet: [
    { topic: "Stack layers", syntax: "MongoDB -> Express/Node -> React", note: "Unified JS/TS stack" },
    { topic: "Error middleware", syntax: "app.use((err, req, res, next) => ...)", note: "Central JSON errors" },
    { topic: "Bounded query", syntax: "find().limit(20).select(\"title\")", note: "Avoid huge payloads" },
    { topic: "Cancel fetch", syntax: "const ac = new AbortController();", note: "Prevents stale updates" },
    { topic: "Env config", syntax: "process.env.MONGO_URI", note: "Keep out of Git" },
    { topic: "Strict CORS", syntax: "cors({ origin: allowedOrigin })", note: "Avoid open wildcard" },
  ],
  quiz: [
    {
      question: "Why must input validation still run in Express even when React validates forms?",
      options: [
        "React cannot check strings",
        "Anyone can call the API directly bypassing the browser UI",
        "MongoDB ignores React",
        "Express disables JSON otherwise",
      ],
      correctIndex: 1,
      explanation: "Frontend validation improves user experience; backend validation enforces security and integrity.",
    },
    {
      question: "What does AbortController prevent inside React useEffect fetches?",
      options: [
        "Slow MongoDB indexes",
        "Stale state updates or wasted work after a component unmounts",
        "CORS errors",
        "JSON parsing",
      ],
      correctIndex: 1,
      explanation: "Aborting in-flight requests on cleanup keeps navigation crisp and race-free.",
    },
    {
      question: "Why add .select() projections to Express MongoDB queries?",
      options: [
        "To drop unused collections",
        "To send only needed fields, reducing bandwidth and protecting internal attributes",
        "To disable sorting",
        "To format dates",
      ],
      correctIndex: 1,
      explanation: "Projections minimize payload size and prevent leaking sensitive fields.",
    },
    {
      question: "Which Express middleware signature identifies a centralized error handler?",
      options: ["(req, res)", "(err, req, res, next)", "(next, err)", "(app, res)"],
      correctIndex: 1,
      explanation: "Express recognizes error-handling middleware strictly by its four parameters.",
    },
  ],
  interviewQuestions: [
    {
      question: "How do you avoid CORS errors properly between React and Express?",
      answer: "Configure an explicit origin allowlist on the backend (or use a dev proxy locally) instead of allowing wildcard origins with credentials.",
      level: "Beginner",
    },
    {
      question: "How would you structure a medium-sized MERN repo?",
      answer: "Use separate client and server workspaces (plus an optional shared types package), grouping backend files by feature into routes, controllers, services, and models.",
      level: "Intermediate",
    },
    {
      question: "What is NoSQL operator injection and how do you stop it?",
      answer: "If raw request bodies containing keys like $ne or $gt reach find(), attackers can bypass filters. Validate every field strictly with a schema validator before querying.",
      level: "Intermediate",
    },
    {
      question: "How do you scale reads in a growing MERN deployment?",
      answer: "Add ESR-ordered indexes, paginate with cursor-based tokens, cache hot read endpoints, and serve static React assets via CDN.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Frontend & Backend Foundations", description: "Master React state/hooks and Node/Express routing.", topics: ["React hooks", "Express routes", "Async/await"] },
    { step: 2, title: "MongoDB Modeling", description: "Design schemas, validation, and compound indexes.", topics: ["Embed vs ref", "Projections", "Indexes"] },
    { step: 3, title: "Full CRUD Integration", description: "Connect React forms to validated REST APIs.", topics: ["fetch", "AbortController", "Error middleware"] },
    { step: 4, title: "Security & Pagination", description: "Sanitize inputs, configure CORS, and bound queries.", topics: ["Schema validation", "CORS", "Cursor paging"] },
    { step: 5, title: "Containers & Deployment", description: "Run services cleanly with env configs and health checks.", topics: ["Env vars", "Docker Compose", "Tests"] },
  ],
  projects: {
    beginner: [
      { title: "Personal Bookmark Hub", description: "Save, tag, filter, and delete bookmarks end-to-end across React, Express, and MongoDB.", skills: ["CRUD", "fetch", "Indexes"], estimatedTime: "10 hours" },
    ],
    intermediate: [
      { title: "Study Progress Workspace", description: "Track courses, notes, and quiz scores with validated endpoints, pagination, and search.", skills: ["Validation", "Pagination", "React state"], estimatedTime: "16 hours" },
    ],
    advanced: [
      { title: "Team Kanban Board", description: "Build real-time board updates, cursor pagination, optimistic UI, and Dockerized local dev.", skills: ["Architecture", "Optimistic UI", "Compose"], estimatedTime: "24 hours" },
    ],
  },
};
