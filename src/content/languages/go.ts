import type { LanguageContent } from "@/types/content";

export const goContent: LanguageContent = {
  slug: "go",
  name: "Go",
  shortName: "Go",
  category: "backend",
  difficulty: "Intermediate",
  estimatedMinutes: 65,
  badgeColor: "#0891b2",
  tagline: "Fast, simple, statically typed language built for cloud services.",
  summary:
    "Go compiles directly to a single fast binary and keeps its syntax intentionally small. Built-in concurrency with goroutines and channels, strong standard HTTP libraries, and rapid compile times make it ideal for APIs and infrastructure tools.",
  uses: [
    "High-concurrency HTTP APIs and microservices",
    "Command-line utilities distributed as single binaries",
    "Networking proxies, gateways, and container tooling",
    "Background workers processing concurrent queues",
    "Observability agents and automation services",
  ],
  theory: [
    {
      title: "1. Simplicity, Structs & Interfaces",
      content:
        "Go avoids heavy class hierarchies. Instead, you compose structs and define small implicit interfaces — any type implementing the required methods satisfies an interface automatically.",
      keyPoints: [
        "Run gofmt to keep formatting identical everywhere.",
        "Keep interfaces tiny (often 1–2 methods) and define them where consumed.",
        "Use uppercase names for exported identifiers and lowercase for package-private.",
      ],
    },
    {
      title: "2. Explicit Error Handling",
      content:
        "Go returns errors as normal values instead of throwing hidden exceptions. Checking if err != nil makes failure paths crystal clear and encourages wrapping errors with helpful context using fmt.Errorf(\"...: %w\", err).",
      keyPoints: [
        "Always check and handle returned errors deliberately.",
        "Use defer to close files, response bodies, and mutexes reliably.",
        "Use errors.Is and errors.As to inspect wrapped errors.",
      ],
    },
    {
      title: "3. Goroutines, Channels & Context",
      content:
        "Goroutines are lightweight concurrent functions managed by the Go runtime. Channels coordinate communication safely, and context.Context propagates cancellation and timeouts across function calls.",
      keyPoints: [
        "Pass ctx context.Context as the first parameter of I/O functions.",
        "Always ensure goroutines have a clear exit condition to prevent leaks.",
        "Use sync.WaitGroup to wait for a batch of goroutines to finish.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Standard Library JSON API",
      language: "go",
      code: `package main

import (
    "encoding/json"
    "log"
    "net/http"
)

type Health struct {
    Status string \`json:"status"\`
}

func main() {
    mux := http.NewServeMux()
    mux.HandleFunc("GET /health", func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("Content-Type", "application/json")
        _ = json.NewEncoder(w).Encode(Health{Status: "ok"})
    })

    log.Println("Listening on :8080")
    log.Fatal(http.ListenAndServe(":8080", mux))
}`,
      explanation:
        "Modern net/http supports method-based routing (GET /health) right in the standard library with zero external packages.",
      output: "GET /health -> {\"status\":\"ok\"}",
    },
    {
      title: "Concurrent Workers with WaitGroup",
      language: "go",
      code: `package main

import (
    "fmt"
    "sync"
)

func main() {
    tasks := []string{"alpha", "beta", "gamma"}
    var wg sync.WaitGroup

    for _, task := range tasks {
        wg.Add(1)
        go func(name string) {
            defer wg.Done()
            fmt.Println("Processed:", name)
        }(task)
    }

    wg.Wait()
    fmt.Println("All tasks finished.")
}`,
      explanation:
        "Each task runs in its own goroutine, defer wg.Done() marks completion safely, and wg.Wait() pauses until all finish.",
      output: "Prints Processed messages concurrently, followed by All tasks finished.",
    },
  ],
  cheatSheet: [
    { topic: "Short var", syntax: "name := \"Go\"", note: "Inferred local variable" },
    { topic: "Error check", syntax: "if err != nil { return err }", note: "Explicit failure path" },
    { topic: "Defer close", syntax: "defer f.Close()", note: "Runs on function exit" },
    { topic: "Goroutine", syntax: "go work(item)", note: "Lightweight concurrency" },
    { topic: "Channel", syntax: "ch := make(chan int, 10)", note: "Buffered typed channel" },
    { topic: "Build binary", syntax: "go build -o app .", note: "Single portable executable" },
  ],
  quiz: [
    {
      question: "How does a Go type satisfy an interface?",
      options: [
        "By writing implements InterfaceName",
        "Implicitly, by defining all methods the interface requires",
        "By registering in go.mod",
        "By extending a base class",
      ],
      correctIndex: 1,
      explanation: "Go uses implicit interfaces so types decouple cleanly without explicit declarations.",
    },
    {
      question: "When does a deferred call execute?",
      options: [
        "Before the loop starts",
        "Immediately after the enclosing function returns",
        "At program compile time",
        "Only if a panic happens",
      ],
      correctIndex: 1,
      explanation: "defer runs when the surrounding function exits (normally or via panic) in LIFO order.",
    },
    {
      question: "What is the primary role of context.Context?",
      options: [
        "Formatting JSON tags",
        "Propagating deadlines, timeouts, and cancellation signals across calls",
        "Managing SQL schemas",
        "Allocating heap memory",
      ],
      correctIndex: 1,
      explanation: "Context stops wasted work promptly when requests cancel or exceed timeouts.",
    },
    {
      question: "Which command runs Go's built-in race detector during tests?",
      options: ["go test -race ./...", "go check -threads", "go build -safe", "go fmt -race"],
      correctIndex: 0,
      explanation: "go test -race detects unsafe concurrent reads and writes at runtime.",
    },
  ],
  interviewQuestions: [
    {
      question: "How do slices differ from arrays in Go?",
      answer: "Arrays have a fixed compile-time length and copy by value. Slices are lightweight descriptors (pointer, length, capacity) referencing an underlying array and can grow dynamically with append().",
      level: "Beginner",
    },
    {
      question: "Compare buffered and unbuffered channels.",
      answer: "Unbuffered channels synchronize sender and receiver — a send blocks until a receiver is ready. Buffered channels accept up to N values before blocking.",
      level: "Intermediate",
    },
    {
      question: "Why return concrete structs and accept interfaces?",
      answer: "Accepting small interfaces makes functions flexible and testable, while returning concrete structs gives callers full access to all fields and methods without hiding details.",
      level: "Intermediate",
    },
    {
      question: "How do you prevent goroutine leaks in HTTP servers?",
      answer: "Tie every spawned goroutine to a cancellable context, enforce timeouts, close channels cleanly from the sender side, and verify shutdown paths in tests.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Syntax & Modules", description: "Set up go.mod and master types, slices, maps, and structs.", topics: ["go.mod", "Slices", "Maps", "Structs"] },
    { step: 2, title: "Interfaces & Errors", description: "Write idiomatic explicit error handling and small interfaces.", topics: ["Interfaces", "Error wrapping", "defer"] },
    { step: 3, title: "HTTP & JSON", description: "Build fast standard-library APIs with middleware.", topics: ["net/http", "JSON tags", "Validation"] },
    { step: 4, title: "Concurrency", description: "Coordinate work cleanly with goroutines, channels, and context.", topics: ["Goroutines", "Channels", "WaitGroup", "Context"] },
    { step: 5, title: "Testing & Profiling", description: "Write table-driven tests and detect races.", topics: ["Table tests", "-race", "Benchmarks"] },
  ],
  projects: {
    beginner: [
      { title: "Fast CLI Note Tool", description: "Add, search, and list plain-text notes compiled into a single executable binary.", skills: ["flag", "os", "Slices"], estimatedTime: "4 hours" },
    ],
    intermediate: [
      { title: "Concurrent URL Status Checker", description: "Check dozens of URLs in parallel using worker pools, timeouts, and JSON output.", skills: ["Goroutines", "Context", "net/http"], estimatedTime: "9 hours" },
    ],
    advanced: [
      { title: "Rate-Limited API Gateway", description: "Proxy requests with per-IP token buckets, structured logs, health checks, and graceful shutdown.", skills: ["Concurrency", "Middleware", "Context"], estimatedTime: "16 hours" },
    ],
  },
};
