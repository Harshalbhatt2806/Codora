import type { LanguageContent } from "@/types/content";

export const flutterContent: LanguageContent = {
  slug: "flutter",
  name: "Flutter",
  shortName: "FL",
  category: "mobile",
  difficulty: "Intermediate",
  estimatedMinutes: 65,
  badgeColor: "#0284c7",
  tagline: "Build crisp native-feel apps for multiple platforms from one codebase.",
  summary:
    "Flutter renders expressive interfaces using composable widgets compiled cleanly for mobile, desktop, and web from a single Dart codebase. Hot reload makes experimenting with layouts, theming, and animations remarkably fast.",
  uses: [
    "Cross-platform mobile apps for phones and tablets",
    "Consistent custom design systems across devices",
    "Interactive prototypes with rapid hot-reload iteration",
    "Apps needing smooth custom animations and gestures",
    "Companion desktop and web apps sharing business logic",
  ],
  theory: [
    {
      title: "1. Everything Is a Widget",
      content:
        "Layout rows, padding, text, buttons, and entire screens are immutable widget descriptions. Flutter compares widget trees quickly and repaints only what changed.",
      keyPoints: [
        "Use const constructors on static widgets to minimize rebuild work.",
        "Prefer StatelessWidget when no mutable local state is needed.",
        "Break deep build() methods into smaller focused widget classes.",
      ],
    },
    {
      title: "2. Layout Constraints",
      content:
        "Flutter layout follows one simple rule: constraints go down, sizes go up, parent sets position. Understanding Row, Column, Expanded, and Flexible eliminates overflow warnings cleanly.",
      keyPoints: [
        "Wrap scrollable content in ListView.builder for large lists.",
        "Use SafeArea so content avoids notches and system bars.",
        "Use Expanded to share remaining space along a Row or Column.",
      ],
    },
    {
      title: "3. State Management & Theming",
      content:
        "Use setState() for simple local interactions, and lift shared state into ChangeNotifier, ValueNotifier, or clean state layers as screens grow. Define colors and typography centrally via ThemeData.",
      keyPoints: [
        "Support light and dark themes using ColorScheme.fromSeed().",
        "Keep API calls and persistence outside widget build() methods.",
        "Dispose controllers (TextEditingController) inside dispose().",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Bookmarkable Lesson Card Widget",
      language: "dart",
      code: `import 'package:flutter/material.dart';

class LessonCard extends StatefulWidget {
  const LessonCard({super.key, required this.title});
  final String title;

  @override
  State<LessonCard> createState() => _LessonCardState();
}

class _LessonCardState extends State<LessonCard> {
  bool saved = false;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: ListTile(
        title: Text(widget.title),
        trailing: IconButton(
          icon: Icon(saved ? Icons.bookmark : Icons.bookmark_outline),
          onPressed: () => setState(() => saved = !saved),
        ),
      ),
    );
  }
}`,
      explanation:
        "StatefulWidget stores the local saved boolean and rebuilds only this card when the icon button is pressed.",
      output: "A material card whose bookmark icon toggles smoothly on tap.",
    },
    {
      title: "Lazy Scrollable List with ListView.builder",
      language: "dart",
      code: `ListView.builder(
  itemCount: topics.length,
  itemBuilder: (context, index) {
    return LessonCard(title: topics[index]);
  },
)`,
      explanation:
        "ListView.builder constructs only rows visible on screen, keeping scrolling smooth even for hundreds of items.",
      output: "Smoothly scrollable list of lesson cards.",
    },
  ],
  cheatSheet: [
    { topic: "Row / Column", syntax: "Column(children: [...])", note: "Flex-like axis layout" },
    { topic: "Fill space", syntax: "Expanded(child: ...)", note: "Prevents axis overflow" },
    { topic: "Lazy list", syntax: "ListView.builder(itemCount, itemBuilder)", note: "Efficient scrolling" },
    { topic: "Rebuild state", syntax: "setState(() => count++);", note: "Updates StatefulWidget" },
    { topic: "Theme access", syntax: "Theme.of(context).colorScheme", note: "Consistent light/dark tokens" },
    { topic: "Run app", syntax: "flutter run", note: "Supports hot reload (r)" },
  ],
  quiz: [
    {
      question: "What is Flutter's core layout rule?",
      options: [
        "Sizes go down, margins go up",
        "Constraints go down, sizes go up, parent sets position",
        "Children always pick screen size",
        "Parents ignore child sizes",
      ],
      correctIndex: 1,
      explanation: "Understanding this constraint flow explains why widgets behave as they do inside Rows, Columns, and ScrollViews.",
    },
    {
      question: "Why use ListView.builder instead of Column inside SingleChildScrollView for long lists?",
      options: [
        "Column cannot show text",
        "ListView.builder builds items lazily on demand as you scroll",
        "ListView disables touch input",
        "Column requires internet",
      ],
      correctIndex: 1,
      explanation: "Lazy rendering keeps memory low and frame rates smooth on large lists.",
    },
    {
      question: "Why mark immutable widgets with const?",
      options: [
        "To make them scrollable",
        "To allow Flutter to skip rebuilding unchanged widget instances",
        "To enable network calls",
        "To apply dark mode automatically",
      ],
      correctIndex: 1,
      explanation: "Canonical const instances save allocations and let Flutter short-circuit unnecessary work.",
    },
    {
      question: "Where should a TextEditingController be cleaned up?",
      options: ["Inside build()", "Inside dispose()", "Inside main()", "Inside pubspec.yaml"],
      correctIndex: 1,
      explanation: "Disposing controllers releases listeners and prevents memory leaks.",
    },
  ],
  interviewQuestions: [
    {
      question: "What is the difference between hot reload and hot restart?",
      answer: "Hot reload injects updated code into the running app while preserving current state. Hot restart resets the app completely back to its initial state.",
      level: "Beginner",
    },
    {
      question: "Explain BuildContext in Flutter.",
      answer: "BuildContext is a handle to a widget's location inside the widget tree, letting widgets look up inherited themes, media sizes, navigators, and state providers above them.",
      level: "Intermediate",
    },
    {
      question: "Why does calling setState() inside build() cause errors?",
      answer: "setState schedules another build; calling it during build triggers an infinite rebuild loop.",
      level: "Beginner",
    },
    {
      question: "How do keys help when reordering stateful widgets in a list?",
      answer: "ValueKey or ObjectKey links State objects to logical items instead of list positions, ensuring checkboxes or animations move with the right item.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Widgets & Layout", description: "Master Row, Column, Stack, Expanded, and SafeArea.", topics: ["Stateless", "Stateful", "Constraints", "ThemeData"] },
    { step: 2, title: "Navigation & Forms", description: "Handle multi-screen routes and validated input fields.", topics: ["Navigator", "Forms", "Controllers", "SnackBars"] },
    { step: 3, title: "Lists & Local State", description: "Render smooth lazy lists and share state cleanly.", topics: ["ListView.builder", "ValueNotifier", "Keys"] },
    { step: 4, title: "Async Data & Storage", description: "Display loading/error states cleanly with FutureBuilder.", topics: ["async/await", "Futures", "Local prefs"] },
    { step: 5, title: "Animations & Testing", description: "Polish motion and verify widgets with automated tests.", topics: ["Implicit animations", "Widget tests", "Accessibility"] },
  ],
  projects: {
    beginner: [
      { title: "Habit Streak Mobile App", description: "Track daily habits with Material cards, light/dark themes, and completion percentages.", skills: ["Widgets", "ThemeData", "setState"], estimatedTime: "6 hours" },
    ],
    intermediate: [
      { title: "Flashcard Study App", description: "Flip cards with implicit animations, deck filters, and local saved progress.", skills: ["Animations", "Navigation", "Persistence"], estimatedTime: "12 hours" },
    ],
    advanced: [
      { title: "Offline Field Notes App", description: "Create tagged notes with search, responsive tablet layout, and full widget test coverage.", skills: ["Architecture", "Responsive UI", "Testing"], estimatedTime: "18 hours" },
    ],
  },
};
