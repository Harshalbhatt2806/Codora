import type { LanguageContent } from "@/types/content";

export const laravelContent: LanguageContent = {
  slug: "laravel",
  name: "Laravel",
  shortName: "LV",
  category: "backend",
  difficulty: "Intermediate",
  estimatedMinutes: 70,
  badgeColor: "#ef4444",
  tagline: "Elegant PHP framework crafted for productive full-stack backends.",
  summary:
    "Laravel offers expressive routing, the Eloquent ORM, Blade templates, migrations, validation, queues, and Artisan CLI tooling. It lets developers build clean web apps and JSON APIs with consistent conventions.",
  uses: [
    "Full-stack web applications with Blade templates and clean routing",
    "REST API backends feeding frontend SPAs and mobile apps",
    "Multi-tenant dashboards, portals, and workflow tools",
    "Background email, report, and webhook processing with queues",
    "Rapid MVP builds backed by expressive migrations and seeders",
  ],
  theory: [
    {
      title: "1. Routing, Controllers & Form Requests",
      content:
        "Routes map URLs and HTTP methods cleanly to controller actions. Extracting validation rules into Form Request classes keeps controllers short and readable.",
      keyPoints: [
        "Use route model binding to fetch records automatically or return 404.",
        "Group related endpoints with prefixes and middleware.",
        "Return API Resource classes to control JSON output shapes.",
      ],
    },
    {
      title: "2. Eloquent ORM & Migrations",
      content:
        "Eloquent maps tables to readable PHP models with expressive relationships (hasMany, belongsTo, belongsToMany). Migrations keep schema history reproducible across every environment.",
      keyPoints: [
        "Protect models with explicit $fillable arrays.",
        "Eager-load relations using with() to eliminate N+1 queries.",
        "Use database transactions (DB::transaction) for multi-table updates.",
      ],
    },
    {
      title: "3. Middleware, Queues & Artisan",
      content:
        "Middleware filters requests for authentication, throttling, and CORS headers. Queues move slow work like exports or mail sending out of the HTTP response cycle.",
      keyPoints: [
        "Use php artisan route:list to inspect every registered endpoint.",
        "Read env values inside config/ files rather than directly in app code.",
        "Write concise feature tests with built-in HTTP test helpers.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "API Route with Eager Loading",
      language: "php",
      code: `<?php
use App\\Models\\Course;
use Illuminate\\Support\\Facades\\Route;

Route::get("/courses", function () {
    return Course::query()
        ->with("category:id,name")
        ->where("is_published", true)
        ->latest()
        ->paginate(12);
});`,
      explanation:
        "with() eager-loads category names in one extra query instead of one query per course, while paginate() keeps responses bounded.",
      output: "Returns a paginated JSON response containing courses and nested category info.",
    },
    {
      title: "Validated Controller Store Action",
      language: "php",
      code: `<?php
namespace App\\Http\\Controllers;

use App\\Models\\Note;
use Illuminate\\Http\\Request;

class NoteController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            "title" => ["required", "string", "max:140"],
            "body" => ["required", "string"],
        ]);

        $note = Note::create($validated);
        return response()->json($note, 201);
    }
}`,
      explanation:
        "validate() automatically rejects invalid input with structured 422 errors, returning only validated fields for safe mass assignment.",
      output: "Creates a note and returns HTTP 201 with the saved JSON record.",
    },
  ],
  cheatSheet: [
    { topic: "Make model+mig", syntax: "php artisan make:model Course -mc", note: "Model, migration & controller" },
    { topic: "Run migrations", syntax: "php artisan migrate", note: "Applies pending schemas" },
    { topic: "Eager load", syntax: "Post::with(\"author\")->get()", note: "Prevents N+1 queries" },
    { topic: "Inspect routes", syntax: "php artisan route:list", note: "Shows all endpoints" },
    { topic: "Blade escape", syntax: "{{ $title }}", note: "Auto-escaped output" },
    { topic: "Start dev server", syntax: "php artisan serve", note: "Runs local server" },
  ],
  quiz: [
    {
      question: "What does the $fillable property protect against in Eloquent?",
      options: ["XSS attacks", "Mass assignment vulnerabilities", "Slow queries", "CSS conflicts"],
      correctIndex: 1,
      explanation: "$fillable explicitly lists which columns may be filled via create() or update() arrays.",
    },
    {
      question: "How do you avoid N+1 queries when fetching related Eloquent models?",
      options: ["Use all()", "Eager-load relations with ->with(...)", "Disable caching", "Use raw echo"],
      correctIndex: 1,
      explanation: "Eager loading fetches related rows in batched queries rather than inside loops.",
    },
    {
      question: "Why should env() be called only inside config/ files?",
      options: [
        "env() only reads numbers",
        "When config is cached in production, env() returns null outside config files",
        "It breaks Artisan commands",
        "It disables migrations",
      ],
      correctIndex: 1,
      explanation: "Running config:cache freezes values from config/ files and skips .env loading on subsequent requests.",
    },
    {
      question: "Which tool runs code generators, migrations, and queue workers in Laravel?",
      options: ["Composer", "Artisan", "NPM", "Nginx"],
      correctIndex: 1,
      explanation: "Artisan is Laravel's built-in command-line interface.",
    },
  ],
  interviewQuestions: [
    {
      question: "Explain Laravel's Service Container.",
      answer: "The Service Container manages class dependencies and performs automatic dependency injection across controllers, jobs, and services, making components flexible and testable.",
      level: "Intermediate",
    },
    {
      question: "What is the purpose of API Resources?",
      answer: "API Resources transform Eloquent models into consistent JSON structures, hiding internal columns and keeping API contracts stable even if database columns change.",
      level: "Beginner",
    },
    {
      question: "When should you dispatch a job to a Queue?",
      answer: "Move slow or external tasks like sending emails, resizing images, or generating exports to queues so web requests return quickly and failed jobs can retry automatically.",
      level: "Intermediate",
    },
    {
      question: "How does route model binding simplify controllers?",
      answer: "Type-hinting a model parameter matching a route segment tells Laravel to fetch the record automatically or return a clean 404 response if it does not exist.",
      level: "Beginner",
    },
  ],
  roadmap: [
    { step: 1, title: "Routes, Blade & Artisan", description: "Build pages and inspect routes with Artisan CLI.", topics: ["Routing", "Blade", "Controllers", "Artisan"] },
    { step: 2, title: "Migrations & Eloquent", description: "Model relationships cleanly and prevent N+1 queries.", topics: ["Migrations", "Relationships", "with()", "Seeders"] },
    { step: 3, title: "Validation & APIs", description: "Return consistent validated JSON endpoints.", topics: ["FormRequest", "API Resources", "Pagination"] },
    { step: 4, title: "Middleware & Queues", description: "Add throttling, policies, and async background jobs.", topics: ["Middleware", "Jobs/Queues", "Policies"] },
    { step: 5, title: "Testing & Deploy", description: "Verify endpoints and optimize config caching.", topics: ["Feature tests", "Config cache", "Transactions"] },
  ],
  projects: {
    beginner: [
      { title: "Reading List Manager", description: "Create a CRUD app with Blade views, migrations, status filters, and validation.", skills: ["Blade", "Eloquent", "Validation"], estimatedTime: "7 hours" },
    ],
    intermediate: [
      { title: "Resource Catalog API", description: "Build a paginated REST API with Form Requests, API Resources, and eager-loaded tags.", skills: ["API Resources", "with()", "Filtering"], estimatedTime: "12 hours" },
    ],
    advanced: [
      { title: "Queued Report Generator", description: "Accept CSV export jobs, process them asynchronously with status tracking, and write feature tests.", skills: ["Queues", "Transactions", "Feature tests"], estimatedTime: "18 hours" },
    ],
  },
};
