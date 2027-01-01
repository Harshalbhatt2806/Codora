import type { LanguageContent } from "@/types/content";

export const nodejsContent: LanguageContent = {
  slug: "nodejs",
  name: "Node.js",
  shortName: "Node",
  category: "backend",
  difficulty: "Intermediate",
  estimatedMinutes: 65,
  badgeColor: "#16a34a",
  tagline: "Run JavaScript on the server to power fast APIs and tools.",
  summary:
    "Node.js is a server-side runtime that executes JavaScript outside the browser using an event-driven, non-blocking I/O model. It lets developers build REST APIs, real-time services, command-line tools, and build pipelines with one shared language.",
  uses: [
    "Building scalable REST and JSON API servers",
    "Handling real-time chat, notifications, and live collaboration",
    "Writing command-line automation scripts and developer tools",
    "Streaming files, logs, and media efficiently",
    "Sharing validation logic and types between frontend and backend",
  ],
  theory: [
    {
      title: "1. Non-Blocking Event-Driven I/O",
      content:
        "Instead of dedicating a heavy thread to every waiting request, Node.js delegates disk and network work to the operating system and resumes callbacks once results arrive. This keeps throughput high for I/O-heavy workloads.",
      keyPoints: [
        "Avoid heavy synchronous loops or fs.*Sync calls inside request handlers.",
        "Prefer async/await with promises (node:fs/promises) for clean file work.",
        "Offload CPU-heavy tasks to worker threads or separate jobs.",
      ],
    },
    {
      title: "2. Built-In Modules & HTTP Servers",
      content:
        "Node ships with standard modules prefixed by node: such as node:http, node:path, node:fs/promises, and node:crypto. Understanding the core HTTP request/response cycle makes every web framework easier to learn.",
      keyPoints: [
        "Always validate and sanitize incoming request bodies and query params.",
        "Use path.join() instead of concatenating file paths manually.",
        "Store secrets in environment variables (process.env), never in source code.",
      ],
    },
    {
      title: "3. Middleware & Error Handling",
      content:
        "Middleware functions inspect requests, add logging or authentication checks, and forward control to route handlers. Centralized error handling keeps API responses consistent and hides internal stack traces from clients.",
      keyPoints: [
        "Return clear HTTP status codes (200, 201, 400, 401, 404, 500).",
        "Handle graceful shutdown on SIGINT and SIGTERM signals.",
        "Log structured JSON messages for easier debugging.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Minimal JSON HTTP API Server",
      language: "javascript",
      code: `import http from "node:http";

const server = http.createServer((req, res) => {
  if (req.url === "/api/health" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", uptime: Math.floor(process.uptime()) }));
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Route not found" }));
});

const PORT = Number(process.env.PORT) || 4000;
server.listen(PORT, () => {
  console.log(\`Server running at http://localhost:\${PORT}\`);
});`,
      explanation:
        "Using only the built-in node:http module, this server answers health checks with JSON and returns a clean 404 for unknown routes.",
      output: "GET /api/health -> { \"status\": \"ok\", \"uptime\": 12 }",
    },
    {
      title: "Reading a File Safely with Promises",
      language: "javascript",
      code: `import { readFile } from "node:fs/promises";
import path from "node:path";

async function loadNotes(fileName) {
  const safePath = path.join(process.cwd(), "data", path.basename(fileName));
  const raw = await readFile(safePath, "utf8");
  return JSON.parse(raw);
}`,
      explanation:
        "path.basename() strips directory traversal sequences like ../, keeping file reads safely inside the data folder.",
      output: "Returns parsed JSON contents from the requested file.",
    },
  ],
  cheatSheet: [
    { topic: "Import core module", syntax: "import fs from \"node:fs/promises\";", note: "Modern ES module style" },
    { topic: "Read env var", syntax: "const port = process.env.PORT ?? 3000;", note: "Keep config outside code" },
    { topic: "Safe path join", syntax: "path.join(dir, \"file.json\")", note: "Cross-platform paths" },
    { topic: "Read file", syntax: "await readFile(path, \"utf8\")", note: "Non-blocking text read" },
    { topic: "JSON response", syntax: "res.writeHead(200, { \"Content-Type\": \"application/json\" });", note: "Set proper headers" },
    { topic: "Run script", syntax: "node --watch server.js", note: "Auto-restarts on file edits" },
  ],
  quiz: [
    {
      question: "Why does Node.js perform well on I/O-heavy APIs?",
      options: [
        "It spawns one OS thread per byte",
        "It uses non-blocking, event-driven I/O on a single main loop",
        "It disables TCP connections",
        "It compiles HTML directly",
      ],
      correctIndex: 1,
      explanation: "Non-blocking I/O lets Node serve many concurrent network requests without stalling while waiting for responses.",
    },
    {
      question: "Which built-in function prevents mismatched slashes across Windows and Linux paths?",
      options: ["str.concat()", "path.join()", "url.trim()", "os.split()"],
      correctIndex: 1,
      explanation: "path.join() normalizes separators for the current operating system automatically.",
    },
    {
      question: "Where should API keys and database URLs be stored?",
      options: [
        "Hardcoded inside server.js",
        "Inside public frontend files",
        "In environment variables excluded from version control",
        "Inside CSS variables",
      ],
      correctIndex: 2,
      explanation: "Environment variables keep sensitive credentials out of source code and repositories.",
    },
    {
      question: "Which HTTP status code best indicates a newly created resource?",
      options: ["200", "201", "304", "404"],
      correctIndex: 1,
      explanation: "201 Created signals that a POST request succeeded and produced a new resource.",
    },
  ],
  interviewQuestions: [
    {
      question: "Explain the difference between CommonJS and ES Modules in Node.js.",
      answer: "CommonJS uses require() and module.exports and loads synchronously. ES Modules use import/export syntax, match browser JavaScript standards, and support static analysis and top-level await.",
      level: "Beginner",
    },
    {
      question: "What happens if an event handler blocks the event loop?",
      answer: "Because one JavaScript thread handles incoming events, a long synchronous computation stalls all other requests until it finishes. Move heavy work to worker threads or queues.",
      level: "Intermediate",
    },
    {
      question: "How do streams help when serving large files?",
      answer: "Streams read and send small chunks progressively instead of buffering the entire file in memory, dramatically lowering RAM usage and improving time-to-first-byte.",
      level: "Intermediate",
    },
    {
      question: "What is the purpose of graceful shutdown in a Node service?",
      answer: "On SIGTERM/SIGINT, the server stops accepting new connections, finishes in-flight requests, closes database pools cleanly, and exits with status 0 to avoid dropped traffic during deployments.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Runtime & Modules", description: "Learn ES modules, npm scripts, env vars, and core modules.", topics: ["ESM", "node:path", "node:fs", "process.env"] },
    { step: 2, title: "HTTP & REST APIs", description: "Handle routes, headers, JSON bodies, and status codes.", topics: ["Methods", "Routing", "Validation", "Middleware"] },
    { step: 3, title: "Databases & Persistence", description: "Connect SQL or document databases using parameterized queries.", topics: ["Pools", "Migrations", "Transactions"] },
    { step: 4, title: "Security & Reliability", description: "Protect endpoints and handle failures cleanly.", topics: ["Rate limiting", "CORS", "Error middleware", "Logging"] },
    { step: 5, title: "Streams & Deployment", description: "Scale memory usage and prepare services for production.", topics: ["Streams", "Workers", "Graceful shutdown"] },
  ],
  projects: {
    beginner: [
      { title: "CLI File Organizer", description: "Sort downloaded files into extension folders automatically with dry-run mode.", skills: ["node:fs/promises", "node:path", "CLI args"], estimatedTime: "4 hours" },
    ],
    intermediate: [
      { title: "Notes REST API", description: "Create CRUD endpoints with input validation, JSON storage, and consistent error responses.", skills: ["HTTP", "Validation", "Error handling"], estimatedTime: "9 hours" },
    ],
    advanced: [
      { title: "Log Stream Processor", description: "Tail large log files using streams, aggregate error counts, and expose a live summary endpoint.", skills: ["Streams", "Events", "Graceful shutdown"], estimatedTime: "14 hours" },
    ],
  },
};
