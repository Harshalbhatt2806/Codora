import type { LanguageContent } from "@/types/content";

export const cssContent: LanguageContent = {
  slug: "css",
  name: "CSS",
  shortName: "CSS",
  category: "frontend",
  difficulty: "Beginner",
  estimatedMinutes: 60,
  badgeColor: "#2563eb",
  tagline: "Style, layout, and animate responsive interfaces.",
  summary:
    "CSS (Cascading Style Sheets) controls how HTML elements look on screens of every size. From color tokens and typography to Flexbox, CSS Grid, responsive media queries, and smooth animations, CSS transforms plain structure into polished user experiences.",
  uses: [
    "Designing responsive layouts for phones, tablets, and desktops",
    "Building reusable theme systems with custom properties (variables)",
    "Creating smooth hover effects, transitions, and keyframe animations",
    "Implementing dark mode and high-contrast accessible color schemes",
    "Printing clean reports and documents with @media print styles",
  ],
  theory: [
    {
      title: "1. The Box Model & Sizing",
      content:
        "Every HTML element is a rectangular box made of content, padding, border, and margin. Setting box-sizing: border-box makes width and height include padding and border, which prevents unexpected layout overflow.",
      keyPoints: [
        "Use padding for internal breathing room and margin for space between elements.",
        "Apply *, *::before, *::after { box-sizing: border-box; } globally.",
        "Use rem units for typography and spacing to respect user font preferences.",
      ],
    },
    {
      title: "2. Flexbox vs CSS Grid",
      content:
        "Flexbox excels at one-dimensional layouts (a single row or column), such as navbars and button groups. CSS Grid excels at two-dimensional layouts (rows and columns together), such as dashboards, galleries, and full-page shells.",
      keyPoints: [
        "Combine gap with Flexbox or Grid instead of messy directional margins.",
        "grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)) builds responsive grids without media queries.",
        "Use justify-content for the main axis and align-items for the cross axis.",
      ],
    },
    {
      title: "3. Custom Properties & Reduced Motion",
      content:
        "CSS variables (--primary, --surface) centralize themes so dark mode only needs to override variable values. Always wrap intense transitions inside prefers-reduced-motion checks so sensitive users stay comfortable.",
      keyPoints: [
        "Define global tokens on :root and override them on .dark.",
        "Animate transform and opacity for smooth 60fps performance.",
        "Respect @media (prefers-reduced-motion: reduce) in every stylesheet.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Responsive Auto-Fit Card Grid",
      language: "css",
      code: `:root {
  --card-bg: #ffffff;
  --card-border: #e2e8f0;
  --accent: #0d9488;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.25rem;
}

.card {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 1rem;
  padding: 1.5rem;
  transition: transform 200ms ease, border-color 200ms ease;
}

.card:hover {
  transform: translateY(-4px);
  border-color: var(--accent);
}`,
      explanation:
        "auto-fit with minmax(220px, 1fr) automatically wraps cards across screen sizes. Custom properties keep colors easy to swap for theming.",
      output: "A responsive multi-column card grid with smooth lift-on-hover transitions.",
    },
    {
      title: "Centered Navigation Bar with Flexbox",
      language: "css",
      code: `.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.9rem 1.5rem;
}

.nav-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

@media (max-width: 640px) {
  .navbar {
    flex-direction: column;
    align-items: flex-start;
  }
}`,
      explanation:
        "Flexbox keeps the brand and navigation links cleanly aligned on desktop and stacks them naturally on narrow mobile screens.",
      output: "A flexible top navigation bar that adapts cleanly at 640px.",
    },
  ],
  cheatSheet: [
    { topic: "Box sizing", syntax: "box-sizing: border-box;", note: "Includes padding/border inside width" },
    { topic: "Flex row", syntax: "display: flex; gap: 1rem; align-items: center;", note: "One-dimensional layout" },
    { topic: "Responsive grid", syntax: "grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));", note: "Fluid card columns" },
    { topic: "Custom property", syntax: ":root { --primary: #0d9488; }", note: "Read using var(--primary)" },
    { topic: "Fluid font size", syntax: "font-size: clamp(1.5rem, 4vw, 3rem);", note: "Scales smoothly between bounds" },
    { topic: "Reduced motion", syntax: "@media (prefers-reduced-motion: reduce) { ... }", note: "Disables intense animations" },
  ],
  quiz: [
    {
      question: "What does box-sizing: border-box change?",
      options: [
        "It adds a visible border to all elements",
        "It includes padding and border inside an element's declared width and height",
        "It removes default margins",
        "It enables Flexbox",
      ],
      correctIndex: 1,
      explanation: "With border-box, setting width: 300px guarantees the total rendered box width stays 300px even with padding and borders.",
    },
    {
      question: "Which layout module is designed for two-dimensional rows and columns?",
      options: ["Float", "Inline-block", "CSS Grid", "Position sticky"],
      correctIndex: 2,
      explanation: "CSS Grid natively manages both rows and columns at the same time.",
    },
    {
      question: "Which properties are generally smoothest to animate?",
      options: ["width and height", "top and left", "transform and opacity", "margin and padding"],
      correctIndex: 2,
      explanation: "transform and opacity avoid expensive layout recalculations and run smoothly on the compositor thread.",
    },
    {
      question: "How do you declare a CSS custom property named primary?",
      options: ["$primary: blue;", "--primary: blue;", "@primary: blue;", "var-primary: blue;"],
      correctIndex: 1,
      explanation: "CSS custom properties start with a double dash (--) and are accessed using var(--primary).",
    },
  ],
  interviewQuestions: [
    {
      question: "Explain CSS specificity order.",
      answer: "Specificity prioritizes inline styles, then ID selectors (#id), then class/attribute/pseudo-class selectors (.card, :hover), and finally element/pseudo-element selectors (p, ::before). Later rules win on a tie.",
      level: "Beginner",
    },
    {
      question: "When should you pick Flexbox over CSS Grid?",
      answer: "Use Flexbox when aligning items along a single axis (navbars, toolbars, stacked cards). Use CSS Grid when you want explicit control over both rows and columns simultaneously.",
      level: "Beginner",
    },
    {
      question: "What is a stacking context and how is it created?",
      answer: "A stacking context groups elements along the z-axis. It is created by properties such as position with a non-auto z-index, opacity below 1, transform, filter, or isolation: isolate.",
      level: "Intermediate",
    },
    {
      question: "How do clamp(), min(), and max() reduce media queries?",
      answer: "They let typography, padding, and container widths scale continuously within safe minimum and maximum bounds based on viewport units, minimizing abrupt breakpoint jumps.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Selectors & Box Model", description: "Master specificity, colors, fonts, borders, padding, and margin.", topics: ["Selectors", "Specificity", "Border-box", "Units"] },
    { step: 2, title: "Flexbox Layout", description: "Align items horizontally and vertically without hacks.", topics: ["flex-direction", "justify-content", "align-items", "gap"] },
    { step: 3, title: "CSS Grid", description: "Design fluid dashboards, galleries, and full page grids.", topics: ["grid-template", "fr unit", "auto-fit/minmax", "Areas"] },
    { step: 4, title: "Responsive Design", description: "Adapt interfaces seamlessly across viewports and themes.", topics: ["Media queries", "clamp()", "Custom properties", "Dark mode"] },
    { step: 5, title: "Motion & Polish", description: "Add tasteful transitions and accessible animations.", topics: ["Transitions", "Keyframes", "Transforms", "prefers-reduced-motion"] },
  ],
  projects: {
    beginner: [
      { title: "Pricing Table UI", description: "Design a responsive three-tier pricing layout highlighting the recommended plan with crisp spacing.", skills: ["Flexbox", "Grid", "Variables"], estimatedTime: "3 hours" },
      { title: "Dark & Light Theme Card", description: "Create a profile card that flips cleanly between light and dark palettes using CSS variables.", skills: ["Custom properties", "Transitions"], estimatedTime: "2 hours" },
    ],
    intermediate: [
      { title: "Responsive Editorial Layout", description: "Build a magazine-style layout with a sticky sidebar, featured grid lead, and print-ready styles.", skills: ["CSS Grid", "Sticky", "@media print"], estimatedTime: "6 hours" },
      { title: "Animated Navigation Drawer", description: "Craft a mobile-friendly drawer menu with smooth transform transitions and reduced-motion fallbacks.", skills: ["Transforms", "Media queries", "Accessibility"], estimatedTime: "4 hours" },
    ],
    advanced: [
      { title: "Mini Design System", description: "Create a reusable token sheet with buttons, inputs, badges, modals, and cards supporting light and dark themes.", skills: ["Design tokens", "Specificity", "States"], estimatedTime: "12 hours" },
    ],
  },
  hasLiveEditor: true,
  starterCode: {
    html: `<section class="grid">
  <div class="box">Grid 1</div>
  <div class="box featured">Grid 2</div>
  <div class="box">Grid 3</div>
</section>`,
    css: `body {
  margin: 0;
  padding: 2rem;
  font-family: system-ui, sans-serif;
  background: #0f172a;
  color: #f8fafc;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: 1rem;
}
.box {
  padding: 2rem 1rem;
  border-radius: 1rem;
  background: #1e293b;
  border: 1px solid #334155;
  text-align: center;
  font-weight: 700;
  transition: transform 200ms ease, border-color 200ms ease;
}
.box:hover {
  transform: translateY(-6px);
  border-color: #2dd4bf;
}
.featured {
  background: linear-gradient(135deg, #0d9488, #4f46e5);
  border-color: transparent;
}`,
    js: `document.querySelectorAll(".box").forEach((box) => {
  box.addEventListener("click", () => {
    console.log("Selected:", box.textContent);
  });
});`,
  },
};
