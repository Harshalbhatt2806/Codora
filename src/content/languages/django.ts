import type { LanguageContent } from "@/types/content";

export const djangoContent: LanguageContent = {
  slug: "django",
  name: "Django",
  shortName: "DJ",
  category: "backend",
  difficulty: "Intermediate",
  estimatedMinutes: 70,
  badgeColor: "#0f766e",
  tagline: "Batteries-included Python web framework built for clarity and speed.",
  summary:
    "Django provides an ORM, migrations, admin panel, routing, templating, forms, and strong security defaults right out of the box. It follows the MVT (Model–View–Template) pattern so you can build dependable web apps rapidly.",
  uses: [
    "Content platforms, blogs, and publishing systems",
    "REST backends paired with frontend frameworks",
    "Internal management dashboards with the built-in admin",
    "Secure web apps needing CSRF, XSS, and SQL injection protections",
    "Data-driven portals with complex relational models",
  ],
  theory: [
    {
      title: "1. The MVT Architecture",
      content:
        "Models describe database tables as Python classes. Views handle HTTP requests, query models, and return responses. Templates render HTML safely with automatic escaping to prevent XSS.",
      keyPoints: [
        "Organize features into focused Django apps inside a project.",
        "Keep business rules inside models or service functions, not thick views.",
        "Route URLs cleanly using urls.py and named paths.",
      ],
    },
    {
      title: "2. ORM & Migrations",
      content:
        "Django's ORM translates Python queries into parameterized SQL. Whenever you edit a model, run makemigrations and migrate to evolve your database schema safely under version control.",
      keyPoints: [
        "Use select_related() and prefetch_related() to prevent N+1 queries.",
        "Commit migration files to version control alongside model changes.",
        "Use F() expressions and transactions for atomic updates.",
      ],
    },
    {
      title: "3. Built-In Security Defaults",
      content:
        "Django enables CSRF tokens on forms, escapes HTML templates automatically, validates host headers, and uses parameterized queries by default. Always configure SECRET_KEY and DEBUG=False in production via environment variables.",
      keyPoints: [
        "Include {% csrf_token %} inside every POST HTML form.",
        "Never leave DEBUG = True on a public deployment.",
        "Keep allowed hosts and CORS rules strict.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Model with Slug & Timestamp",
      language: "python",
      code: `from django.db import models

class Tutorial(models.Model):
    title = models.CharField(max_length=160)
    slug = models.SlugField(unique=True)
    summary = models.TextField()
    minutes = models.PositiveIntegerField(default=15)
    published = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return self.title`,
      explanation:
        "Each class attribute maps to a database column with validation constraints. Meta.ordering sets the default sort order.",
      output: "Generates a SQL table with a unique index on slug and newest-first ordering.",
    },
    {
      title: "JSON List View with Query Optimization",
      language: "python",
      code: `from django.http import JsonResponse
from .models import Tutorial

def tutorial_list(request):
    items = (
        Tutorial.objects.filter(published=True)
        .values("title", "slug", "summary", "minutes")
    )
    return JsonResponse({"results": list(items)})`,
      explanation:
        "Using .values() fetches only needed columns directly from SQL, keeping the JSON endpoint fast and lightweight.",
      output: "{ \"results\": [{ \"title\": \"...\", \"slug\": \"...\", \"minutes\": 15 }] }",
    },
  ],
  cheatSheet: [
    { topic: "Start project", syntax: "django-admin startproject config .", note: "Creates project structure" },
    { topic: "Create app", syntax: "python manage.py startapp courses", note: "Adds modular feature app" },
    { topic: "Make migration", syntax: "python manage.py makemigrations", note: "Generates schema changes" },
    { topic: "Apply migration", syntax: "python manage.py migrate", note: "Updates database" },
    { topic: "Query filter", syntax: "Tutorial.objects.filter(published=True)", note: "Lazy QuerySet" },
    { topic: "Run server", syntax: "python manage.py runserver", note: "Starts local dev server" },
  ],
  quiz: [
    {
      question: "What do Django's select_related() and prefetch_related() prevent?",
      options: ["CSRF attacks", "The N+1 database query problem", "Syntax errors", "CSS leaks"],
      correctIndex: 1,
      explanation: "They fetch related records upfront in fewer SQL queries instead of running one query per loop item.",
    },
    {
      question: "Which command generates migration files after modifying models.py?",
      options: ["migrate", "makemigrations", "runserver", "collectstatic"],
      correctIndex: 1,
      explanation: "makemigrations records schema changes into Python migration scripts; migrate applies them.",
    },
    {
      question: "When are Django QuerySets actually executed against the database?",
      options: [
        "Immediately on .filter()",
        "Only when evaluated (iterated, sliced, list(), or printed)",
        "During server startup",
        "Inside urls.py",
      ],
      correctIndex: 1,
      explanation: "QuerySets are lazy, allowing you to chain filters cleanly before executing a single SQL query.",
    },
    {
      question: "Which setting must be False on a public production deployment?",
      options: ["USE_TZ", "DEBUG", "APPEND_SLASH", "DEFAULT_AUTO_FIELD"],
      correctIndex: 1,
      explanation: "DEBUG=True leaks detailed tracebacks, settings, and SQL info when errors occur.",
    },
  ],
  interviewQuestions: [
    {
      question: "Explain the difference between select_related and prefetch_related.",
      answer: "select_related performs a SQL JOIN and works for single-valued relationships (ForeignKey, OneToOne). prefetch_related runs a separate query and joins in Python, working for ManyToMany and reverse ForeignKey relations.",
      level: "Intermediate",
    },
    {
      question: "What is Django middleware?",
      answer: "Middleware is a lightweight hook layer that processes every request before it reaches a view and every response before it returns — useful for security headers, logging, sessions, and compression.",
      level: "Beginner",
    },
    {
      question: "How does Django protect against SQL injection?",
      answer: "Its ORM uses parameterized queries, passing user input separately from SQL structure so input cannot alter query logic.",
      level: "Beginner",
    },
    {
      question: "When should you use transaction.atomic()?",
      answer: "Wrap multi-step writes that must succeed or fail together (such as transferring balances or creating related records) so any exception rolls back partial changes.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Project & Apps", description: "Configure settings, apps, URL routing, and basic views.", topics: ["manage.py", "urls.py", "Views", "Templates"] },
    { step: 2, title: "Models & Admin", description: "Define relational schemas, run migrations, and customize admin.", topics: ["ORM", "Migrations", "Relationships", "Admin"] },
    { step: 3, title: "Forms & Validation", description: "Validate user submissions safely with CSRF protection.", topics: ["ModelForms", "CSRF", "Messages"] },
    { step: 4, title: "REST APIs", description: "Expose serialized JSON endpoints for SPA frontends.", topics: ["Serializers", "ViewSets", "Pagination", "Filtering"] },
    { step: 5, title: "Performance & Deploy", description: "Optimize queries and harden production settings.", topics: ["select_related", "Caching", "Env config", "Tests"] },
  ],
  projects: {
    beginner: [
      { title: "Study Notes Manager", description: "Create a CRUD notes app using Django models, forms, search, and the built-in admin.", skills: ["Models", "Forms", "Templates"], estimatedTime: "8 hours" },
    ],
    intermediate: [
      { title: "Snippet Sharing API", description: "Build a searchable REST API for categorized code snippets with pagination and tags.", skills: ["ORM", "JSON APIs", "Filtering"], estimatedTime: "12 hours" },
    ],
    advanced: [
      { title: "Course Progress Tracker", description: "Design a full course catalog with modules, lesson completion tracking, CSV exports, and query optimization.", skills: ["Migrations", "Transactions", "Optimization"], estimatedTime: "18 hours" },
    ],
  },
};
