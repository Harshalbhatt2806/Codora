import type { LibraryCategoryId, LibraryCategoryMeta, LibraryEntry } from "@/types/extras";

export const LIBRARY_CATEGORIES: LibraryCategoryMeta[] = [
  { id: "web", name: "Web", description: "Routing, state, HTTP, validation, and browser charts." },
  { id: "animation-ui", name: "Animation & UI", description: "Motion engines, 3D scenes, vector animations, and UI primitives." },
  { id: "backend", name: "Backend", description: "HTTP servers, ORMs, ODMs, and real-time sockets." },
  { id: "python-ai", name: "Python & AI", description: "Numerical computing, dataframes, plots, and ML frameworks." },
  { id: "testing", name: "Testing", description: "Unit tests, fast runners, and end-to-end browser verification." },
];

export const ALL_LIBRARIES: LibraryEntry[] = [
  // Web (6)
  {
    slug: "react-router",
    name: "React Router",
    category: "web",
    language: "TypeScript / JS",
    accent: "#ef4444",
    summary: "Declarative client-side routing, nested layouts, loaders, and navigation guards for React apps.",
    install: "npm install react-router",
    exampleLanguage: "tsx",
    example: `import { BrowserRouter, Routes, Route, Link } from "react-router";

export function App() {
  return (
    <BrowserRouter>
      <nav><Link to="/">Home</Link> · <Link to="/about">About</Link></nav>
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/about" element={<h1>About</h1>} />
      </Routes>
    </BrowserRouter>
  );
}`,
    projectIdea: "Multi-view documentation browser with nested sidebar layouts and URL-synced filters.",
    docsUrl: "https://reactrouter.com/",
  },
  {
    slug: "redux-toolkit",
    name: "Redux Toolkit",
    category: "web",
    language: "TypeScript / JS",
    accent: "#7c3aed",
    summary: "Official, batteries-included way to manage predictable global app state with slices and immutable updates.",
    install: "npm install @reduxjs/toolkit react-redux",
    exampleLanguage: "ts",
    example: `import { createSlice, configureStore } from "@reduxjs/toolkit";

const counter = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1; },
  },
});

export const { increment } = counter.actions;
export const store = configureStore({ reducer: { counter: counter.reducer } });`,
    projectIdea: "Shopping cart & checkout state workspace with undo/redo actions and saved filters.",
    docsUrl: "https://redux-toolkit.js.org/",
  },
  {
    slug: "axios",
    name: "Axios",
    category: "web",
    language: "JavaScript / Node",
    accent: "#6366f1",
    summary: "Promise-based HTTP client featuring base instances, request/response interceptors, and clean error handling.",
    install: "npm install axios",
    exampleLanguage: "ts",
    example: `import axios from "axios";

const api = axios.create({ baseURL: "/api", timeout: 5000 });
const { data } = await api.get("/courses");
console.log(data);`,
    projectIdea: "API tester dashboard with request presets, timing badges, and auth header interceptors.",
    docsUrl: "https://axios-http.com/docs/intro",
  },
  {
    slug: "zod",
    name: "Zod",
    category: "web",
    language: "TypeScript",
    accent: "#2563eb",
    summary: "TypeScript-first schema validation that verifies runtime inputs and infers static types automatically.",
    install: "npm install zod",
    exampleLanguage: "ts",
    example: `import { z } from "zod";

const CourseSchema = z.object({
  title: z.string().min(2),
  minutes: z.number().int().positive(),
});

const parsed = CourseSchema.parse({ title: "Zod", minutes: 20 });
console.log(parsed);`,
    projectIdea: "Typed config & environment variable validator with clear field-level error hints.",
    docsUrl: "https://zod.dev/",
  },
  {
    slug: "chart-js",
    name: "Chart.js",
    category: "web",
    language: "JavaScript",
    accent: "#ec4899",
    summary: "Simple, responsive HTML5 canvas charts for bars, lines, doughnuts, radars, and smooth tooltips.",
    install: "npm install chart.js",
    exampleLanguage: "js",
    example: `import Chart from "chart.js/auto";

new Chart(document.getElementById("studyChart"), {
  type: "bar",
  data: {
    labels: ["Mon", "Tue", "Wed"],
    datasets: [{ label: "Minutes", data: [30, 45, 25] }],
  },
});`,
    projectIdea: "Personal habit and study-hour tracker with weekly comparison charts.",
    docsUrl: "https://www.chartjs.org/docs/latest/",
  },
  {
    slug: "d3-js",
    name: "D3.js",
    category: "web",
    language: "JavaScript",
    accent: "#f97316",
    summary: "Low-level data visualization library binding arbitrary data to interactive SVG, Canvas, and custom layouts.",
    install: "npm install d3",
    exampleLanguage: "js",
    example: `import * as d3 from "d3";

const scale = d3.scaleLinear().domain([0, 100]).range([0, 320]);
console.log(scale(75)); // 240`,
    projectIdea: "Interactive force-directed topic graph mapping prerequisite skills across courses.",
    docsUrl: "https://d3js.org/",
  },

  // Animation & UI (5)
  {
    slug: "gsap",
    name: "GSAP",
    category: "animation-ui",
    language: "JavaScript",
    accent: "#16a34a",
    summary: "High-performance timeline animation library with ScrollTrigger, easing control, and reduced-motion matchMedia.",
    install: "npm install gsap",
    exampleLanguage: "ts",
    example: `import gsap from "gsap";

gsap.from(".card", {
  y: 24,
  opacity: 0,
  stagger: 0.08,
  duration: 0.6,
  ease: "power3.out",
});`,
    projectIdea: "Scroll-choreographed product story page with pinned timeline chapters.",
    docsUrl: "https://gsap.com/docs/v3/",
  },
  {
    slug: "motion",
    name: "Motion",
    category: "animation-ui",
    language: "React / JS",
    accent: "#eab308",
    summary: "Expressive spring-based animation toolkit supporting layout transitions, gestures, and exit animations.",
    install: "npm install motion",
    exampleLanguage: "tsx",
    example: `import { motion } from "motion/react";

export function PopCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
    >
      Smooth card
    </motion.div>
  );
}`,
    projectIdea: "Animated Kanban board with shared-element tab pills and layout reordering.",
    docsUrl: "https://motion.dev/docs",
  },
  {
    slug: "three-js",
    name: "Three.js",
    category: "animation-ui",
    language: "JavaScript / WebGL",
    accent: "#0f766e",
    summary: "Approachable 3D rendering engine built on WebGL for interactive meshes, lighting, shaders, and scenes.",
    install: "npm install three",
    exampleLanguage: "js",
    example: `import * as THREE from "three";

const scene = new THREE.Scene();
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshStandardMaterial({ color: 0x2dd4bf });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);`,
    projectIdea: "Interactive 3D solar system or rotating algorithm visualizer inside a hero canvas.",
    docsUrl: "https://threejs.org/docs/",
  },
  {
    slug: "lottie",
    name: "Lottie",
    category: "animation-ui",
    language: "Web / Mobile",
    accent: "#06b6d4",
    summary: "Renders crisp, lightweight vector JSON animations smoothly across browsers and mobile apps.",
    install: "npm install lottie-web",
    exampleLanguage: "js",
    example: `import lottie from "lottie-web";

lottie.loadAnimation({
  container: document.getElementById("badge"),
  renderer: "svg",
  loop: false,
  autoplay: true,
  path: "/animations/success.json",
});`,
    projectIdea: "Onboarding flow featuring crisp vector illustrations and success micro-animations.",
    docsUrl: "https://airbnb.io/lottie/",
  },
  {
    slug: "shadcn-ui",
    name: "shadcn/ui",
    category: "animation-ui",
    language: "React / Tailwind",
    accent: "#64748b",
    summary: "Copy-paste accessible UI component primitives you own directly in your repo and style with Tailwind CSS.",
    install: "npx shadcn@latest init",
    exampleLanguage: "tsx",
    example: `import { Button } from "@/components/ui/button";

export function Actions() {
  return <Button variant="default">Save Progress</Button>;
}`,
    projectIdea: "Custom themeable admin workspace with command palette, dialogs, and data tables.",
    docsUrl: "https://ui.shadcn.com/docs",
  },

  // Backend (5)
  {
    slug: "express",
    name: "Express",
    category: "backend",
    language: "Node.js / JS",
    accent: "#475569",
    summary: "Minimal, flexible HTTP framework for Node.js REST APIs, middleware pipelines, and JSON services.",
    install: "npm install express",
    exampleLanguage: "js",
    example: `import express from "express";

const app = express();
app.use(express.json());
app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.listen(4000);`,
    projectIdea: "Modular notes REST API with validation middleware, pagination, and rate limiting.",
    docsUrl: "https://expressjs.com/",
  },
  {
    slug: "prisma",
    name: "Prisma",
    category: "backend",
    language: "TypeScript / Node",
    accent: "#0ea5e9",
    summary: "Type-safe ORM with declarative schemas, clean migrations, and autocompleted SQL queries.",
    install: "npm install prisma @prisma/client",
    exampleLanguage: "ts",
    example: `import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const lessons = await prisma.lesson.findMany({
  where: { published: true },
  take: 10,
});`,
    projectIdea: "Course bookmarking API backed by PostgreSQL with versioned schema migrations.",
    docsUrl: "https://www.prisma.io/docs",
  },
  {
    slug: "mongoose",
    name: "Mongoose",
    category: "backend",
    language: "Node.js / MongoDB",
    accent: "#15803d",
    summary: "Schema-based object modeling layer for MongoDB with validation, middleware hooks, and typed queries.",
    install: "npm install mongoose",
    exampleLanguage: "js",
    example: `import mongoose from "mongoose";

const NoteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  tags: [String],
}, { timestamps: true });

export const Note = mongoose.model("Note", NoteSchema);`,
    projectIdea: "Tagged snippet vault with text indexes, validation rules, and aggregation summaries.",
    docsUrl: "https://mongoosejs.com/docs/",
  },
  {
    slug: "socket-io",
    name: "Socket.IO",
    category: "backend",
    language: "Node.js / Web",
    accent: "#0f172a",
    summary: "Low-latency bidirectional event communication with rooms, broadcasts, and automatic reconnects.",
    install: "npm install socket.io socket.io-client",
    exampleLanguage: "js",
    example: `io.on("connection", (socket) => {
  socket.on("join-room", (room) => socket.join(room));
  socket.on("message", ({ room, text }) => {
    io.to(room).emit("message", { text });
  });
});`,
    projectIdea: "Live study room whiteboard with presence indicators and instant chat messages.",
    docsUrl: "https://socket.io/docs/v4/",
  },
  {
    slug: "sqlalchemy",
    name: "SQLAlchemy",
    category: "backend",
    language: "Python",
    accent: "#dc2626",
    summary: "Powerful Python SQL toolkit and ORM offering full relational control, sessions, and async support.",
    install: "pip install sqlalchemy",
    exampleLanguage: "python",
    example: `from sqlalchemy import select
from sqlalchemy.orm import Session

def list_published(session: Session, Lesson):
    stmt = select(Lesson).where(Lesson.published.is_(True)).limit(20)
    return session.scalars(stmt).all()`,
    projectIdea: "Expense tracker backend with SQLite/PostgreSQL migrations and monthly SQL rollups.",
    docsUrl: "https://docs.sqlalchemy.org/",
  },

  // Python & AI (6)
  {
    slug: "numpy",
    name: "NumPy",
    category: "python-ai",
    language: "Python",
    accent: "#0284c7",
    summary: "Fast N-dimensional arrays, vectorized math, linear algebra, and random sampling powering Python science.",
    install: "pip install numpy",
    exampleLanguage: "python",
    example: `import numpy as np

scores = np.array([78, 85, 92, 95])
print("Mean:", scores.mean(), "Std:", round(scores.std(), 2))`,
    projectIdea: "Image grayscale/blur matrix transformer using pure vectorized array slices.",
    docsUrl: "https://numpy.org/doc/",
  },
  {
    slug: "pandas",
    name: "Pandas",
    category: "python-ai",
    language: "Python",
    accent: "#4338ca",
    summary: "Expressive DataFrames for loading CSV/JSON, cleaning missing values, grouping, and time-series analysis.",
    install: "pip install pandas",
    exampleLanguage: "python",
    example: `import pandas as pd

df = pd.DataFrame({"topic": ["SQL", "SQL", "Go"], "min": [20, 40, 35]})
print(df.groupby("topic")["min"].sum())`,
    projectIdea: "Automated CSV expense analyzer generating monthly category breakdowns.",
    docsUrl: "https://pandas.pydata.org/docs/",
  },
  {
    slug: "matplotlib",
    name: "Matplotlib",
    category: "python-ai",
    language: "Python",
    accent: "#0891b2",
    summary: "Flexible plotting engine producing line charts, histograms, scatter plots, and exportable high-DPI figures.",
    install: "pip install matplotlib",
    exampleLanguage: "python",
    example: `import matplotlib.pyplot as plt

plt.plot(["Mon", "Tue", "Wed"], [25, 45, 60], marker="o")
plt.title("Daily Study Minutes")
plt.savefig("progress.png")`,
    projectIdea: "CLI script turning weekly learning logs into printable visual progress PNGs.",
    docsUrl: "https://matplotlib.org/stable/index.html",
  },
  {
    slug: "scikit-learn",
    name: "scikit-learn",
    category: "python-ai",
    language: "Python",
    accent: "#f59e0b",
    summary: "Clean, unified API for classification, regression, clustering, preprocessing, and model evaluation.",
    install: "pip install scikit-learn",
    exampleLanguage: "python",
    example: `from sklearn.linear_model import LinearRegression
import numpy as np

X = np.array([[1], [2], [3], [4]])
y = np.array([2, 4, 6, 8])
model = LinearRegression().fit(X, y)
print(model.predict([[5]]))`,
    projectIdea: "House-price or study-score baseline predictor with train/test split metrics.",
    docsUrl: "https://scikit-learn.org/stable/",
  },
  {
    slug: "tensorflow",
    name: "TensorFlow",
    category: "python-ai",
    language: "Python",
    accent: "#ea580c",
    summary: "End-to-end deep learning platform for building, training, exporting, and serving neural networks.",
    install: "pip install tensorflow",
    exampleLanguage: "python",
    example: `import tensorflow as tf

model = tf.keras.Sequential([
    tf.keras.layers.Dense(16, activation="relu", input_shape=(4,)),
    tf.keras.layers.Dense(1),
])
model.compile(optimizer="adam", loss="mse")`,
    projectIdea: "Handwritten digit classifier trained on benchmark datasets with accuracy plots.",
    docsUrl: "https://www.tensorflow.org/api_docs",
  },
  {
    slug: "pytorch",
    name: "PyTorch",
    category: "python-ai",
    language: "Python",
    accent: "#dc2626",
    summary: "Dynamic-graph deep learning framework favored for research clarity, autograd, and GPU acceleration.",
    install: "pip install torch",
    exampleLanguage: "python",
    example: `import torch
import torch.nn as nn

layer = nn.Linear(4, 2)
x = torch.randn(3, 4)
print(layer(x).shape)  # torch.Size([3, 2])`,
    projectIdea: "Small sentiment text classifier using embeddings and a clean training loop.",
    docsUrl: "https://pytorch.org/docs/stable/index.html",
  },

  // Testing (4)
  {
    slug: "jest",
    name: "Jest",
    category: "testing",
    language: "JavaScript / TS",
    accent: "#9f1239",
    summary: "All-in-one JavaScript test runner with assertions, spies, mocks, coverage reports, and snapshots.",
    install: "npm install -D jest",
    exampleLanguage: "js",
    example: `const add = (a, b) => a + b;

test("adds two numbers", () => {
  expect(add(2, 3)).toBe(5);
});`,
    projectIdea: "Test suite covering edge cases for a pure utility library with 100% branch coverage.",
    docsUrl: "https://jestjs.io/docs/getting-started",
  },
  {
    slug: "vitest",
    name: "Vitest",
    category: "testing",
    language: "TypeScript / JS",
    accent: "#65a30d",
    summary: "Blazing fast modern test runner with native ESM/TypeScript support and Jest-compatible APIs.",
    install: "npm install -D vitest",
    exampleLanguage: "ts",
    example: `import { describe, expect, it } from "vitest";

describe("slugify", () => {
  it("lowercases words", () => {
    expect("Hello World".toLowerCase().replace(" ", "-")).toBe("hello-world");
  });
});`,
    projectIdea: "Fast watch-mode unit tests for React hooks and localStorage helpers.",
    docsUrl: "https://vitest.dev/guide/",
  },
  {
    slug: "pytest",
    name: "Pytest",
    category: "testing",
    language: "Python",
    accent: "#0284c7",
    summary: "Expressive Python testing framework with plain assert statements, fixtures, and parameterized tests.",
    install: "pip install pytest",
    exampleLanguage: "python",
    example: `import pytest

@pytest.mark.parametrize("n,expected", [(2, True), (3, False)])
def test_is_even(n, expected):
    assert (n % 2 == 0) is expected`,
    projectIdea: "Parameterized validation test suite for a CSV parser and CLI tool.",
    docsUrl: "https://docs.pytest.org/en/stable/",
  },
  {
    slug: "playwright",
    name: "Playwright",
    category: "testing",
    language: "TS / JS / Python",
    accent: "#16a34a",
    summary: "Reliable cross-browser end-to-end testing, auto-waiting locators, traces, and visual checks.",
    install: "npm init playwright@latest",
    exampleLanguage: "ts",
    example: `import { test, expect } from "@playwright/test";

test("home page loads", async ({ page }) => {
  await page.goto("http://localhost:3000");
  await expect(page.getByRole("heading").first()).toBeVisible();
});`,
    projectIdea: "Automated smoke test checking navigation, dark mode toggle, search, and quizzes.",
    docsUrl: "https://playwright.dev/docs/intro",
  },
];

export function getLibraryCategory(id: LibraryCategoryId): LibraryCategoryMeta | undefined {
  return LIBRARY_CATEGORIES.find((c) => c.id === id);
}
