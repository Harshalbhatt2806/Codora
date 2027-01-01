import type { LanguageContent } from "@/types/content";

export const springBootContent: LanguageContent = {
  slug: "spring-boot",
  name: "Spring Boot",
  shortName: "SB",
  category: "backend",
  difficulty: "Intermediate",
  estimatedMinutes: 70,
  badgeColor: "#65a30d",
  tagline: "Production-ready Java backend framework with minimal setup.",
  summary:
    "Spring Boot simplifies building REST APIs, microservices, and web applications in Java. Auto-configuration, embedded servers, dependency injection, validation, and data repositories let teams move quickly with enterprise reliability.",
  uses: [
    "Scalable REST APIs and microservices",
    "Enterprise data services connected to relational databases",
    "Scheduled background jobs and event-driven systems",
    "Secure internal portals with layered architecture",
    "Health-checked containerized services",
  ],
  theory: [
    {
      title: "1. Layered Architecture & Dependency Injection",
      content:
        "A clean Spring Boot service splits responsibilities into Controller (HTTP handling), Service (business logic), and Repository (database access). Constructor injection makes dependencies explicit and easy to test.",
      keyPoints: [
        "Prefer constructor injection over field @Autowired.",
        "Return immutable DTO records instead of exposing database entities directly.",
        "Use @RestControllerAdvice for centralized JSON error handling.",
      ],
    },
    {
      title: "2. Auto-Configuration & Profiles",
      content:
        "Spring Boot inspects your classpath and configures sensible defaults automatically. Profiles (application-dev.yml, application-prod.yml) cleanly separate local and production settings.",
      keyPoints: [
        "Read secrets from environment placeholders like ${DB_PASSWORD}.",
        "Keep database schema changes versioned with migration tools.",
        "Expose health endpoints carefully for uptime monitoring.",
      ],
    },
    {
      title: "3. Validation & Data Access",
      content:
        "Bean validation annotations (@NotBlank, @Min, @Email) check incoming request payloads before your service logic runs. Derived repository methods and JPQL queries cut repetitive SQL boilerplate.",
      keyPoints: [
        "Place @Valid on @RequestBody parameters.",
        "Mark read-only service methods @Transactional(readOnly = true).",
        "Paginate list endpoints using Pageable.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Clean REST Controller with DTO Record",
      language: "java",
      code: `import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    public record CourseDto(String slug, String title, int minutes) {}

    @GetMapping
    public List<CourseDto> list() {
        return List.of(
            new CourseDto("java", "Java Core", 70),
            new CourseDto("spring-boot", "Spring Boot", 70)
        );
    }

    @GetMapping("/{slug}")
    public CourseDto getOne(@PathVariable String slug) {
        return new CourseDto(slug, "Selected Topic", 45);
    }
}`,
      explanation:
        "@RestController serializes Java records to JSON automatically. Path parameters bind straight into method arguments.",
      output: "GET /api/courses returns a JSON array of course objects.",
    },
    {
      title: "Constructor Injection in a Service",
      language: "java",
      code: `import org.springframework.stereotype.Service;

@Service
public class GreetingService {
    private final ClockProvider clock;

    public GreetingService(ClockProvider clock) {
        this.clock = clock;
    }

    public String message() {
        return "Current server time: " + clock.now();
    }
}`,
      explanation:
        "A single constructor tells Spring Boot to inject ClockProvider automatically — no annotations needed and trivial to unit test.",
      output: "Returns a greeting containing the injected clock timestamp.",
    },
  ],
  cheatSheet: [
    { topic: "REST controller", syntax: "@RestController @RequestMapping(\"/api\")", note: "JSON endpoints" },
    { topic: "GET route", syntax: "@GetMapping(\"/{id}\")", note: "Binds with @PathVariable" },
    { topic: "POST route", syntax: "@PostMapping public Dto save(@Valid @RequestBody Dto d)", note: "Validates JSON body" },
    { topic: "Service bean", syntax: "@Service", note: "Business logic layer" },
    { topic: "Global errors", syntax: "@RestControllerAdvice", note: "Central exception handler" },
    { topic: "Config value", syntax: "@Value(\"${app.name}\")", note: "Reads property or env var" },
  ],
  quiz: [
    {
      question: "Which injection style is recommended in modern Spring Boot?",
      options: ["Field injection", "Constructor injection", "Static globals", "Manual new() inside controllers"],
      correctIndex: 1,
      explanation: "Constructor injection ensures required dependencies are non-null, final, and straightforward to pass in unit tests.",
    },
    {
      question: "Why should controllers return DTOs instead of raw database entities?",
      options: [
        "Entities cannot be compiled",
        "DTOs decouple API contracts from tables and prevent leaking sensitive columns",
        "DTOs disable HTTP caching",
        "Entities only store integers",
      ],
      correctIndex: 1,
      explanation: "DTOs give explicit control over exposed fields and avoid lazy-loading serialization issues.",
    },
    {
      question: "Which annotation centralizes exception handling across REST controllers?",
      options: ["@ComponentScan", "@RestControllerAdvice", "@EnableScheduling", "@Bean"],
      correctIndex: 1,
      explanation: "@RestControllerAdvice lets you map exceptions to consistent HTTP status codes and JSON bodies in one place.",
    },
    {
      question: "What triggers Bean Validation annotations on a POST request body?",
      options: ["@Valid", "@Override", "@Nullable", "@Deprecated"],
      correctIndex: 0,
      explanation: "Adding @Valid next to @RequestBody tells Spring to run constraint checks and reject invalid payloads with 400.",
    },
  ],
  interviewQuestions: [
    {
      question: "What is Inversion of Control (IoC) in Spring?",
      answer: "Instead of application code creating and wiring dependencies manually, the Spring container manages object creation, lifecycle, and dependency injection automatically.",
      level: "Beginner",
    },
    {
      question: "Explain the difference between @Component, @Service, and @Repository.",
      answer: "All register beans in the container. @Service marks business logic by convention, while @Repository also translates low-level persistence exceptions into Spring's unified DataAccessException hierarchy.",
      level: "Intermediate",
    },
    {
      question: "How does @Transactional work internally?",
      answer: "Spring wraps the bean in a proxy that starts a database transaction before the method executes and commits on success or rolls back on unchecked exceptions.",
      level: "Intermediate",
    },
    {
      question: "How do Spring profiles simplify deployments?",
      answer: "Profiles isolate environment-specific configuration (database pools, log levels, mock beans) so the exact same artifact runs cleanly across local, staging, and production.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Core Beans & Config", description: "Understand IoC, constructor DI, and application.yml.", topics: ["DI", "Beans", "Profiles", "ConfigProperties"] },
    { step: 2, title: "REST Controllers", description: "Expose validated JSON endpoints with clean error bodies.", topics: ["@RestController", "@Valid", "DTOs", "ControllerAdvice"] },
    { step: 3, title: "Data & Transactions", description: "Connect relational databases with migrations and paging.", topics: ["Repositories", "Transactions", "Pagination"] },
    { step: 4, title: "Testing", description: "Write fast slice tests for controllers and services.", topics: ["WebMvcTest", "Service mocks", "Integration tests"] },
    { step: 5, title: "Observability & Deploy", description: "Add health checks, structured logs, and containers.", topics: ["Health endpoints", "Metrics", "Graceful shutdown"] },
  ],
  projects: {
    beginner: [
      { title: "Bookmark REST Service", description: "Build CRUD endpoints with Bean Validation, DTO records, and global exception handling.", skills: ["Controllers", "DTOs", "Validation"], estimatedTime: "8 hours" },
    ],
    intermediate: [
      { title: "Inventory Tracker API", description: "Add pagination, search filters, transactional stock adjustments, and slice tests.", skills: ["Repositories", "Transactions", "Tests"], estimatedTime: "14 hours" },
    ],
    advanced: [
      { title: "Multi-Environment Learning API", description: "Create a full modular backend with profile configs, caching, rate limiting, and health endpoints.", skills: ["Profiles", "Caching", "Architecture"], estimatedTime: "20 hours" },
    ],
  },
};
