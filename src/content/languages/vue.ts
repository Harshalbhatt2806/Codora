import type { LanguageContent } from "@/types/content";

export const vueContent: LanguageContent = {
  slug: "vue",
  name: "Vue",
  shortName: "Vue",
  category: "frontend",
  difficulty: "Beginner",
  estimatedMinutes: 60,
  badgeColor: "#10b981",
  tagline: "Approachable, progressive framework for expressive web UIs.",
  summary:
    "Vue blends HTML-friendly templates, clear single-file components (.vue), and an intuitive reactivity system. You can adopt it incrementally for a single widget or scale it to full single-page applications.",
  uses: [
    "Fast interactive dashboards and admin interfaces",
    "Gradual enhancement of existing HTML pages",
    "Clean single-file components with scoped CSS",
    "Prototyping rich web tools with gentle learning curve",
    "Full-stack apps with routing and centralized state stores",
  ],
  theory: [
    {
      title: "1. Single-File Components (SFCs)",
      content:
        "A .vue file groups <script setup>, <template>, and <style scoped> in one cohesive module. Scoped styles stay isolated to that component without leaking globally.",
      keyPoints: [
        "Use <script setup> for concise Composition API syntax.",
        "Bind attributes dynamically using :src or v-bind.",
        "Attach events with @click or v-on.",
      ],
    },
    {
      title: "2. Reactivity with ref and computed",
      content:
        "ref() wraps values so Vue tracks reads and writes automatically. computed() derives cached values that update only when their dependencies change.",
      keyPoints: [
        "Inside script code, read and write ref values via .value.",
        "Inside <template>, Vue unwraps top-level refs automatically.",
        "Use reactive() when grouping tightly related object fields.",
      ],
    },
    {
      title: "3. Props, Emits & Watchers",
      content:
        "Parent components pass data down through props and listen for child events declared with defineEmits(). Use watch() only for side effects such as saving to localStorage.",
      keyPoints: [
        "Never mutate a prop directly inside a child component.",
        "Use v-model for clean two-way input binding.",
        "Always add :key to v-for loops.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Reactive Study Checklist Component",
      language: "vue",
      code: `<script setup lang="ts">
import { computed, ref } from "vue";

const tasks = ref([
  { id: 1, title: "Learn templates", done: true },
  { id: 2, title: "Practice ref & computed", done: false },
]);

const doneCount = computed(() => tasks.value.filter((t) => t.done).length);
</script>

<template>
  <section class="panel">
    <h3>Progress: {{ doneCount }} / {{ tasks.length }}</h3>
    <ul>
      <li v-for="task in tasks" :key="task.id">
        <label>
          <input v-model="task.done" type="checkbox" />
          {{ task.title }}
        </label>
      </li>
    </ul>
  </section>
</template>`,
      explanation:
        "v-model toggles task.done reactively and doneCount updates automatically whenever any checkbox changes.",
      output: "An interactive checklist displaying live completed count.",
    },
    {
      title: "Saving State Automatically with watch",
      language: "typescript",
      code: `import { ref, watch } from "vue";

const note = ref(localStorage.getItem("quick-note") ?? "");

watch(note, (newValue) => {
  localStorage.setItem("quick-note", newValue);
});`,
      explanation:
        "watch observes changes to note and syncs the updated value straight into browser storage.",
      output: "Any edit to note persists across browser refreshes.",
    },
  ],
  cheatSheet: [
    { topic: "Ref state", syntax: "const count = ref(0);", note: "Access via count.value in JS" },
    { topic: "Computed", syntax: "const double = computed(() => count.value * 2);", note: "Cached derived value" },
    { topic: "Condition", syntax: "v-if / v-else-if / v-else", note: "Toggles DOM elements" },
    { topic: "Loop", syntax: "v-for=\"item in items\" :key=\"item.id\"", note: "Keyed list rendering" },
    { topic: "Two-way bind", syntax: "v-model=\"query\"", note: "Syncs form controls" },
    { topic: "Scoped CSS", syntax: "<style scoped>...</style>", note: "Isolates component styles" },
  ],
  quiz: [
    {
      question: "Inside <script setup>, how do you update a value created with ref(0)?",
      options: ["count = 1", "count.value = 1", "setCount(1)", "count.set(1)"],
      correctIndex: 1,
      explanation: "Refs expose their reactive value via the .value property in JavaScript/TypeScript code.",
    },
    {
      question: "What is the main difference between v-if and v-show?",
      options: [
        "v-if toggles CSS display; v-show deletes the DOM node",
        "v-if adds/removes the DOM node; v-show toggles CSS display",
        "They are identical",
        "v-show only works on images",
      ],
      correctIndex: 1,
      explanation: "v-if conditionally mounts/unmounts elements, whereas v-show keeps them mounted and toggles display: none.",
    },
    {
      question: "What does <style scoped> do in a Single-File Component?",
      options: [
        "Loads styles faster from disk",
        "Limits CSS rules so they apply only to that component",
        "Disables dark mode",
        "Removes media queries",
      ],
      correctIndex: 1,
      explanation: "Scoped styles add unique data attributes so rules do not accidentally leak to other components.",
    },
    {
      question: "When should you use computed() instead of a plain method?",
      options: [
        "When you want to fetch data",
        "When deriving a value that should be cached until dependencies change",
        "When mutating props",
        "When registering routes",
      ],
      correctIndex: 1,
      explanation: "Computed properties cache results and only re-evaluate when their reactive dependencies change.",
    },
  ],
  interviewQuestions: [
    {
      question: "Compare Composition API and Options API.",
      answer: "Options API organizes code by option type (data, methods, computed). Composition API groups related logic together inside functions/composables, improving reuse and TypeScript inference.",
      level: "Beginner",
    },
    {
      question: "Why might destructuring a reactive() object break reactivity?",
      answer: "Destructuring copies plain primitive values out of the Proxy wrapper. Use toRefs() or stick to ref() values to preserve reactive connections.",
      level: "Intermediate",
    },
    {
      question: "When do you use watch versus watchEffect?",
      answer: "watch tracks explicit sources and provides both old and new values lazily. watchEffect runs immediately and tracks any reactive source read inside its callback automatically.",
      level: "Intermediate",
    },
    {
      question: "How do composables improve large Vue codebases?",
      answer: "Composables are reusable functions (like useTheme or usePagination) that encapsulate reactive state, computed properties, and lifecycle hooks cleanly across many components.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Templates & Directives", description: "Master interpolation, v-if, v-for, v-model, and events.", topics: ["v-bind", "v-on", "v-for", "v-model"] },
    { step: 2, title: "Composition API", description: "Build logic cleanly with ref, reactive, and computed.", topics: ["<script setup>", "ref", "computed", "watch"] },
    { step: 3, title: "Component Communication", description: "Compose maintainable component trees.", topics: ["Props", "Emits", "Slots", "Provide/Inject"] },
    { step: 4, title: "Routing & State Stores", description: "Coordinate multi-page apps effortlessly.", topics: ["Client routing", "Stores", "Composables"] },
    { step: 5, title: "Testing & Optimization", description: "Deliver polished production interfaces.", topics: ["Async components", "Transitions", "Component tests"] },
  ],
  projects: {
    beginner: [
      { title: "Flashcard Study Deck", description: "Flip study cards, shuffle decks, and track known cards right in the browser.", skills: ["ref", "v-if", "Transitions"], estimatedTime: "4 hours" },
    ],
    intermediate: [
      { title: "Bookmark Organizer", description: "Save tagged links with live search, category pills, and browser persistence.", skills: ["computed", "watch", "localStorage"], estimatedTime: "8 hours" },
    ],
    advanced: [
      { title: "Course Schedule Builder", description: "Drag or assign modules into weekly study slots with conflict warnings and hour summaries.", skills: ["Composables", "Stores", "Drag & Drop"], estimatedTime: "14 hours" },
    ],
  },
};
