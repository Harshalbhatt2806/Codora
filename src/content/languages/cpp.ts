import type { LanguageContent } from "@/types/content";

export const cppContent: LanguageContent = {
  slug: "cpp",
  name: "C++",
  shortName: "C++",
  category: "others",
  difficulty: "Advanced",
  estimatedMinutes: 80,
  badgeColor: "#1d4ed8",
  tagline: "High-performance systems and graphics language with zero-cost abstractions.",
  summary:
    "Modern C++ (17/20/23) builds on C's raw speed with RAII resource management, smart pointers, rich STL containers, templates, and strong value semantics. It powers game engines, browsers, robotics, audio DSP, and high-frequency systems.",
  uses: [
    "3D game engines, real-time rendering, and physics simulations",
    "Robotics, autonomous navigation, and embedded systems",
    "Databases, compilers, and high-throughput networking engines",
    "Audio/video codecs and digital signal processing",
    "Performance-critical libraries called from scripting languages",
  ],
  theory: [
    {
      title: "1. RAII & Smart Pointers",
      content:
        "RAII (Resource Acquisition Is Initialization) ties resources (memory, files, locks) to object lifetimes so destructors clean up automatically. Prefer std::unique_ptr and std::shared_ptr over raw new/delete.",
      keyPoints: [
        "Avoid owning raw pointers in modern C++.",
        "Use std::make_unique<T>() for single ownership.",
        "Use references (const T&) to pass large objects without copying.",
      ],
    },
    {
      title: "2. STL Containers & Algorithms",
      content:
        "Prefer std::vector by default because contiguous memory plays great with CPU caches. Combine std::string, std::unordered_map, and <algorithm> functions (std::sort, std::find_if) for expressive, fast code.",
      keyPoints: [
        "Use std::string_view for non-owning read-only string parameters.",
        "Call vector.reserve(n) when approximate size is known ahead of time.",
        "Use range-based for (const auto& item : items) loops cleanly.",
      ],
    },
    {
      title: "3. Move Semantics & Const Correctness",
      content:
        "Move semantics transfer ownership of heap buffers instead of duplicating them, keeping return-by-value fast. Marking methods and parameters const prevents accidental mutation and unlocks optimizations.",
      keyPoints: [
        "Prefer std::array for fixed compile-time sizes.",
        "Mark single-argument constructors explicit to prevent surprise conversions.",
        "Enable -Wall -Wextra -std=c++20 during compilation.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Modern STL Pipeline with Structs",
      language: "cpp",
      code: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

struct Course {
    std::string title;
    int minutes;
};

int main() {
    std::vector<Course> courses = {
        {"Pointers", 40},
        {"STL Basics", 55},
        {"RAII", 35},
    };

    std::sort(courses.begin(), courses.end(),
              [](const Course& a, const Course& b) {
                  return a.minutes < b.minutes;
              });

    for (const auto& c : courses) {
        std::cout << c.title << ": " << c.minutes << "m\n";
    }
}`,
      explanation:
        "const Course& avoids copying strings inside the comparator and loop, while std::vector manages memory automatically via RAII.",
      output: "RAII: 35m\nPointers: 40m\nSTL Basics: 55m",
    },
    {
      title: "Safe Ownership with unique_ptr",
      language: "cpp",
      code: `#include <iostream>
#include <memory>
#include <string>

struct Session {
    std::string topic;
    explicit Session(std::string t) : topic(std::move(t)) {}
};

int main() {
    auto s = std::make_unique<Session>("Smart Pointers");
    std::cout << "Studying: " << s->topic << '\n';
    // Automatically freed when s leaves scope!
}`,
      explanation:
        "std::make_unique eliminates manual delete calls and prevents leaks even if an exception is thrown.",
      output: "Studying: Smart Pointers",
    },
  ],
  cheatSheet: [
    { topic: "Compile C++20", syntax: "g++ -std=c++20 -Wall -Wextra main.cpp", note: "Modern warnings enabled" },
    { topic: "Dynamic array", syntax: "std::vector<int> v; v.push_back(5);", note: "Default sequence container" },
    { topic: "Smart pointer", syntax: "auto p = std::make_unique<Foo>();", note: "Exclusive RAII ownership" },
    { topic: "Read-only ref", syntax: "void fn(const std::string& s);", note: "Avoids unnecessary copy" },
    { topic: "String view", syntax: "std::string_view sv = \"hello\";", note: "Zero-allocation slice" },
    { topic: "Sort range", syntax: "std::sort(v.begin(), v.end());", note: "Fast intro-sort" },
  ],
  quiz: [
    {
      question: "What does RAII guarantee in C++?",
      options: [
        "Code runs in parallel",
        "Resources are automatically released when their owning object leaves scope",
        "All pointers become nullable",
        "Heap allocations are disabled",
      ],
      correctIndex: 1,
      explanation: "Tying cleanup to destructors guarantees exception-safe, deterministic resource management.",
    },
    {
      question: "Why is std::vector usually faster than std::list for iteration?",
      options: [
        "Vectors store elements in contiguous memory, maximizing CPU cache locality",
        "Lists cannot hold integers",
        "Vectors ignore bounds",
        "Lists use disk storage",
      ],
      correctIndex: 0,
      explanation: "Contiguous storage reduces pointer chasing and lets CPU prefetchers load sequential data efficiently.",
    },
    {
      question: "Which smart pointer expresses sole, non-copyable ownership?",
      options: ["std::shared_ptr", "std::unique_ptr", "std::weak_ptr", "raw new T()"],
      correctIndex: 1,
      explanation: "std::unique_ptr enforces one owner with zero reference-counting overhead and supports moving.",
    },
    {
      question: "Why pass large read-only arguments as const T&?",
      options: [
        "It modifies the original value",
        "It avoids deep copying while guaranteeing the function will not mutate it",
        "It disables templates",
        "It allocates on the heap",
      ],
      correctIndex: 1,
      explanation: "Pass-by-const-reference combines safety with zero-copy efficiency.",
    },
  ],
  interviewQuestions: [
    {
      question: "Explain the Rule of Zero / Rule of Five.",
      answer: "Rule of Zero: prefer STL containers and smart pointers so classes need no custom destructor or copy/move ops. Rule of Five: if you manage a raw resource manually, define destructor, copy constructor/assignment, and move constructor/assignment together.",
      level: "Intermediate",
    },
    {
      question: "Compare unique_ptr, shared_ptr, and weak_ptr.",
      answer: "unique_ptr enforces exclusive ownership. shared_ptr tracks shared ownership via atomic reference counts. weak_ptr observes a shared_ptr without extending lifetime, breaking reference cycles.",
      level: "Intermediate",
    },
    {
      question: "What is a virtual destructor and why does a polymorphic base class need one?",
      answer: "Deleting a derived object through a base pointer without a virtual destructor invokes undefined behavior and skips derived cleanup.",
      level: "Beginner",
    },
    {
      question: "How do move semantics eliminate expensive copies?",
      answer: "Rvalue references (T&&) let move constructors steal internal heap pointers from temporaries instead of allocating and copying elements.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Modern Core & Refs", description: "Master references, const, structs, and C++20 warnings.", topics: ["References", "const", "Namespaces", "Classes"] },
    { step: 2, title: "STL Containers & Algorithms", description: "Use vector, map, string_view, and <algorithm>.", topics: ["vector", "unordered_map", "Lambdas", "Ranges"] },
    { step: 3, title: "RAII & Smart Pointers", description: "Write leak-free code without manual delete.", topics: ["RAII", "unique_ptr", "Move semantics"] },
    { step: 4, title: "Templates & OOP", description: "Write clean generic utilities and safe inheritance.", topics: ["Templates", "Virtual destructor", "Concepts"] },
    { step: 5, title: "Build Systems & Concurrency", description: "Configure CMake, threads, and sanitizers.", topics: ["CMake", "std::thread/mutex", "ASan"] },
  ],
  projects: {
    beginner: [
      { title: "CLI Task Manager", description: "Manage tasks using std::vector, structs, lambdas, and simple text persistence.", skills: ["vector", "STL sort", "fstream"], estimatedTime: "5 hours" },
    ],
    intermediate: [
      { title: "Simple INI Config Parser", description: "Parse sections and key-value pairs using string_view and unordered_map with unit tests.", skills: ["string_view", "Parsing", "CMake"], estimatedTime: "10 hours" },
    ],
    advanced: [
      { title: "Thread-Safe Work Queue", description: "Build a producer-consumer pool using mutex, condition_variable, and clean RAII shutdown.", skills: ["Concurrency", "RAII", "Smart pointers"], estimatedTime: "18 hours" },
    ],
  },
};
