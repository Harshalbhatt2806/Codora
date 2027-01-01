/**
 * ============================================================================
 *  SITE CONFIGURATION — EDIT THIS SINGLE FILE TO CUSTOMIZE THE ENTIRE WEBSITE
 * ============================================================================
 *  Change the site name, logo, colors, fonts, menu links, footer, contact email,
 *  social links, and ad IDs below. Every page reads from this file automatically.
 *
 *  Ads remain completely OFF (hidden) until you add an ad client ID and slot IDs.
 */

export type ThemePalette = {
  bg: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  text: string;
  muted: string;
  primary: string;
  primaryFg: string;
  secondary: string;
  secondaryFg: string;
  accent: string;
  accentFg: string;
};

export type MenuItem = {
  label: string;
  href: string;
};

export type FooterColumn = {
  heading: string;
  links: MenuItem[];
};

export type SocialLink = {
  name: string;
  href: string;
  /** Supported icons: "globe" | "code" | "video" | "message" | "mail" | "rss" | "book" | "share" */
  icon: "globe" | "code" | "video" | "message" | "mail" | "rss" | "book" | "share";
};

export const siteConfig = {
  /** Primary site identity */
  siteName: "Codora",
  siteTagline: "Codora: Where Code Becomes Craft.",
  siteDescription:
    "Codora helps you go from your first line of code to full-stack development. Explore programming languages through simple theory and quick summaries, discover the frameworks and libraries developers use, and put your skills to work with practical project ideas.Sharpen your problem- solving with a practice section featuring questions from HackerRank, LeetCode and GeeksforGeeks, and track the time you spend learning as you progress. With a smooth, animated design that works on mobile, tablet and desktop, Codora makes learning to code clear and engaging, whether you're a beginner or building on what you already know. Learn.Build.Rise.",
siteUrl: "https://codewithcodora.dev",
  defaultLocale: "en",
     lastUpdated: "2027-01-01",

      /**
       * Logo settings.
       * Set `imageUrl` to a path inside `/public` (for example "/logo.svg") to display
       * a custom image instead of the built-in geometric emblem.
       */
      logo: {
  text: "Codora",
    shortMark: "</>",
      imageUrl: "/Codora Logos/codora logo only transparent bg.png",
        imageAlt: "Codora",
  },

/**
 * Color palettes for Light and Dark mode.
 * Update any hex value here to restyle the entire website instantly.
 */
colors: {
  light: {
    bg: "#f4f7fb",
      surface: "#ffffff",
        surfaceElevated: "#edf2f9",
          border: "#dbe4f0",
            text: "#0b1220",
              muted: "#4b5a73",
                primary: "#0d9488",
                  primaryFg: "#ffffff",
                    secondary: "#4f46e5",
                      secondaryFg: "#ffffff",
                        accent: "#d97706",
                          accentFg: "#ffffff",
    } satisfies ThemePalette,
    dark: {
    bg: "#060b16",
      surface: "#0d1526",
        surfaceElevated: "#152038",
          border: "#223254",
            text: "#f1f5f9",
              muted: "#94a3b8",
                primary: "#2dd4bf",
                  primaryFg: "#042f2e",
                    secondary: "#818cf8",
                      secondaryFg: "#0b1220",
                        accent: "#fbbf24",
                          accentFg: "#1c1917",
    } satisfies ThemePalette,
  },

/**
 * Fonts used across headings, body text, and code blocks.
 * `googleFontsQuery` is loaded automatically from Google Fonts when non-empty.
 * Leave `googleFontsQuery` empty to use pure local/system fonts.
 */
fonts: {
  heading: "'Space Grotesk', ui-sans-serif, system-ui, sans-serif",
    body: "'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif",
      mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
        googleFontsQuery:
  "family=Space+Grotesk:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap",
  },

/** Default theme on first visit: "light" | "dark" | "system" */
defaultTheme: "dark" as "light" | "dark" | "system",

  /** Main header navigation links */
  menu: [
    { label: "Home", href: "/" },
    { label: "Courses", href: "/courses" },
    { label: "Articles", href: "/articles" },
    { label: "Libraries", href: "/libraries" },
    { label: "Practice", href: "/practice" },
    { label: "Roadmaps", href: "/roadmaps" },
    { label: "Dashboard", href: "/dashboard" },
  ] satisfies MenuItem[],

    /** Footer configuration */
    footer: {
  summary:
  "Structured programming tutorials, CS articles, library guides, practice sheets, interactive quizzes, and built-in learning timers — stored privately in your browser with zero login required.",
    copyrightHolder: "Your Site Name",
      columns: [
        {
          heading: "Learn",
          links: [
            { label: "All Courses", href: "/courses" },
            { label: "CS Articles", href: "/articles" },
            { label: "Libraries", href: "/libraries" },
            { label: "Practice Sheets", href: "/practice" },
            { label: "Roadmaps", href: "/roadmaps" },
          ],
        },
        {
          heading: "Tools",
          links: [
            { label: "Learning Dashboard", href: "/dashboard" },
            { label: "Project Ideas", href: "/projects" },
            { label: "Quizzes", href: "/quizzes" },
            { label: "Cheat Sheets", href: "/cheat-sheets" },
            { label: "Search", href: "/search" },
          ],
        },
        {
          heading: "Site",
          links: [
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
            { label: "Privacy Policy", href: "/privacy-policy" },
            { label: "Terms of Use", href: "/terms" },
          ],
        },
      ] satisfies FooterColumn[],
  },

/** Contact details */
contact: {
  email: "contact@yoursitename.example",
    responseTime: "Within 1–2 business days",
      locationNote: "Online tutorial platform — available worldwide.",
  },

/**
 * Social links.
 * Replace the placeholder links below with your own URLs,
 * or remove any item you do not need.
//  */
socialLinks: [
  { name: "Website", href: "https://yoursitename.example", icon: "globe" },
  { name: "Code Feed", href: "https://yoursitename.example/courses", icon: "code" },
  { name: "Articles", href: "https://yoursitename.example/articles", icon: "book" },
  { name: "Updates", href: "https://yoursitename.example/cheat-sheets", icon: "rss" },
  { name: "Contact", href: "mailto:contact@yoursitename.example", icon: "mail" },
] satisfies SocialLink[],

  /**
   * Advertising settings.
   * Ads stay completely OFF until `enabled` is true AND a non-empty `clientId`
   * AND the matching slot ID are provided.
   * All ad containers include generous margin away from buttons and navigation.
   */
  ads: {
  enabled: false,
    /** Publisher / client ID (for example: "ca-pub-0000000000000000") */
    clientId: "",
      label: "Advertisement",
        slots: {
    /** Shown below the main site header */
    headerBanner: "",
      /** Shown inside each lesson and article page between content sections */
      inLesson: "",
        /** Shown in the desktop sidebar on lesson and article pages */
        sidebar: "",
          /** Shown above the site footer */
          footerBanner: "",
    },
},

/** Feature toggles */
features: {
  enableLiveEditor: true,
    enableProgressTracking: true,
      enableBookmarks: true,
        enableAnimations: true,
          enableLearningTimers: true,
            enableCelebrations: true,
  },
} as const ;

export type SiteConfig = typeof siteConfig;
