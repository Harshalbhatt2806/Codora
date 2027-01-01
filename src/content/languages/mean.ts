import type { LanguageContent } from "@/types/content";

export const meanContent: LanguageContent = {
  slug: "mean",
  name: "MEAN Stack",
  shortName: "MEAN",
  category: "full-stack",
  difficulty: "Intermediate",
  estimatedMinutes: 80,
  badgeColor: "#dc2626",
  tagline: "Structured TypeScript full-stack: MongoDB, Express, Angular, and Node.js.",
  summary:
    "The MEAN stack pairs Angular's opinionated TypeScript architecture with Node.js, Express, and MongoDB. Consistent conventions, dependency injection, reactive forms, and shared JSON models make it well suited for organized team applications.",
  uses: [
    "Structured enterprise web apps and admin portals",
    "Complex multi-form workflows backed by flexible documents",
    "Long-lived projects valuing standardized Angular architecture",
    "Internal analytics and ticketing dashboards",
    "Shared TypeScript interfaces across API and UI layers",
  ],
  theory: [
    {
      title: "1. End-to-End TypeScript Contracts",
      content:
        "Define interfaces once for resources (like Course or Ticket) so Angular HttpClient services, reactive forms, and Express controllers agree on every field name and type.",
      keyPoints: [
        "Place typed API calls inside injectable Angular services.",
        "Use Angular signals or the async pipe to keep templates clean.",
        "Keep Express handlers thin by delegating to service modules.",
      ],
    },
    {
      title: "2. Reactive Streams Meet REST APIs",
      content:
        "Angular pairs seamlessly with Express search endpoints: debounceTime waits for typing pauses and switchMap cancels stale HTTP requests before querying MongoDB.",
      keyPoints: [
        "Add HTTP interceptors for centralized logging and error mapping.",
        "Validate request payloads strictly inside Express before DB calls.",
        "Use MongoDB projections and indexes on every searchable field.",
      ],
    },
    {
      title: "3. Clean Proxy & Deployment Setup",
      content:
        "Use a dev proxy config (proxy.conf.json) during local development so /api calls flow seamlessly to Express without loose CORS settings. Build Angular statically and serve it cleanly alongside the API.",
      keyPoints: [
        "Separate dev and production API base URLs via environment configs.",
        "Never bundle server secrets into Angular environment files.",
        "Return structured JSON validation errors mapped back to form controls.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Typed Angular HttpClient Service",
      language: "typescript",
      code: `import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable } from "rxjs";

export interface Ticket {
  _id: string;
  title: string;
  status: "open" | "closed";
}

@Injectable({ providedIn: "root" })
export class TicketService {
  private http = inject(HttpClient);

  list(status?: string): Observable<{ items: Ticket[] }> {
    const query = status ? \`?status=\${encodeURIComponent(status)}\` : "";
    return this.http.get<{ items: Ticket[] }>(\`/api/tickets\${query}\`);
  }
}`,
      explanation:
        "inject(HttpClient) keeps the service clean, while typed generics catch field mismatches immediately at compile time.",
      output: "Returns a typed Observable emitting ticket lists from Express/MongoDB.",
    },
    {
      title: "Matching Express Controller with Filtering",
      language: "typescript",
      code: `import type { Request, Response, NextFunction } from "express";

export async function listTickets(req: Request, res: Response, next: NextFunction) {
  try {
    const allowed = new Set(["open", "closed"]);
    const rawStatus = typeof req.query.status === "string" ? req.query.status : "";
    const filter = allowed.has(rawStatus) ? { status: rawStatus } : {};

    const items = await TicketModel.find(filter)
      .sort({ createdAt: -1 })
      .limit(25)
      .select("title status");

    res.json({ items });
  } catch (err) {
    next(err);
  }
}`,
      explanation:
        "Whitelisting allowed status strings prevents untrusted query parameters from altering the MongoDB filter object.",
      output: "Returns filtered ticket summaries matching the Angular service contract.",
    },
  ],
  cheatSheet: [
    { topic: "Stack layers", syntax: "MongoDB -> Express/Node -> Angular", note: "TypeScript end-to-end" },
    { topic: "Typed GET", syntax: "this.http.get<Dto[]>('/api/items')", note: "Compile-time safety" },
    { topic: "Cancel stale", syntax: "debounceTime(250), switchMap(...)", note: "Smart live search" },
    { topic: "Dev proxy", syntax: "ng serve --proxy-config proxy.conf.json", note: "Clean local /api routing" },
    { topic: "Safe filter", syntax: "allowed.has(raw) ? { status: raw } : {}", note: "Prevents query injection" },
    { topic: "Interceptor", syntax: "HttpInterceptorFn", note: "Central headers/errors" },
  ],
  quiz: [
    {
      question: "Why whitelist query parameter values inside Express before passing them to MongoDB?",
      options: [
        "To sort alphabetically",
        "To prevent NoSQL injection and unexpected query operators",
        "To speed up CSS",
        "To satisfy Angular templates",
      ],
      correctIndex: 1,
      explanation: "Strict allowlists guarantee only valid primitive values enter database filter objects.",
    },
    {
      question: "Which RxJS operator cancels previous HTTP searches when new text is typed?",
      options: ["mergeMap", "switchMap", "concat", "tap"],
      correctIndex: 1,
      explanation: "switchMap unsubscribes from the prior Observable so outdated responses never overwrite fresh ones.",
    },
    {
      question: "Where should server-side secrets (like MongoDB connection URIs) live?",
      options: [
        "Angular environment.ts",
        "Express server environment variables excluded from Git",
        "index.html",
        "README.md",
      ],
      correctIndex: 1,
      explanation: "Everything in Angular builds ships directly to users' browsers and is publicly inspectable.",
    },
    {
      question: "How does proxy.conf.json help during local MEAN development?",
      options: [
        "Compiles MongoDB",
        "Forwards /api requests seamlessly to the local Express port without wide CORS rules",
        "Replaces TypeScript",
        "Caches images permanently",
      ],
      correctIndex: 1,
      explanation: "Same-origin proxying keeps development aligned with production reverse-proxy setups.",
    },
  ],
  interviewQuestions: [
    {
      question: "When would a team pick MEAN over MERN?",
      answer: "Teams that prefer Angular's built-in routing, reactive forms, DI, strict TypeScript conventions, and standardized folder layouts often favor MEAN for larger enterprise portals.",
      level: "Beginner",
    },
    {
      question: "How do Angular HTTP interceptors streamline API communication?",
      answer: "Interceptors centrally attach headers, measure request timings, handle global error notifications, or redirect cleanly on 401 responses without duplicating logic in every service.",
      level: "Intermediate",
    },
    {
      question: "How do you validate shared DTOs across Angular and Express?",
      answer: "Share TypeScript interfaces for compile-time safety and validate runtime payloads with schema libraries in Express while mirroring constraints inside Angular Reactive Forms.",
      level: "Intermediate",
    },
    {
      question: "How do you keep MongoDB document updates safe under concurrent edits?",
      answer: "Use atomic operators ($set, $inc), explicit optimistic version checks (__v or updatedAt filters), and bounded projections.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Angular & Express Setup", description: "Scaffold Angular standalone app, Express TS API, and proxy.", topics: ["Standalone", "Express TS", "proxy.conf.json"] },
    { step: 2, title: "Shared Models & MongoDB", description: "Create typed interfaces and validated Mongo schemas.", topics: ["Interfaces", "Indexes", "Projections"] },
    { step: 3, title: "Services & Reactive Forms", description: "Connect HttpClient services and validated multi-field forms.", topics: ["HttpClient", "ReactiveForms", "Validation"] },
    { step: 4, title: "RxJS Search & Interceptors", description: "Add debounced search, cancellation, and central errors.", topics: ["switchMap", "Interceptors", "Signals"] },
    { step: 5, title: "Testing & Containers", description: "Test services/endpoints and run locally with Compose.", topics: ["Unit tests", "API tests", "Docker"] },
  ],
  projects: {
    beginner: [
      { title: "Directory & Contact Portal", description: "Display searchable records across Angular cards backed by validated Express/Mongo endpoints.", skills: ["HttpClient", "Express", "CRUD"], estimatedTime: "10 hours" },
    ],
    intermediate: [
      { title: "Issue Tracker Application", description: "Add reactive forms, status filters, debounced RxJS search, and centralized error interceptors.", skills: ["Reactive Forms", "RxJS", "Interceptors"], estimatedTime: "16 hours" },
    ],
    advanced: [
      { title: "Operations Dashboard Suite", description: "Build lazy-loaded modules, aggregation charts, optimistic edits, and Docker Compose orchestration.", skills: ["Aggregations", "Lazy routes", "Compose"], estimatedTime: "24 hours" },
    ],
  },
};
