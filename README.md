# Your Site Name — Programming Tutorial Website

A complete, animated, responsive programming tutorial website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **GSAP**.

No database and no login are required. Lesson progress, bookmarks, quiz best scores, checked roadmap milestones, and built projects are saved directly in each visitor's browser using `localStorage`.

---

## Features

- **Single-file branding & customization**: Edit `site.config.ts` to change the site name, logo, light/dark colors, fonts, header menu, footer links, contact email, social links, and ad IDs across the whole website.
- **Modular content files**: All 37 languages and stacks live in their own simple file inside `src/content/languages/<slug>.ts`. Add or remove lessons without changing any layout or design code.
- **All required pages**:
  - Home (`/`)
  - Courses (`/courses`)
  - Lesson (`/courses/[slug]` — generated for every language/topic)
  - Roadmaps (`/roadmaps`)
  - Projects (`/projects`)
  - Quizzes (`/quizzes`)
  - Cheat Sheets (`/cheat-sheets`)
  - Search (`/search` — supports `Ctrl+K`)
  - About (`/about`)
  - Contact (`/contact`)
  - Privacy Policy (`/privacy-policy`)
  - Terms of Use (`/terms`)
- **37 Languages & Topics**:
  - **Frontend**: HTML, CSS, JavaScript, TypeScript, React, Angular, Vue
  - **Backend**: Node.js, Python, Django, Java, Spring Boot, C#, PHP, Laravel, Go, Ruby, Rust
  - **Databases**: SQL, MySQL, PostgreSQL, MongoDB, Firebase
  - **Mobile**: Flutter, Dart, Kotlin, Swift, React Native
  - **Others**: C, C++, R, Arduino, Git, Docker
  - **Full Stack**: MERN, MEAN, Django + React
- **Every guide includes**: Summary, uses, simple theory, code examples with explanation and Copy button, quick cheat sheet, interactive short quiz, expandable interview Q&A, checkable learning roadmap, and beginner/intermediate/advanced project ideas.
- **Live Code Editor**: Sandboxed HTML, CSS, and JavaScript editor with instant preview, Run, Copy, Reset, and Console output panel.
- **Motion & Accessibility**: GSAP hero stagger, floating visual, scroll reveals, smooth page transitions, card hover effects, dark/light mode, and full `prefers-reduced-motion` support.
- **Optional Ad Spaces**: Banner slots below the header, inside lessons, in the desktop lesson sidebar, and above the footer. All ads stay completely OFF until you add IDs in `site.config.ts`.

---

## 1. Quick Setup

Make sure **Node.js 20+** is installed.

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

To create an optimized production build:

```bash
npm run build
npm start
```

> **Windows PowerShell note**: If script execution policies block `npm`, run `npm.cmd install` and `npm.cmd run dev`.

---

## 2. Customize the Entire Site (One File)

Open **`site.config.ts`** in the project root. Changing values there automatically updates every page, metadata tag, header, footer, color theme, and font:

| Option | What it controls |
| --- | --- |
| `siteName`, `siteTagline`, `siteDescription`, `siteUrl` | Brand title, page `<title>` tags, SEO descriptions, legal pages |
| `logo` | Text mark (`</>`), or set `imageUrl: "/logo.svg"` (place your file in `public/`) |
| `colors.light` & `colors.dark` | Full color palette injected as CSS variables |
| `fonts` | Heading, body, and code fonts + optional Google Fonts query |
| `defaultTheme` | `"dark"`, `"light"`, or `"system"` |
| `menu` | Header navigation links |
| `footer` | Summary, link columns, and copyright holder |
| `contact` | Contact email, response time, and location note |
| `socialLinks` | Footer social icon links |
| `features` | Turn live editor, progress tracking, bookmarks, or animations on/off |

---

## 3. Add, Edit, or Remove a Language

Each language is stored in its own standalone file inside `src/content/languages/`:

- **Edit a language**: Open `src/content/languages/python.ts` (for example), update the text, code examples, quiz, interview Q&A, roadmap, or projects, and save.
- **Add a new language**:
  1. Copy any file in `src/content/languages/` (for example `sql.ts`) to `src/content/languages/my-topic.ts`.
  2. Export a `LanguageContent` object with a unique `slug`.
  3. Import it and add it to `ALL_LANGUAGES` inside `src/content/index.ts`.
  4. The new course automatically appears on Home, Courses, Lesson, Roadmaps, Projects, Quizzes, Cheat Sheets, and Search.
- **Remove a language**: Remove its entry from `ALL_LANGUAGES` in `src/content/index.ts` and optionally delete its file in `src/content/languages/`.

---

## 4. Turn On Ads (Optional)

Ads are **completely hidden** by default (no empty boxes, no external ad scripts).

To enable them, edit the `ads` section inside `site.config.ts`:

```ts
ads: {
  enabled: true,
  clientId: "ca-pub-0000000000000000",
  label: "Advertisement",
  slots: {
    headerBanner: "1111111111",
    inLesson: "2222222222",
    sidebar: "3333333333",
    footerBanner: "4444444444",
  },
},
```

Each slot activates individually only when its slot ID is filled in. Leave any slot string empty (`""`) to keep that specific space off. All ad containers include generous margin away from buttons and links.

---

## 5. Folder Structure

```text
site.config.ts              # Master configuration file (edit this first)
src/
  app/                      # Next.js App Router pages (all 12 routes)
  components/               # Shared UI, live editor, quiz, ads, animations
  content/
    index.ts                # Category metadata & list of all language modules
    languages/              # One self-contained file per language/topic (37 files)
  lib/                      # Theme CSS generator & browser localStorage helpers
  types/                    # Shared TypeScript interfaces
```

---

## 6. Deployment

This app deploys cleanly on any Node.js hosting platform:

1. Push your project folder to your Git host (or upload it to your server).
2. Set the build command to `npm run build` and start command to `npm start`.
3. Update `siteUrl`, `siteName`, `contact.email`, and (optionally) `ads` in `site.config.ts` before publishing.
4. No environment variables or databases are required.

For Docker deployments, build with a multi-stage Node.js image running `npm ci && npm run build` and starting with `npm start` on port `3000`.
