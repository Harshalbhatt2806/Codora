import type { LanguageContent } from "@/types/content";

export const reactContent: LanguageContent = {
  slug: "react",
  name: "React",
  shortName: "React",
  category: "frontend",
  difficulty: "Intermediate",
  estimatedMinutes: 70,
  badgeColor: "#06b6d4",
  tagline: "Build fast, modular user interfaces from reusable components.",
  summary:
    "React is a component-based JavaScript library for crafting interactive UIs. You describe how the screen should look for any given state, and React efficiently updates only the parts of the page that change.",
  uses: [
    "Single-page web apps and interactive dashboards",
    "Reusable component libraries and design systems",
    "Data-heavy SaaS workspaces with live filtering and state",
    "Full-stack web apps paired with modern meta-frameworks",
    "Shared concepts that transfer directly to mobile development",
  ],
  theory: [
    {
      title: "1. Components, JSX, and Props",
      content:
        "Components are plain JavaScript functions returning JSX markup. Data flows downward from parent to child through read-only props, keeping components predictable and easy to reuse.",
      keyPoints: [
        "Always capitalize component names (for example <LessonCard />).",
        "Always provide stable unique key props when rendering lists.",
        "Keep components focused on one clear job.",
      ],
    },
    {
      title: "2. State & Re-rendering",
      content:
        "The useState hook lets components remember values across renders. Never mutate state arrays or objects directly — always pass a new copy so React detects the change and updates the UI.",
      keyPoints: [
        "Use functional updates setCount(c => c + 1) when deriving from previous state.",
        "Compute derived values during render instead of duplicating them in state.",
        "Lift state up to the closest shared parent when siblings need to coordinate.",
      ],
    },
    {
      title: "3. Side Effects & Custom Hooks",
      content:
        "useEffect synchronizes a component with external systems such as timers, browser storage, or network APIs. Extracting repeated hook logic into custom hooks (useLocalStorage, useDebounce) keeps components clean.",
      keyPoints: [
        "Return a cleanup function from useEffect to cancel timers or subscriptions.",
        "Only call hooks at the top level of components or custom hooks.",
        "Keep dependency arrays accurate and minimal.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Interactive Counter & Bookmark Toggle",
      language: "tsx",
      code: `import { useState } from "react";

interface LessonCardProps {
  title: string;
  minutes: number;
}

export function LessonCard({ title, minutes }: LessonCardProps) {
  const [saved, setSaved] = useState(false);

  return (
    <article className="card">
      <h3>{title}</h3>
      <p>{minutes} min read</p>
      <button type="button" onClick={() => setSaved((prev) => !prev)}>
        {saved ? "Bookmarked" : "Save Lesson"}
      </button>
    </article>
  );
}`,
      explanation:
        "The component receives immutable props (title, minutes) and tracks interactive bookmark state locally using useState.",
      output: "A card whose button toggles cleanly between Save Lesson and Bookmarked.",
    },
    {
      title: "Rendering a Filtered List with Keys",
      language: "tsx",
      code: `import { useState } from "react";

const TOPICS = ["HTML", "CSS", "JavaScript", "React"];

export function TopicFilter() {
  const [query, setQuery] = useState("");
  const visible = TOPICS.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter topics..."
      />
      <ul>
        {visible.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
    </div>
  );
}`,
      explanation:
        "visible is derived directly from query during render — no redundant useEffect or second state array needed.",
      output: "A live-filtering list that updates on every keystroke.",
    },
  ],
  cheatSheet: [
    { topic: "State hook", syntax: "const [val, setVal] = useState(initial);", note: "Stores reactive component state" },
    { topic: "Effect hook", syntax: "useEffect(() => { ... return cleanup; }, [deps]);", note: "Syncs with external systems" },
    { topic: "Context", syntax: "const theme = useContext(ThemeContext);", note: "Shares state without prop drilling" },
    { topic: "Memo value", syntax: "const sorted = useMemo(() => ..., [list]);", note: "Caches expensive calculations" },
    { topic: "DOM ref", syntax: "const ref = useRef<HTMLInputElement>(null);", note: "Persists value without re-render" },
    { topic: "List key", syntax: "items.map(i => <Item key={i.id} />)", note: "Use stable unique IDs" },
  ],
  quiz: [
    {
      question: "Why should each item in a rendered React list have a stable key prop?",
      options: [
        "To style odd and even rows",
        "To help React track which items changed, moved, or were removed",
        "To make API requests faster",
        "To encrypt list values",
      ],
      correctIndex: 1,
      explanation: "Stable keys let React reconcile list changes accurately without resetting item state.",
    },
    {
      question: "Which hook should you use to store a value whose updates trigger a re-render?",
      options: ["useRef", "useState", "useId", "useCallback"],
      correctIndex: 1,
      explanation: "Calling the setter from useState schedules a component re-render with the new value.",
    },
    {
      question: "Where is it valid to call React hooks?",
      options: [
        "Inside loops and conditionals",
        "Inside regular helper functions",
        "At the top level of function components or custom hooks",
        "Inside class constructors",
      ],
      correctIndex: 2,
      explanation: "React relies on consistent hook call order across every render.",
    },
    {
      question: "What is the best way to handle a value derived purely from existing state?",
      options: [
        "Store it in another useState and update via useEffect",
        "Compute it directly during render",
        "Put it inside localStorage",
        "Mutate props directly",
      ],
      correctIndex: 1,
      explanation: "Computing derived data during render eliminates stale state and unnecessary extra renders.",
    },
  ],
  interviewQuestions: [
    {
      question: "What is the Virtual DOM and reconciliation?",
      answer: "React keeps a lightweight in-memory tree describing the UI. When state changes, it compares the new tree with the previous one (reconciliation) and applies only minimal updates to the real DOM.",
      level: "Beginner",
    },
    {
      question: "Explain controlled vs uncontrolled form inputs.",
      answer: "A controlled input's value is driven by React state and updated via onChange. An uncontrolled input manages its own value inside the DOM and is read on demand using a ref or FormData.",
      level: "Intermediate",
    },
    {
      question: "When does useEffect's cleanup function run?",
      answer: "It runs right before the effect re-runs due to changed dependencies, and once more when the component unmounts.",
      level: "Intermediate",
    },
    {
      question: "How do you avoid unnecessary re-renders in large component trees?",
      answer: "Colocate state close to where it is used, split large components, memoize expensive calculations with useMemo, and pass stable callbacks to React.memo children only after profiling confirms a bottleneck.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "JSX & Components", description: "Compose UI with functional components and typed props.", topics: ["JSX", "Props", "Conditional render", "Keys"] },
    { step: 2, title: "State & Forms", description: "Handle user interaction cleanly with immutable updates.", topics: ["useState", "Controlled inputs", "Lifting state"] },
    { step: 3, title: "Effects & Custom Hooks", description: "Integrate storage, timers, and data fetching safely.", topics: ["useEffect", "Cleanup", "Custom hooks"] },
    { step: 4, title: "Shared State & Routing", description: "Scale multi-page apps cleanly.", topics: ["Context API", "useReducer", "Client routing"] },
    { step: 5, title: "Performance & Testing", description: "Keep complex UIs fast and dependable.", topics: ["useMemo", "Code splitting", "Component tests"] },
  ],
  projects: {
    beginner: [
      { title: "Markdown Note Pad", description: "Create, edit, search, and pin quick notes saved to localStorage.", skills: ["useState", "useEffect", "Controlled inputs"], estimatedTime: "5 hours" },
    ],
    intermediate: [
      { title: "Pomodoro Focus Dashboard", description: "Build a customizable timer with session history charts, sound toggle, and task tags.", skills: ["Timers", "Custom hooks", "Context"], estimatedTime: "10 hours" },
      { title: "Recipe Explorer UI", description: "Search, filter by dietary tags, save favorites, and inspect ingredient scaling controls.", skills: ["Derived state", "Filtering", "Bookmarks"], estimatedTime: "9 hours" },
    ],
    advanced: [
      { title: "Browser Budget Planner", description: "Track categories, recurring bills, monthly trends, and CSV import/export with zero backend.", skills: ["useReducer", "Context", "Performance"], estimatedTime: "16 hours" },
    ],
  },
};
