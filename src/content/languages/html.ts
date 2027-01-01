import type { LanguageContent } from "@/types/content";

export const htmlContent: LanguageContent = {
  slug: "html",
  name: "HTML",
  shortName: "HTML",
  category: "frontend",
  difficulty: "Beginner",
  estimatedMinutes: 45,
  badgeColor: "#e34f26",
  tagline: "The structural backbone of every web page.",
  summary:
    "HTML (HyperText Markup Language) defines the meaning and structure of web content. Using elements called tags, you describe headings, paragraphs, links, images, forms, and semantic regions so browsers, search engines, and assistive tools understand your page.",
  uses: [
    "Structuring websites, articles, portfolios, and landing pages",
    "Building accessible forms for signups, search bars, and feedback",
    "Embedding images, audio, video, and interactive canvases",
    "Providing semantic landmarks for search engine optimization and screen readers",
    "Serving as the template layer for modern frontend frameworks",
  ],
  theory: [
    {
      title: "1. Elements, Tags, and Attributes",
      content:
        "An HTML element usually consists of an opening tag, inner content, and a closing tag. Attributes sit inside the opening tag to supply extra information such as a link destination (href), image source (src), or alternative text (alt).",
      keyPoints: [
        "Void elements like <img>, <br>, and <input> do not take closing tags.",
        "Always write lowercase tag names and wrap attribute values in double quotes.",
        "Include meaningful alt text on images for accessibility and fallback display.",
      ],
    },
    {
      title: "2. Semantic HTML Landmarks",
      content:
        "Semantic elements describe their purpose instead of just their appearance. Replacing generic <div> wrappers with <header>, <nav>, <main>, <article>, <aside>, and <footer> makes layouts easier to maintain and dramatically improves accessibility.",
      keyPoints: [
        "Use exactly one <main> element per page for primary content.",
        "Keep headings in logical order from <h1> down to <h6> without skipping levels.",
        "Pair every form control with a matching <label htmlFor/for> element.",
      ],
    },
    {
      title: "3. Document Anatomy & Forms",
      content:
        "Every HTML document starts with <!DOCTYPE html> to enable standards mode, followed by <html>, a <head> section for metadata, and a <body> section for visible content. Modern input types like email, number, date, and range include built-in browser validation.",
      keyPoints: [
        "Add <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"> for mobile responsiveness.",
        "Use required, minlength, and pattern attributes for lightweight client validation.",
        "Always declare the page language with <html lang=\"en\">.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Semantic Profile Card Page",
      language: "html",
      code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Learner Profile</title>
  </head>
  <body>
    <header>
      <h1>Web Developer Notes</h1>
      <nav aria-label="Main navigation">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
      </nav>
    </header>

    <main id="about">
      <article>
        <h2>Getting Started with HTML</h2>
        <p>Semantic markup keeps pages readable for humans and tools.</p>
      </article>
      <section id="skills">
        <h3>Core Tags</h3>
        <ul>
          <li>Headings and paragraphs</li>
          <li>Lists and tables</li>
          <li>Accessible forms</li>
        </ul>
      </section>
    </main>

    <footer>
      <p>Built with clean HTML5.</p>
    </footer>
  </body>
</html>`,
      explanation:
        "This complete document uses semantic landmarks (<header>, <nav>, <main>, <article>, <section>, <footer>) and a proper heading hierarchy.",
      output: "A structured, accessible web page with a header navigation, article section, skill list, and footer.",
    },
    {
      title: "Accessible Contact Form",
      language: "html",
      code: `<form action="/send" method="post">
  <div>
    <label for="sender-name">Full Name</label>
    <input id="sender-name" name="name" type="text" required minlength="2" />
  </div>

  <div>
    <label for="sender-email">Email Address</label>
    <input id="sender-email" name="email" type="email" required />
  </div>

  <div>
    <label for="topic">Topic</label>
    <select id="topic" name="topic">
      <option value="question">General Question</option>
      <option value="feedback">Feedback</option>
    </select>
  </div>

  <button type="submit">Send Message</button>
</form>`,
      explanation:
        "Each input is explicitly linked to a <label> via matching id and for attributes. Built-in attributes like type=\"email\" and required trigger browser validation automatically.",
      output: "A form requiring a name (min 2 chars) and valid email address before submission.",
    },
  ],
  cheatSheet: [
    { topic: "Document root", syntax: "<!DOCTYPE html><html lang=\"en\">", note: "Enables HTML5 standards mode" },
    { topic: "Heading levels", syntax: "<h1> to <h6>", note: "One <h1> per page for main title" },
    { topic: "Hyperlink", syntax: "<a href=\"/path\">Text</a>", note: "Add rel=\"noopener noreferrer\" for new tabs" },
    { topic: "Image", syntax: "<img src=\"pic.png\" alt=\"Desc\" />", note: "Always describe meaningful images" },
    { topic: "Lists", syntax: "<ul>, <ol>, <li>", note: "Unordered bullets and numbered items" },
    { topic: "Form input", syntax: "<label for=\"x\">...</label><input id=\"x\" />", note: "Connects labels to fields" },
  ],
  quiz: [
    {
      question: "Which element best represents the primary content unique to a page?",
      options: ["<div class=\"main\">", "<main>", "<header>", "<section>"],
      correctIndex: 1,
      explanation: "<main> is the semantic landmark specifically intended for the dominant content of the document body.",
    },
    {
      question: "What does the alt attribute on an <img> element provide?",
      options: [
        "Image border thickness",
        "Text description for screen readers and failed loads",
        "Automatic lazy loading",
        "Animation timing",
      ],
      correctIndex: 1,
      explanation: "Alt text ensures accessibility for screen readers and displays when an image cannot load.",
    },
    {
      question: "Which HTML declaration activates standards mode in modern browsers?",
      options: ["<html5>", "<!DOCTYPE html>", "<meta html=\"5\">", "<doctype strict>"],
      correctIndex: 1,
      explanation: "<!DOCTYPE html> tells browsers to render the page using modern HTML5 standards.",
    },
    {
      question: "How do you properly link a <label> to an <input>?",
      options: [
        "Wrap both inside a <span>",
        "Match the label's for attribute to the input's id",
        "Give both the same class name",
        "Put the label inside a <head> tag",
      ],
      correctIndex: 1,
      explanation: "Matching for and id improves usability (clicking the label focuses the input) and screen reader announcements.",
    },
  ],
  interviewQuestions: [
    {
      question: "What is the difference between semantic and non-semantic HTML elements?",
      answer: "Semantic elements (like <article>, <nav>, <time>) clearly convey their meaning to browsers, developers, and assistive technologies. Non-semantic elements (<div>, <span>) carry no meaning and serve only as generic layout containers.",
      level: "Beginner",
    },
    {
      question: "Explain the difference between block-level and inline elements.",
      answer: "Block-level elements (like <div>, <p>, <h1>) start on a new line and stretch to fill available width. Inline elements (like <a>, <span>, <strong>) sit inside a line of text and only take the width of their content.",
      level: "Beginner",
    },
    {
      question: "What is the purpose of the defer and async attributes on <script> tags?",
      answer: "Both download scripts without blocking HTML parsing. async executes as soon as the download completes (order not guaranteed), while defer waits until HTML parsing finishes and executes scripts in document order.",
      level: "Intermediate",
    },
    {
      question: "How do ARIA roles relate to native HTML semantics?",
      answer: "Native semantic elements come with built-in keyboard behavior and accessibility roles. The first rule of ARIA is to prefer native HTML elements over adding ARIA roles to generic elements whenever possible.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Document Basics", description: "Learn DOCTYPE, head metadata, headings, paragraphs, and links.", topics: ["Tags", "Attributes", "Headings", "Meta viewport"] },
    { step: 2, title: "Lists, Tables & Media", description: "Present structured data and embed accessible visuals.", topics: ["ul/ol", "Tables", "Images", "Audio/Video"] },
    { step: 3, title: "Forms & Validation", description: "Collect user input cleanly with labels and HTML5 constraints.", topics: ["Input types", "Labels", "Select & textarea", "Constraint validation"] },
    { step: 4, title: "Semantic Layout", description: "Structure complete pages with meaningful landmarks.", topics: ["header/nav/main", "article/section", "figure/figcaption", "footer"] },
    { step: 5, title: "Accessibility & SEO", description: "Make pages discoverable and keyboard-friendly.", topics: ["Heading order", "Alt text", "Open meta tags", "ARIA basics"] },
  ],
  projects: {
    beginner: [
      { title: "Personal Resume Page", description: "Build a clean one-page resume using semantic headings, lists, links, and a downloadable print style.", skills: ["Semantic tags", "Lists", "Links"], estimatedTime: "2 hours" },
      { title: "Recipe Card Collection", description: "Create structured recipe articles with ingredient lists, step-by-step instructions, and prep time metadata.", skills: ["article", "ol/ul", "figure"], estimatedTime: "3 hours" },
    ],
    intermediate: [
      { title: "Multi-Page Documentation Site", description: "Author a linked multi-page guide with sidebar navigation, tables, code blocks, and breadcrumb trails.", skills: ["Tables", "Anchors", "Navigation"], estimatedTime: "6 hours" },
      { title: "Event Registration Form", description: "Design a full registration flow with fieldsets, legends, date pickers, validation rules, and summary notes.", skills: ["Forms", "Validation", "Accessibility"], estimatedTime: "4 hours" },
    ],
    advanced: [
      { title: "Accessible Interactive Report", description: "Build a long-form report featuring skip links, ARIA landmarks, native <details>/<summary> accordions, and structured data tables.", skills: ["ARIA", "details/dialog", "Keyboard nav"], estimatedTime: "10 hours" },
    ],
  },
  hasLiveEditor: true,
  starterCode: {
    html: `<main class="card">
  <span class="badge">Live HTML</span>
  <h1>Hello, Web!</h1>
  <p>Edit this HTML markup and watch the preview update instantly.</p>
  <button id="likeBtn" type="button">Like (0)</button>
</main>`,
    css: `body {
  font-family: system-ui, sans-serif;
  background: #f1f5f9;
  display: grid;
  place-items: center;
  min-height: 90vh;
  margin: 0;
}
.card {
  background: #ffffff;
  padding: 2rem;
  border-radius: 1rem;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
  max-width: 340px;
  text-align: center;
}
.badge {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  color: #0f766e;
  background: #ccfbf1;
  padding: 0.25rem 0.7rem;
  border-radius: 999px;
}
button {
  margin-top: 0.75rem;
  background: #0d9488;
  color: #fff;
  border: 0;
  padding: 0.6rem 1.2rem;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
}`,
    js: `let count = 0;
const btn = document.getElementById("likeBtn");
btn.addEventListener("click", () => {
  count += 1;
  btn.textContent = "Like (" + count + ")";
  console.log("Likes updated to", count);
});`,
  },
};
