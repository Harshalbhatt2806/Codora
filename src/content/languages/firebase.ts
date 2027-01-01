import type { LanguageContent } from "@/types/content";

export const firebaseContent: LanguageContent = {
  slug: "firebase",
  name: "Firebase",
  shortName: "FB",
  category: "databases",
  difficulty: "Beginner",
  estimatedMinutes: 55,
  badgeColor: "#f59e0b",
  tagline: "Managed cloud backend services for rapid web and mobile apps.",
  summary:
    "Firebase bundles managed real-time document storage, authentication helpers, file storage, hosting, and serverless functions. It lets developers ship interactive apps without managing servers while controlling access via declarative security rules.",
  uses: [
    "Real-time chat, collaborative checklists, and live dashboards",
    "Rapid MVPs for mobile and single-page web apps",
    "Offline-capable apps with automatic local caching and sync",
    "Static site hosting paired with lightweight serverless triggers",
    "Structured user-owned data protected by security rules",
  ],
  theory: [
    {
      title: "1. Collections, Documents & Subcollections",
      content:
        "Document databases like Firestore organize data into alternating collections and documents. Model data around screen queries because queries are shallow and scale by result size, not total collection size.",
      keyPoints: [
        "Avoid deeply nested or huge single documents (1 MiB limit).",
        "Use subcollections for growing lists such as messages or notes.",
        "Always check query limits and add composite indexes when needed.",
      ],
    },
    {
      title: "2. Real-Time Listeners & Offline Support",
      content:
        "Subscribing with onSnapshot() pushes updates instantly to every connected client. Always return and call the unsubscribe function when a view unmounts to avoid runaway reads.",
      keyPoints: [
        "Detach listeners cleanly inside component cleanup functions.",
        "Use getDocs() for static data that rarely changes to save read costs.",
        "Use serverTimestamp() so clocks stay consistent across devices.",
      ],
    },
    {
      title: "3. Security Rules Are Mandatory",
      content:
        "Client SDKs expose project config publicly by design, so Security Rules are your real database firewall. Never ship permissive open read/write rules beyond temporary local testing.",
      keyPoints: [
        "Default deny everything, then allow strictly validated paths.",
        "Validate required fields, types, and string lengths inside rules.",
        "Test rules locally using the emulator suite before deploying.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Modular Read & Add Document Pattern",
      language: "typescript",
      code: `import { addDoc, collection, serverTimestamp, query, limit, getDocs } from "firebase/firestore";

export async function addNote(db: unknown, title: string) {
  const ref = collection(db as never, "notes");
  await addDoc(ref, {
    title: title.trim(),
    createdAt: serverTimestamp(),
  });
}

export async function fetchRecentNotes(db: unknown) {
  const q = query(collection(db as never, "notes"), limit(20));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}`,
      explanation:
        "Using modular imports keeps bundles tiny, limit(20) caps read billing, and serverTimestamp() avoids client clock skew.",
      output: "Adds a timestamped note and fetches up to 20 note objects with IDs.",
    },
    {
      title: "Strict Declarative Security Rule Template",
      language: "plaintext",
      code: `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /notes/{noteId} {
      allow read: if request.auth != null && resource.data.ownerId == request.auth.uid;
      allow create: if request.auth != null
        && request.resource.data.ownerId == request.auth.uid
        && request.resource.data.title is string
        && request.resource.data.title.size() <= 140;
      allow update, delete: if false;
    }
  }
}`,
      explanation:
        "Rules restrict reads strictly to owners and verify field types and max lengths before allowing writes.",
      output: "Blocks unauthorized access and malformed writes directly at the database boundary.",
    },
  ],
  cheatSheet: [
    { topic: "Collection ref", syntax: "collection(db, \"notes\")", note: "Points to collection path" },
    { topic: "Add record", syntax: "addDoc(ref, { title, createdAt: serverTimestamp() })", note: "Auto-generated ID" },
    { topic: "Limited query", syntax: "query(ref, orderBy(\"createdAt\", \"desc\"), limit(20))", note: "Controls read volume" },
    { topic: "Live updates", syntax: "const unsub = onSnapshot(q, cb);", note: "Call unsub() on unmount" },
    { topic: "Security check", syntax: "allow read, write: if false;", note: "Safe default deny" },
    { topic: "Batch write", syntax: "const batch = writeBatch(db); batch.commit();", note: "Atomic multi-doc writes" },
  ],
  quiz: [
    {
      question: "What protects a client-accessible Firestore database from unauthorized edits?",
      options: [
        "Hiding the client API key inside minified JavaScript",
        "Declarative Security Rules enforced on the server",
        "Disabling HTTPS",
        "Using random CSS classes",
      ],
      correctIndex: 1,
      explanation: "Security Rules validate authentication state and document schemas server-side on every request.",
    },
    {
      question: "Why should you unsubscribe from onSnapshot() when a component unmounts?",
      options: [
        "To clear browser cookies",
        "To stop memory leaks and avoid paying for unnecessary live document reads",
        "To speed up CSS rendering",
        "Because JavaScript deletes the database",
      ],
      correctIndex: 1,
      explanation: "Active listeners remain open until unsubscribed, consuming connections and read quotas.",
    },
    {
      question: "Why prefer serverTimestamp() over new Date() when saving records?",
      options: [
        "Client clocks can be inaccurate or skewed across devices",
        "new Date() does not work in JSON",
        "serverTimestamp() encrypts strings",
        "Dates cannot be sorted",
      ],
      correctIndex: 0,
      explanation: "Server timestamps provide a single trustworthy ordering source for all users.",
    },
    {
      question: "Which feature lets you update several documents all-or-nothing?",
      options: ["console.log", "writeBatch / transactions", "localStorage", "CSS grid"],
      correctIndex: 1,
      explanation: "Batched writes and transactions ensure related documents stay consistent.",
    },
  ],
  interviewQuestions: [
    {
      question: "Compare getDocs() and onSnapshot().",
      answer: "getDocs() performs a one-time fetch suitable for static or infrequently updated views. onSnapshot() keeps an open real-time stream that pushes incremental changes as documents update.",
      level: "Beginner",
    },
    {
      question: "How do you avoid runaway read costs?",
      answer: "Always paginate with limit(), detach unused listeners, denormalize small read counters instead of fetching whole collections, and cache static configs locally.",
      level: "Intermediate",
    },
    {
      question: "Why are Firestore queries called shallow?",
      answer: "Fetching a document does not automatically fetch documents inside its subcollections. This keeps payload sizes predictable regardless of nested collection growth.",
      level: "Intermediate",
    },
    {
      question: "When would you move sensitive logic into serverless functions?",
      answer: "Run operations requiring elevated privileges, third-party secrets, payment webhooks, or complex aggregation triggers inside server-side functions rather than client apps.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Setup & Emulators", description: "Configure modular SDKs and local emulator testing.", topics: ["Modular SDK", "Emulators", "Project config"] },
    { step: 2, title: "Data Modeling", description: "Design collections, subcollections, and bounded queries.", topics: ["Collections", "Subcollections", "Indexes", "limit()"] },
    { step: 3, title: "Real-Time & Offline", description: "Subscribe cleanly and handle offline states gracefully.", topics: ["onSnapshot", "Unsubscribe", "serverTimestamp"] },
    { step: 4, title: "Security Rules", description: "Write and unit-test strict read/write rules.", topics: ["Default deny", "Schema checks", "Emulator tests"] },
    { step: 5, title: "Cost & Functions", description: "Optimize reads and offload privileged tasks.", topics: ["Batch writes", "Pagination", "Serverless triggers"] },
  ],
  projects: {
    beginner: [
      { title: "Live Shared Checklist", description: "Build a synced checklist using bounded queries, serverTimestamp, and safe cleanup.", skills: ["onSnapshot", "addDoc", "Cleanup"], estimatedTime: "5 hours" },
    ],
    intermediate: [
      { title: "Rule-Tested Note Vault", description: "Model owner-scoped notes with strict security rules validated inside local emulators.", skills: ["Security Rules", "Emulators", "Pagination"], estimatedTime: "10 hours" },
    ],
    advanced: [
      { title: "Real-Time Poll Platform", description: "Use atomic transactions or counter shards to handle live voting spikes cleanly and cheaply.", skills: ["Transactions", "Denormalization", "Cost tuning"], estimatedTime: "15 hours" },
    ],
  },
};
