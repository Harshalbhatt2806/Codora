import type { LanguageContent } from "@/types/content";

export const angularContent: LanguageContent = {
  slug: "angular",
  name: "Angular",
  shortName: "NG",
  category: "frontend",
  difficulty: "Intermediate",
  estimatedMinutes: 70,
  badgeColor: "#dc2626",
  tagline: "Full-featured TypeScript framework for structured web applications.",
  summary:
    "Angular is an opinionated frontend framework built around TypeScript. It ships with built-in routing, reactive forms, dependency injection, HTTP tooling, and signals so large teams share a consistent architecture from day one.",
  uses: [
    "Large enterprise dashboards and internal management portals",
    "Complex multi-step forms with strict validation rules",
    "Long-lived apps requiring standardized project structure",
    "Real-time data screens powered by RxJS streams and signals",
    "Apps needing built-in routing, DI, and internationalization",
  ],
  theory: [
    {
      title: "1. Standalone Components & Templates",
      content:
        "Modern Angular favors standalone components that directly declare their imports without bloated module files. Templates extend HTML with clean control-flow blocks (@if, @for) and property/event binding.",
      keyPoints: [
        "Use [prop] for property binding and (event) for event handling.",
        "Always supply track expressions inside @for loops for performance.",
        "Use signals for simple synchronous reactive UI state.",
      ],
    },
    {
      title: "2. Services & Dependency Injection",
      content:
        "Business logic, caching, and API calls belong in injectable services rather than components. Angular's dependency injection supplies shared service instances automatically via inject().",
      keyPoints: [
        "Keep components thin and focused on presentation.",
        "Use providedIn: 'root' for singleton app-wide services.",
        "Inject dependencies cleanly using the inject() function.",
      ],
    },
    {
      title: "3. Reactive Forms & RxJS",
      content:
        "Reactive forms define validation logic in TypeScript for strong testability. RxJS Observables model async streams like search inputs, WebSockets, and HTTP calls with operators such as debounceTime and switchMap.",
      keyPoints: [
        "Use the async pipe in templates to unsubscribe automatically.",
        "Prefer typed FormGroup and FormControl instances.",
        "Combine signals and Observables where each fits best.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Standalone Component with Signals",
      language: "typescript",
      code: `import { Component, computed, signal } from "@angular/core";

@Component({
  selector: "app-progress-counter",
  standalone: true,
  template: \`
    <section>
      <h3>Completed: {{ completed() }} / {{ total() }}</h3>
      <p>{{ percent() }}% finished</p>
      <button (click)="markDone()">Complete Next</button>
    </section>
  \`,
})
export class ProgressCounterComponent {
  total = signal(5);
  completed = signal(1);
  percent = computed(() => Math.round((this.completed() / this.total()) * 100));

  markDone() {
    this.completed.update((val) => Math.min(val + 1, this.total()));
  }
}`,
      explanation:
        "signal() holds reactive state and computed() automatically recalculates the percentage whenever completed or total updates.",
      output: "Displays 20% initially and steps up smoothly on each button click.",
    },
    {
      title: "Injectable Data Service",
      language: "typescript",
      code: `import { Injectable } from "@angular/core";

export interface LessonItem {
  id: string;
  title: string;
}

@Injectable({ providedIn: "root" })
export class LessonService {
  private readonly items: LessonItem[] = [
    { id: "1", title: "Components" },
    { id: "2", title: "Services & DI" },
  ];

  getAll(): LessonItem[] {
    return this.items;
  }
}`,
      explanation:
        "Marking the service providedIn: 'root' registers one shared instance across the whole application.",
      output: "Any component can call inject(LessonService).getAll() to retrieve lessons.",
    },
  ],
  cheatSheet: [
    { topic: "Interpolation", syntax: "{{ title }}", note: "Displays component value" },
    { topic: "Property binding", syntax: "[disabled]=\"isBusy\"", note: "One-way data into element" },
    { topic: "Event binding", syntax: "(click)=\"save()\"", note: "Calls method on event" },
    { topic: "Control flow", syntax: "@if (ok) { ... } @for (x of list; track x.id) { ... }", note: "Built-in template syntax" },
    { topic: "Signal", syntax: "count = signal(0);", note: "Read with count()" },
    { topic: "Inject service", syntax: "api = inject(ApiService);", note: "Functional DI" },
  ],
  quiz: [
    {
      question: "Where should reusable data-fetching and business logic live in Angular?",
      options: ["Inside HTML templates", "Inside injectable services", "Inside CSS files", "Inside index.html"],
      correctIndex: 1,
      explanation: "Services keep components focused on UI and let multiple components share logic through dependency injection.",
    },
    {
      question: "What is the main advantage of the async pipe in templates?",
      options: [
        "It speeds up CSS transitions",
        "It subscribes to Observables and unsubscribes automatically on destroy",
        "It disables change detection",
        "It replaces TypeScript",
      ],
      correctIndex: 1,
      explanation: "The async pipe prevents memory leaks by managing subscription lifecycles automatically.",
    },
    {
      question: "Which function creates a derived reactive value from Angular signals?",
      options: ["derive()", "computed()", "watch()", "memo()"],
      correctIndex: 1,
      explanation: "computed() caches and updates its value whenever any signal it reads changes.",
    },
    {
      question: "Why does @for require a track expression?",
      options: [
        "To enable keyboard shortcuts",
        "To uniquely identify items and reuse DOM nodes efficiently",
        "To sort items alphabetically",
        "To log analytics",
      ],
      correctIndex: 1,
      explanation: "Tracking avoids destroying and recreating unchanged DOM elements when lists update.",
    },
  ],
  interviewQuestions: [
    {
      question: "Explain Angular dependency injection.",
      answer: "Angular resolves and supplies class dependencies (services) to components or other services instead of making classes instantiate them directly. This decouples code and simplifies testing.",
      level: "Beginner",
    },
    {
      question: "What is the difference between template-driven and reactive forms?",
      answer: "Template-driven forms define rules in HTML using ngModel and suit simple forms. Reactive forms define FormGroups, controls, and validators explicitly in TypeScript for better scaling and testability.",
      level: "Intermediate",
    },
    {
      question: "What problem does switchMap solve in a search box?",
      answer: "switchMap cancels any previous pending HTTP Observable when a new search value arrives, preventing stale responses from overwriting newer results.",
      level: "Intermediate",
    },
    {
      question: "How do signals compare with RxJS Observables?",
      answer: "Signals excel at synchronous UI state with fine-grained updates and zero subscription management. RxJS excels at complex async event streams over time such as debouncing, retries, and cancellation.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "CLI & Components", description: "Create standalone components, templates, and bindings.", topics: ["Templates", "Bindings", "@if/@for", "Inputs/Outputs"] },
    { step: 2, title: "Services & Routing", description: "Structure multi-view apps with lazy routes and guards.", topics: ["DI", "Router", "Lazy loading", "Route guards"] },
    { step: 3, title: "Forms & Validation", description: "Build dependable multi-field forms.", topics: ["Reactive forms", "Validators", "Custom errors"] },
    { step: 4, title: "Signals & RxJS", description: "Coordinate local state and async streams cleanly.", topics: ["signal/computed", "Observables", "switchMap", "async pipe"] },
    { step: 5, title: "Testing & Optimization", description: "Scale confidently for production apps.", topics: ["OnPush", "Deferrable views", "Unit tests"] },
  ],
  projects: {
    beginner: [
      { title: "Directory Search App", description: "Filter and inspect structured cards using signals and standalone components.", skills: ["Signals", "@for", "Bindings"], estimatedTime: "5 hours" },
    ],
    intermediate: [
      { title: "Multi-Step Onboarding Form", description: "Build a validated wizard using reactive forms, custom validators, and progress indicators.", skills: ["Reactive forms", "Routing", "Services"], estimatedTime: "10 hours" },
    ],
    advanced: [
      { title: "Operations Ticket Portal", description: "Create a role-filtered ticket tracker with lazy-loaded views, live RxJS search, and status timelines.", skills: ["RxJS", "Lazy routes", "Architecture"], estimatedTime: "18 hours" },
    ],
  },
};
