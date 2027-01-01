import type { LanguageContent } from "@/types/content";

export const cContent: LanguageContent = {
  slug: "c",
  name: "C",
  shortName: "C",
  category: "others",
  difficulty: "Intermediate",
  estimatedMinutes: 75,
  badgeColor: "#475569",
  tagline: "Foundational low-level language for systems, compilers, and hardware.",
  summary:
    "C sits close to the hardware, giving you direct control over memory layout, pointers, structs, and deterministic performance. Learning C deepens your understanding of how operating systems, runtimes, and databases work underneath.",
  uses: [
    "Operating system kernels, device drivers, and firmware",
    "High-speed parsers, compression libraries, and codecs",
    "Embedded microcontrollers with tiny RAM budgets",
    "Foundational runtime engines for scripting languages",
    "Learning computer memory, stack vs heap, and data structures",
  ],
  theory: [
    {
      title: "1. Pointers, Addresses & Memory Layout",
      content:
        "A pointer holds the memory address of another variable. Stack variables free automatically when a function returns; heap memory allocated with malloc/calloc stays alive until you explicitly call free().",
      keyPoints: [
        "Always initialize pointers (or set to NULL) before use.",
        "Always match every malloc/calloc with exactly one free().",
        "Check malloc return value against NULL before dereferencing.",
      ],
    },
    {
      title: "2. Arrays, Strings & Bounds Safety",
      content:
        "Strings in C are null-terminated char arrays ('\\0'). Because C does not check array bounds automatically, always pass buffer lengths and prefer snprintf over unsafe strcpy/sprintf.",
      keyPoints: [
        "Pass both pointer and length (const char *buf, size_t len) to functions.",
        "Use const for read-only pointer parameters.",
        "Compile with strict warnings: gcc -Wall -Wextra -Werror.",
      ],
    },
    {
      title: "3. Structs, Headers & Separate Compilation",
      content:
        "Declare public structs and function prototypes inside .h header files guarded with #ifndef/#define/#endif, and implement them in .c source files so projects compile cleanly in pieces.",
      keyPoints: [
        "Use size_t for array indexes and object sizes.",
        "Return explicit status codes from functions that can fail.",
        "Use AddressSanitizer (-fsanitize=address) while testing to catch leaks and overflows.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Struct Pointer & Safe Length Processing",
      language: "c",
      code: `#include <stdio.h>
#include <stddef.h>

typedef struct {
    const char *title;
    int minutes;
} Lesson;

int total_minutes(const Lesson *items, size_t count) {
    int sum = 0;
    for (size_t i = 0; i < count; i++) {
        sum += items[i].minutes;
    }
    return sum;
}

int main(void) {
    Lesson list[] = {
        {"Pointers", 40},
        {"Structs", 30},
    };
    size_t count = sizeof(list) / sizeof(list[0]);
    printf("Total: %d min\n", total_minutes(list, count));
    return 0;
}`,
      explanation:
        "Passing const Lesson * avoids copying the array while explicitly passing count keeps the loop bounded safely.",
      output: "Total: 70 min",
    },
    {
      title: "Safe Dynamic Allocation & Cleanup",
      language: "c",
      code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    size_t n = 4;
    int *scores = calloc(n, sizeof(int));
    if (scores == NULL) {
        return 1;
    }

    scores[0] = 85;
    scores[1] = 92;
    printf("First score: %d\n", scores[0]);

    free(scores);
    scores = NULL;
    return 0;
}`,
      explanation:
        "calloc zero-initializes allocated memory, checking NULL guards against allocation failure, and setting scores = NULL prevents dangling use-after-free bugs.",
      output: "First score: 85",
    },
  ],
  cheatSheet: [
    { topic: "Compile strict", syntax: "gcc -Wall -Wextra -std=c17 main.c -o app", note: "Catches common bugs" },
    { topic: "Address & deref", syntax: "int *p = &x; int v = *p;", note: "Pointer basics" },
    { topic: "Zero alloc", syntax: "int *a = calloc(n, sizeof(int));", note: "Free with free(a)" },
    { topic: "Safe string fmt", syntax: "snprintf(buf, sizeof(buf), \"%s\", s);", note: "Prevents buffer overflow" },
    { topic: "Array length", syntax: "sizeof(arr) / sizeof(arr[0])", note: "Local fixed arrays only" },
    { topic: "Memory check", syntax: "gcc -fsanitize=address,undefined main.c", note: "Detects leaks/UB" },
  ],
  quiz: [
    {
      question: "What terminates a standard C string in memory?",
      options: ["A newline character '\\n'", "A null byte '\\0'", "A length prefix byte", "A space character"],
      correctIndex: 1,
      explanation: "Functions like printf(%s) and strlen keep reading bytes until they hit the '\\0' terminator.",
    },
    {
      question: "Why should snprintf be preferred over sprintf?",
      options: [
        "snprintf prints colors",
        "snprintf accepts a buffer size limit, preventing buffer overflows",
        "sprintf cannot format integers",
        "snprintf allocates heap memory",
      ],
      correctIndex: 1,
      explanation: "Bounding writes to sizeof(buf) stops data from corrupting adjacent stack or heap memory.",
    },
    {
      question: "Where is memory allocated by malloc() stored?",
      options: ["CPU register", "The heap (until free() is called)", "The stack (freed on return)", "Read-only text section"],
      correctIndex: 1,
      explanation: "Heap allocations persist across function calls until explicitly released with free().",
    },
    {
      question: "What happens if you free() the same pointer twice?",
      options: ["Nothing happens", "Undefined behavior (crash or memory corruption)", "Memory doubles", "It turns to NULL automatically"],
      correctIndex: 1,
      explanation: "Double-free corrupts allocator metadata; setting pointers to NULL after freeing helps prevent it.",
    },
  ],
  interviewQuestions: [
    {
      question: "Explain the difference between stack and heap memory.",
      answer: "Stack memory is fast, automatically managed per function call, and limited in size. Heap memory is larger and dynamically allocated with malloc/free, persisting until explicitly released.",
      level: "Beginner",
    },
    {
      question: "What is undefined behavior in C?",
      answer: "Actions like out-of-bounds array reads, dereferencing NULL/dangling pointers, or signed integer overflow have no guaranteed result under the C standard — compilers may optimize assuming they never happen.",
      level: "Intermediate",
    },
    {
      question: "Why do header files use include guards?",
      answer: "Include guards (#ifndef/#define/#endif or #pragma once) prevent duplicate struct or typedef declarations when a header is included through multiple files.",
      level: "Beginner",
    },
    {
      question: "What does the volatile keyword tell the compiler?",
      answer: "volatile stops the compiler from caching or optimizing away reads/writes to a variable that may change externally (such as hardware registers).",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Types & Control Flow", description: "Master primitives, printf, loops, and strict compiler flags.", topics: ["Types", "printf", "Loops", "-Wall -Wextra"] },
    { step: 2, title: "Pointers & Arrays", description: "Visualize addresses, pointer arithmetic, and C strings.", topics: ["Pointers", "Arrays", "C strings", "const"] },
    { step: 3, title: "Structs & Memory", description: "Manage heap lifecycles cleanly with malloc/calloc/free.", topics: ["struct", "malloc/free", "Stack vs heap"] },
    { step: 4, title: "Headers & File I/O", description: "Split multi-file programs and read binary/text files.", topics: [".h/.c split", "fopen/fread", "Makefiles"] },
    { step: 5, title: "Sanitizers & Data Structures", description: "Build linked lists/hash maps free of leaks.", topics: ["ASan", "UBSan", "Linked lists", "Debugging"] },
  ],
  projects: {
    beginner: [
      { title: "CLI Calculator & Stats Tool", description: "Compute mean, min, and max from numeric arguments with strict input validation.", skills: ["Loops", "Arrays", "scanf/strtod"], estimatedTime: "4 hours" },
    ],
    intermediate: [
      { title: "Text Line Counter (wc clone)", description: "Stream files counting lines, words, and bytes cleanly across large inputs.", skills: ["File I/O", "Buffers", "Error handling"], estimatedTime: "8 hours" },
    ],
    advanced: [
      { title: "Dynamic String Vector Library", description: "Implement a resizable dynamic array with unit tests verified cleanly under AddressSanitizer.", skills: ["malloc/realloc", "Headers", "ASan"], estimatedTime: "15 hours" },
    ],
  },
};
