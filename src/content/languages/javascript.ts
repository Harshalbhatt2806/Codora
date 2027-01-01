import type { LanguageContent } from "@/types/content";

export const javascriptContent: LanguageContent = {
  slug: "javascript",
  name: "JavaScript",
  shortName: "JS",
  category: "frontend",
  difficulty: "Beginner",
  estimatedMinutes: 75,
  badgeColor: "#eab308",
  tagline: "Bring web pages and apps to life with logic and interactivity.",
  summary:
    "JavaScript is the programming language of the web. It runs natively inside every browser to handle events, update the page, fetch data, and store local state — and also runs on servers, desktop apps, and tooling.",
  uses: [
    "Handling clicks, forms, animations, and dynamic DOM updates",
    "Fetching data from APIs with async/await and rendering live results",
    "Saving user preferences and progress in browser localStorage",
    "Powering single-page apps, dashboards, and interactive editors",
    "Running backend services and build scripts outside the browser",
  ],
  theory: [
    {
      title: "1. Variables, Types, and Functions",
      content:
        "Prefer const by default and use let only when a value must be reassigned. Arrow functions offer concise syntax and preserve lexical this, making callbacks clean and predictable.",
      keyPoints: [
        "Avoid var in modern code to prevent function-scope surprises.",
        "Use strict equality (===) instead of loose equality (==).",
        "Master destructuring and spread syntax for clean objects and arrays.",
      ],
    },
    {
      title: "2. Arrays & Higher-Order Methods",
      content:
        "Array methods like map, filter, find, and reduce let you transform data declaratively without mutating the original array. They form the backbone of modern frontend state management.",
      keyPoints: [
        "map creates a new array of transformed items.",
        "filter keeps only items matching a condition.",
        "reduce condenses an array into a single value such as a total or lookup map.",
      ],
    },
    {
      title: "3. Asynchronous JavaScript & Events",
      content:
        "JavaScript uses an event loop so slow tasks like timers and network requests do not freeze the interface. Promises and async/await let you write asynchronous code that reads top-to-bottom.",
      keyPoints: [
        "Always wrap awaited network calls in try/catch blocks.",
        "Use Promise.all to run independent requests in parallel.",
        "Clean up timers and event listeners when elements are removed.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Transforming Data with map and filter",
      language: "javascript",
      code: `const lessons = [
  { title: "HTML Basics", minutes: 30, done: true },
  { title: "CSS Grid", minutes: 45, done: false },
  { title: "JS Async", minutes: 50, done: false },
];

const remaining = lessons.filter((lesson) => !lesson.done);
const totalMinutes = remaining.reduce((sum, item) => sum + item.minutes, 0);
const titles = remaining.map((lesson) => lesson.title);

console.log("Remaining:", titles);
console.log("Total minutes left:", totalMinutes);`,
      explanation:
        "filter selects incomplete lessons, map extracts their titles, and reduce sums the minutes left without mutating the original array.",
      output: "Remaining: [\"CSS Grid\", \"JS Async\"]\nTotal minutes left: 95",
    },
    {
      title: "Async Function with Error Handling",
      language: "javascript",
      code: `async function loadSummary(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Could not load data:", error.message);
    return null;
  }
}`,
      explanation:
        "Checking response.ok ensures HTTP error statuses (like 404 or 500) are handled cleanly alongside network errors.",
      output: "Returns parsed JSON on success or null with a logged error on failure.",
    },
  ],
  cheatSheet: [
    { topic: "Constants & vars", syntax: "const a = 1; let b = 2;", note: "Block-scoped declarations" },
    { topic: "Arrow function", syntax: "const add = (a, b) => a + b;", note: "Concise function expression" },
    { topic: "Destructuring", syntax: "const { name, age } = user;", note: "Unpack object properties" },
    { topic: "Array transform", syntax: "arr.filter(x => x > 0).map(x => x * 2)", note: "Non-mutating pipeline" },
    { topic: "Template string", syntax: "`Hello, ${name}!`", note: "Embedded expressions" },
    { topic: "LocalStorage", syntax: "localStorage.setItem(\"k\", JSON.stringify(v))", note: "Save browser data" },
  ],
  quiz: [
    {
      question: "Which array method returns a new array containing only elements that pass a test?",
      options: ["map()", "filter()", "forEach()", "push()"],
      correctIndex: 1,
      explanation: "filter() keeps every element for which the callback returns a truthy value.",
    },
    {
      question: "What does strict equality (===) check?",
      options: ["Only value", "Only type", "Both value and type", "Memory reference only for numbers"],
      correctIndex: 2,
      explanation: "=== compares without implicit type coercion, preventing subtle bugs like 0 == \"0\".",
    },
    {
      question: "Which keyword pauses an async function until a Promise settles?",
      options: ["defer", "yield", "await", "sleep"],
      correctIndex: 2,
      explanation: "await pauses execution inside an async function until the Promise resolves or rejects.",
    },
    {
      question: "Why should you prefer const over let when a value is not reassigned?",
      options: [
        "It makes objects deeply immutable",
        "It signals intent and prevents accidental reassignment",
        "It runs in a separate thread",
        "It converts strings to numbers",
      ],
      correctIndex: 1,
      explanation: "const prevents rebinding the variable identifier, making code easier to reason about.",
    },
  ],
  interviewQuestions: [
    {
      question: "What is a closure in JavaScript?",
      answer: "A closure is created when an inner function remembers and can access variables from its outer lexical scope even after the outer function has finished running.",
      level: "Intermediate",
    },
    {
      question: "Explain the event loop in simple terms.",
      answer: "JavaScript executes synchronous code on a call stack. Asynchronous callbacks wait in task and microtask queues; whenever the call stack is empty, the event loop pushes the next microtask (such as resolved Promises) and then macrotask onto the stack.",
      level: "Intermediate",
    },
    {
      question: "What is the difference between null and undefined?",
      answer: "undefined means a variable has been declared but not assigned a value yet. null is an intentional assignment representing 'no value' or an empty object reference.",
      level: "Beginner",
    },
    {
      question: "How does event delegation improve performance?",
      answer: "Instead of attaching listeners to hundreds of child elements, you attach one listener to a parent container and inspect event.target. This cuts memory use and works for dynamically added children.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Core Syntax", description: "Master variables, operators, conditionals, loops, and functions.", topics: ["const/let", "Types", "Functions", "Scope"] },
    { step: 2, title: "Objects & Arrays", description: "Transform data cleanly without mutating originals.", topics: ["Destructuring", "map/filter/reduce", "Spread/rest", "JSON"] },
    { step: 3, title: "DOM & Events", description: "Read elements, respond to actions, and update interfaces.", topics: ["querySelector", "Event listeners", "Delegation", "localStorage"] },
    { step: 4, title: "Async JavaScript", description: "Handle APIs, timers, and concurrent tasks cleanly.", topics: ["Promises", "async/await", "fetch", "try/catch"] },
    { step: 5, title: "Modules & Patterns", description: "Organize larger codebases cleanly.", topics: ["ES modules", "Closures", "Classes", "Error handling"] },
  ],
  projects: {
    beginner: [
      { title: "Interactive Habit Tracker", description: "Create a browser-saved daily checklist with completion counts and reset controls.", skills: ["DOM", "Events", "localStorage"], estimatedTime: "4 hours" },
      { title: "Unit & Tip Calculator", description: "Build a live calculator that formats currencies and updates results on every keystroke.", skills: ["Functions", "Input events", "Formatting"], estimatedTime: "3 hours" },
    ],
    intermediate: [
      { title: "Quiz Engine", description: "Build a timed multiple-choice quiz with instant feedback, progress bar, and saved best scores.", skills: ["State", "Timers", "localStorage"], estimatedTime: "8 hours" },
      { title: "Expense Filter Dashboard", description: "Add category filtering, sorting, and live monthly totals for entered expenses.", skills: ["map/filter/reduce", "DOM rendering"], estimatedTime: "7 hours" },
    ],
    advanced: [
      { title: "Kanban Task Board", description: "Build drag-and-drop task columns with search, labels, undo action, and persistent browser state.", skills: ["Drag & Drop API", "State management", "Event delegation"], estimatedTime: "14 hours" },
    ],
  },
  hasLiveEditor: true,
  starterCode: {
    html: `<div class="app">
  <h2>Quick Task Counter</h2>
  <div class="row">
    <input id="taskInput" type="text" placeholder="Add a learning goal..." />
    <button id="addBtn" type="button">Add</button>
  </div>
  <ul id="list"></ul>
</div>`,
    css: `body {
  font-family: system-ui, sans-serif;
  background: #f8fafc;
  color: #0f172a;
  padding: 1.5rem;
}
.app { max-width: 380px; margin: 0 auto; }
.row { display: flex; gap: 0.5rem; }
input {
  flex: 1;
  padding: 0.55rem 0.75rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.5rem;
}
button {
  background: #4f46e5;
  color: #fff;
  border: 0;
  padding: 0.55rem 1rem;
  border-radius: 0.5rem;
  cursor: pointer;
  font-weight: 600;
}
ul { padding-left: 1.2rem; margin-top: 1rem; }
li { margin-bottom: 0.4rem; }`,
    js: `const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

const items = ["Practice arrays", "Try async/await"];
function render() {
  list.innerHTML = items.map((item) => "<li>" + item + "</li>").join("");
  console.log("Total goals:", items.length);
}
addBtn.addEventListener("click", () => {
  const val = input.value.trim();
  if (!val) return;
  items.push(val);
  input.value = "";
  render();
});
render();`,
  },
};
