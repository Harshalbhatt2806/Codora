import type { LanguageContent } from "@/types/content";

export const reactNativeContent: LanguageContent = {
  slug: "react-native",
  name: "React Native",
  shortName: "RN",
  category: "mobile",
  difficulty: "Intermediate",
  estimatedMinutes: 65,
  badgeColor: "#0ea5e9",
  tagline: "Build native mobile apps using React and TypeScript skills.",
  summary:
    "React Native renders real native mobile UI components driven by JavaScript/TypeScript and React state. Web developers reuse component patterns, hooks, and styling concepts while targeting both major mobile platforms.",
  uses: [
    "Cross-platform mobile apps sharing one React + TypeScript codebase",
    "Content, learning, and productivity companion apps",
    "Rapid product launches with fast refresh iteration",
    "Apps needing camera, sensors, offline storage, and native navigation",
    "Shared API clients and validation utilities alongside web apps",
  ],
  theory: [
    {
      title: "1. Native Primitives Instead of HTML",
      content:
        "Replace <div>, <p>, and <button> with <View>, <Text>, and <Pressable>. Every visible string must sit inside a <Text> component, and layouts use Flexbox with flexDirection: 'column' as the default.",
      keyPoints: [
        "Wrap screens inside SafeAreaView so content clears notches and bars.",
        "Use StyleSheet.create() to organize reusable styles cleanly.",
        "Prefer Pressable for accessible touch feedback states.",
      ],
    },
    {
      title: "2. Virtualized Lists for Smooth Scrolling",
      content:
        "Always render long dynamic feeds with FlatList or SectionList instead of mapping inside a ScrollView. Virtualization mounts only rows near the viewport, keeping memory low.",
      keyPoints: [
        "Provide keyExtractor returning a stable unique string ID.",
        "Pass memoized renderItem components for heavy cards.",
        "Use pull-to-refresh (refreshing / onRefresh) cleanly.",
      ],
    },
    {
      title: "3. Platform Differences & Navigation",
      content:
        "Handle small visual differences with Platform.select(). Use native stack and tab navigators so transitions, gestures, and back buttons feel genuinely native on every device.",
      keyPoints: [
        "Test layouts on both small and large screen densities.",
        "Always give buttons generous minimum touch targets (44x44 pt).",
        "Handle KeyboardAvoidingView on screens with bottom text inputs.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Accessible Bookmark Card Component",
      language: "tsx",
      code: `import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export function CourseTile({ title }: { title: string }) {
  const [saved, setSaved] = useState(false);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => setSaved((prev) => !prev)}
        style={({ pressed }) => [styles.btn, pressed && styles.pressed]}
      >
        <Text style={styles.btnText}>{saved ? "Saved" : "Bookmark"}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 12, backgroundColor: "#1e293b", gap: 10 },
  title: { color: "#f8fafc", fontSize: 16, fontWeight: "700" },
  btn: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8, backgroundColor: "#0d9488", alignSelf: "flex-start" },
  pressed: { opacity: 0.8 },
  btnText: { color: "#ffffff", fontWeight: "600" },
});`,
      explanation:
        "StyleSheet.create keeps styles readable, and Pressable exposes a pressed state function for immediate tactile feedback.",
      output: "A native card with subtle opacity feedback and bookmark toggling.",
    },
    {
      title: "Performant FlatList Usage",
      language: "tsx",
      code: `<FlatList
  data={lessons}
  keyExtractor={(item) => item.slug}
  renderItem={({ item }) => <CourseTile title={item.name} />}
  contentContainerStyle={{ gap: 12, padding: 16 }}
/>`,
      explanation:
        "FlatList virtualizes rows off-screen and uses keyExtractor to keep list identity stable.",
      output: "Smooth 60fps scrolling even with hundreds of lesson tiles.",
    },
  ],
  cheatSheet: [
    { topic: "Layout box", syntax: "<View style={{ flex: 1 }}>", note: "Default axis is column" },
    { topic: "Text element", syntax: "<Text>Hello</Text>", note: "Required for all strings" },
    { topic: "Touch button", syntax: "<Pressable onPress={fn}>", note: "Supports pressed state" },
    { topic: "Long list", syntax: "<FlatList data={x} keyExtractor={...} />", note: "Virtualized scrolling" },
    { topic: "Styles", syntax: "StyleSheet.create({ box: {} })", note: "Structured style objects" },
    { topic: "Platform tweak", syntax: "Platform.select({ ios: 8, android: 4 })", note: "Adaptive spacing" },
  ],
  quiz: [
    {
      question: "What is the default flexDirection in React Native Flexbox?",
      options: ["row", "column", "row-reverse", "grid"],
      correctIndex: 1,
      explanation: "Mobile screens are naturally vertical, so React Native defaults flexDirection to column.",
    },
    {
      question: "Why must plain text strings be wrapped inside a <Text> component?",
      options: [
        "To translate text automatically",
        "Native text rendering requires explicit Text nodes instead of bare View children",
        "To make links clickable",
        "To add borders",
      ],
      correctIndex: 1,
      explanation: "Placing bare strings directly inside <View> triggers a runtime error in React Native.",
    },
    {
      question: "Which component should render a scrollable list of 500 items?",
      options: ["View", "ScrollView with map()", "FlatList", "Text"],
      correctIndex: 2,
      explanation: "FlatList virtualizes rows so only visible items (plus a small buffer) stay mounted.",
    },
    {
      question: "What minimum touch target size is recommended for mobile buttons?",
      options: ["12x12 pt", "20x20 pt", "44x44 pt", "120x120 pt"],
      correctIndex: 2,
      explanation: "Generous 44x44 pt targets prevent mis-taps and improve accessibility.",
    },
  ],
  interviewQuestions: [
    {
      question: "How does React Native differ from wrapping a website in a WebView?",
      answer: "React Native maps components to real native platform views rather than rendering HTML inside a browser container, giving native gestures, scrolling, and accessibility.",
      level: "Beginner",
    },
    {
      question: "What causes dropped frames during animations or list scrolling?",
      answer: "Heavy synchronous JS work, unvirtualized large lists, re-rendering whole feeds on minor state changes, or animating layout dimensions instead of transform/opacity.",
      level: "Intermediate",
    },
    {
      question: "How do you avoid keyboard overlap on form screens?",
      answer: "Combine KeyboardAvoidingView with appropriate platform behavior and wrap long forms in ScrollView with keyboardShouldPersistTaps=\"handled\".",
      level: "Intermediate",
    },
    {
      question: "Why is TypeScript especially helpful in cross-platform mobile apps?",
      answer: "It lets you share strictly typed API payloads, navigation param lists, and state shapes cleanly across screens and companion web clients.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Core Primitives", description: "Master View, Text, Pressable, Image, and StyleSheet.", topics: ["View/Text", "Flexbox column", "SafeAreaView", "Pressable"] },
    { step: 2, title: "Lists & Forms", description: "Build smooth virtualized feeds and keyboard-safe forms.", topics: ["FlatList", "TextInput", "KeyboardAvoidingView"] },
    { step: 3, title: "Navigation & Storage", description: "Add stack/tab routing and persistent local data.", topics: ["Stacks", "Tabs", "Async storage"] },
    { step: 4, title: "Themes & Accessibility", description: "Support dark mode, dynamic font scaling, and labels.", topics: ["useColorScheme", "accessibilityLabel", "Touch targets"] },
    { step: 5, title: "Performance & Testing", description: "Profile FPS and write resilient component tests.", topics: ["Memoization", "Animations", "Tests"] },
  ],
  projects: {
    beginner: [
      { title: "Daily Focus Timer", description: "Build a mobile countdown app with tactile Pressable controls and dark/light theme support.", skills: ["Pressable", "useColorScheme", "Hooks"], estimatedTime: "6 hours" },
    ],
    intermediate: [
      { title: "Offline Study Feed", description: "Render searchable flashcards and bookmarks inside a virtualized FlatList saved locally.", skills: ["FlatList", "Navigation", "Local storage"], estimatedTime: "12 hours" },
    ],
    advanced: [
      { title: "Expense Tracker App", description: "Add category charts, pull-to-refresh, CSV export, and typed navigation across tabs.", skills: ["Typed nav", "Performance", "Testing"], estimatedTime: "18 hours" },
    ],
  },
};
