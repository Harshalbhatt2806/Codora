import type { LanguageContent } from "@/types/content";

export const djangoReactContent: LanguageContent = {
  slug: "django-react",
  name: "Django + React",
  shortName: "DJ+R",
  category: "full-stack",
  difficulty: "Intermediate",
  estimatedMinutes: 80,
  badgeColor: "#4f46e5",
  tagline: "Pair Django's solid backend & ORM with React's interactive UI.",
  summary:
    "Combining Django and React gives you the best of both ecosystems: Django's secure relational ORM, migrations, admin panel, and Python tooling alongside React's snappy component-driven frontend experience.",
  uses: [
    "Data-rich SaaS dashboards backed by PostgreSQL and Python APIs",
    "Content platforms pairing Django admin with custom React UIs",
    "Analytical tools exposing Python data processing over REST",
    "Scalable web apps needing strict relational integrity",
    "Teams splitting backend Python and frontend TypeScript clearly",
  ],
  theory: [
    {
      title: "1. Decoupled API + SPA Architecture",
      content:
        "Django serves versioned JSON endpoints (such as /api/v1/courses/) backed by serializers, pagination, and strict query optimization. React consumes those endpoints, manages client UX states, and updates views smoothly.",
      keyPoints: [
        "Use Django's built-in admin for instant internal content management.",
        "Always serialize explicit fields — never dump raw model dictionaries.",
        "Keep CORS origins strict and handle CSRF cleanly if using cookie sessions.",
      ],
    },
    {
      title: "2. Aligning Schemas & Error Payloads",
      content:
        "Standardize JSON error shapes (field-level messages on HTTP 400) so React forms can display server errors cleanly right underneath the matching input field.",
      keyPoints: [
        "Use select_related / prefetch_related on nested API serializers.",
        "Paginate every collection endpoint so responses stay predictable.",
        "Generate or mirror TypeScript interfaces from serializer fields.",
      ],
    },
    {
      title: "3. Serving & Production Cohesion",
      content:
        "Deploy React as static assets on a CDN or behind a reverse proxy routing /api/* to Django. Keep all secrets (SECRET_KEY, DATABASE_URL) strictly in server environment variables.",
      keyPoints: [
        "Use DEBUG=False and explicit ALLOWED_HOSTS in production.",
        "Cache read-heavy catalog endpoints safely with ETags or TTL.",
        "Keep local startup simple with a Compose file or clear README scripts.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Django JSON API Endpoint with Validation",
      language: "python",
      code: `import json
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from .models import StudyNote

@require_http_methods(["GET", "POST"])
def notes_endpoint(request):
    if request.method == "GET":
        rows = list(StudyNote.objects.order_by("-created_at").values("id", "title", "body")[:50])
        return JsonResponse({"items": rows})

    try:
        payload = json.loads(request.body or "{}")
    except json.JSONDecodeError:
        return JsonResponse({"error": "Invalid JSON"}, status=400)

    title = str(payload.get("title", "")).strip()
    if not title:
        return JsonResponse({"error": "Title is required"}, status=400)

    note = StudyNote.objects.create(title=title, body=str(payload.get("body", "")).strip())
    return JsonResponse({"id": note.id, "title": note.title, "body": note.body}, status=201)`,
      explanation:
        "Restricts allowed HTTP methods, validates JSON and required fields cleanly, and caps GET rows to keep payloads bounded.",
      output: "GET returns latest 50 notes; POST validates and returns HTTP 201.",
    },
    {
      title: "React Form Submitting to Django API",
      language: "tsx",
      code: `import { useState, type FormEvent } from "react";

export function AddNoteForm({ onAdded }: { onAdded: () => void }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/notes/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Could not save note.");
      return;
    }
    setTitle("");
    onAdded();
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Note title" />
      <button type="submit">Save</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}`,
      explanation:
        "Handles non-OK HTTP responses gracefully by reading the server's structured error field and displaying it accessibly with role=\"alert\".",
      output: "Submits validated notes to Django and refreshes the parent list on success.",
    },
  ],
  cheatSheet: [
    { topic: "Stack split", syntax: "Django API (/api/*) + React SPA", note: "Clear separation" },
    { topic: "Avoid N+1", syntax: "select_related() / prefetch_related()", note: "Fast nested serializers" },
    { topic: "Method guard", syntax: "@require_http_methods([\"GET\", \"POST\"])", note: "Strict endpoint verbs" },
    { topic: "Cookie safety", syntax: "SameSite=Lax; HttpOnly; Secure", note: "Protects sessions" },
    { topic: "Prod flags", syntax: "DEBUG=False; ALLOWED_HOSTS=[...]", note: "Mandatory hardening" },
    { topic: "Error UX", syntax: "role=\"alert\" for API messages", note: "Accessible feedback" },
  ],
  quiz: [
    {
      question: "What makes Django's built-in admin valuable even when the public UI is React?",
      options: [
        "It compiles TypeScript",
        "It gives content editors an instant, secure interface for managing database records",
        "It replaces CSS",
        "It removes migrations",
      ],
      correctIndex: 1,
      explanation: "Django Admin saves weeks of building repetitive internal CRUD screens.",
    },
    {
      question: "Why should collection endpoints in Django always paginate results?",
      options: [
        "React cannot render arrays",
        "Unbounded queries waste RAM, bandwidth, and slow down both server and browser",
        "PostgreSQL requires it",
        "Pagination skips authentication",
      ],
      correctIndex: 1,
      explanation: "Bounded page sizes keep latency consistent as tables grow from dozens to millions of rows.",
    },
    {
      question: "If using session cookies across a decoupled React frontend and Django API, what must you handle carefully?",
      options: [
        "Font sizes",
        "CORS credentials, SameSite/Secure flags, and CSRF tokens",
        "CSS grid columns",
        "Image alt text",
      ],
      correctIndex: 1,
      explanation: "Cookie-based auth needs aligned origin rules and CSRF headers on state-changing requests.",
    },
    {
      question: "What happens if React uses hardcoded mock data URLs in production?",
      options: [
        "It auto-discovers Django",
        "API calls break; configure relative /api paths or environment-driven base URLs",
        "Django disables DEBUG",
        "Nothing happens",
      ],
      correctIndex: 1,
      explanation: "Environment-configured API base URLs keep local, staging, and production clean.",
    },
  ],
  interviewQuestions: [
    {
      question: "How do you prevent N+1 queries when returning nested objects to React?",
      answer: "Use select_related() for ForeignKey/OneToOne fields and prefetch_related() for ManyToMany/reverse relations in the queryset before serializing.",
      level: "Intermediate",
    },
    {
      question: "Compare cookie sessions vs stateless tokens for Django + React.",
      answer: "HttpOnly session cookies resist JavaScript XSS theft cleanly when frontend and API share a domain/site. Stateless short-lived tokens suit multi-domain APIs or mobile clients when paired carefully with rotation.",
      level: "Intermediate",
    },
    {
      question: "How do you keep TypeScript types synced with Django serializers?",
      answer: "Document responses with OpenAPI schemas generated from Django and auto-generate TypeScript client types during build checks.",
      level: "Advanced",
    },
    {
      question: "What are the advantages of serving React separately on a CDN while hosting Django on an app server?",
      answer: "CDNs deliver static JS/CSS assets globally with near-zero latency while Django scales independently purely for dynamic API and database traffic.",
      level: "Beginner",
    },
  ],
  roadmap: [
    { step: 1, title: "Django Models & Admin", description: "Model relational tables, run migrations, and populate via admin.", topics: ["Models", "Migrations", "Admin", "Relationships"] },
    { step: 2, title: "REST API Layer", description: "Build paginated, validated JSON endpoints.", topics: ["Serializers", "Pagination", "select_related", "Errors"] },
    { step: 3, title: "React Consumer UI", description: "Fetch API data cleanly with loading, empty, and alert states.", topics: ["fetch", "Forms", "AbortController", "State"] },
    { step: 4, title: "CORS, CSRF & Types", description: "Connect origins safely and share API contracts.", topics: ["CORS", "CSRF", "Cookies", "OpenAPI types"] },
    { step: 5, title: "Testing & Deploy", description: "Test API + UI flows and harden production settings.", topics: ["API tests", "DEBUG=False", "Reverse proxy"] },
  ],
  projects: {
    beginner: [
      { title: "Study Notes Full-Stack App", description: "Manage categorized notes in Django Admin & REST API with a sleek React viewer.", skills: ["Django ORM", "React forms", "Validation"], estimatedTime: "11 hours" },
    ],
    intermediate: [
      { title: "Snippet Library Portal", description: "Add full search, pagination, tag filters, and structured server error display in React.", skills: ["Pagination", "select_related", "Filtering"], estimatedTime: "17 hours" },
    ],
    advanced: [
      { title: "Analytics Course Hub", description: "Aggregate progress reports in Python/SQL and render interactive React dashboards with OpenAPI-typed clients.", skills: ["SQL aggregation", "OpenAPI types", "Deploy"], estimatedTime: "24 hours" },
    ],
  },
};
