import type { LanguageContent } from "@/types/content";

export const gitContent: LanguageContent = {
  slug: "git",
  name: "Git",
  shortName: "Git",
  category: "others",
  difficulty: "Beginner",
  estimatedMinutes: 50,
  badgeColor: "#ea580c",
  tagline: "Distributed version control for safe collaboration and history.",
  summary:
    "Git tracks every change in a codebase as immutable snapshots called commits. Branches let you experiment safely in parallel, roll back mistakes quickly, and collaborate cleanly with pull requests and code reviews.",
  uses: [
    "Backing up project history locally and on remote hosts",
    "Developing features in isolated branches without breaking main",
    "Reviewing changes line-by-line before merging",
    "Reverting buggy releases cleanly without losing history",
    "Keeping documentation, configs, and source code synchronized",
  ],
  theory: [
    {
      title: "1. Working Tree, Staging Area & Commits",
      content:
        "Git separates editing files (working tree), selecting exactly what belongs in the next snapshot (staging via git add), and permanently saving that snapshot (git commit).",
      keyPoints: [
        "Keep commits small, logical, and focused on one clear change.",
        "Write clear commit messages describing why the change was made.",
        "Add build artifacts, node_modules, and .env files to .gitignore.",
      ],
    },
    {
      title: "2. Branching, Merging & Rebasing",
      content:
        "Branches are cheap pointers to commits. Use merge to preserve exact branch history on shared branches, and rebase cautiously on local unpushed branches to keep history linear.",
      keyPoints: [
        "Never force-push over shared team branches (use --force-with-lease on personal branches).",
        "Pull frequently to keep merge conflicts small and painless.",
        "Use git switch -c feature-name to create and enter a new branch.",
      ],
    },
    {
      title: "3. Inspecting & Undoing Safely",
      content:
        "git status, git diff, and git log --oneline --graph show exactly what happened. Use git revert for commits already pushed to shared branches — it creates a new inverse commit safely.",
      keyPoints: [
        "Use git restore <file> to discard unstaged local edits carefully.",
        "Use git stash to temporarily park unfinished work when switching branches.",
        "Remember git reflog can rescue accidentally detached or reset commits.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Everyday Feature Branch Workflow",
      language: "bash",
      code: `git status
git switch -c feat/add-search
git add src/app/search/page.tsx
git commit -m "Add client-side lesson search page"
git push -u origin feat/add-search`,
      explanation:
        "Creates an isolated branch, stages just the relevant file, records a descriptive commit, and pushes with upstream tracking.",
      output: "Publishes feat/add-search ready for review and merge.",
    },
    {
      title: "Safe Inspection & Recovery Commands",
      language: "bash",
      code: `# Compact visual commit history
git log --oneline --graph --decorate -n 10

# Inspect changes not yet staged
git diff

# Safely undo a pushed commit without rewriting history
git revert <commit-hash>`,
      explanation:
        "revert appends a new commit undoing the faulty one so teammates pulling the branch never face broken history.",
      output: "Clean visual log and non-destructive rollback commit.",
    },
  ],
  cheatSheet: [
    { topic: "Check state", syntax: "git status && git diff", note: "Inspect before staging" },
    { topic: "New branch", syntax: "git switch -c feat/name", note: "Create & switch cleanly" },
    { topic: "Stage & commit", syntax: "git add -p && git commit -m \"Msg\"", note: "Review hunks interactively" },
    { topic: "Stash work", syntax: "git stash push -m \"wip\" / git stash pop", note: "Park temporary changes" },
    { topic: "Undo pushed", syntax: "git revert <hash>", note: "Safe shared history undo" },
    { topic: "Short history", syntax: "git log --oneline --graph -n 10", note: "Compact branch view" },
  ],
  quiz: [
    {
      question: "Which command safely undoes a commit already shared with others without rewriting history?",
      options: ["git reset --hard", "git revert <hash>", "git clean -fd", "git branch -D"],
      correctIndex: 1,
      explanation: "git revert creates a brand-new commit that reverses the targeted changes cleanly.",
    },
    {
      question: "What is the purpose of a .gitignore file?",
      options: [
        "Encrypts passwords in commits",
        "Prevents untracked temp, build, and secret files from being committed accidentally",
        "Deletes local files",
        "Merges branches automatically",
      ],
      correctIndex: 1,
      explanation: "Listing node_modules, dist, and .env in .gitignore keeps repositories clean and safe.",
    },
    {
      question: "Why use git add -p instead of git add . when committing?",
      options: [
        "It pushes straight to remote",
        "It lets you review and stage specific changes chunk-by-chunk",
        "It ignores syntax errors",
        "It deletes untracked folders",
      ],
      correctIndex: 1,
      explanation: "Patch staging prevents accidental debug logs or unrelated edits from sneaking into commits.",
    },
    {
      question: "What does git fetch do compared to git pull?",
      options: [
        "fetch deletes local branches",
        "fetch downloads remote updates without modifying your current working branch",
        "pull never merges",
        "They are identical",
      ],
      correctIndex: 1,
      explanation: "fetch lets you inspect incoming changes safely before merging or rebasing.",
    },
  ],
  interviewQuestions: [
    {
      question: "Compare git merge and git rebase.",
      answer: "merge joins branches with a merge commit preserving exact history. rebase replays local commits on top of another base for a linear log, but should never be used on shared public commits.",
      level: "Intermediate",
    },
    {
      question: "Explain git reset --soft, --mixed, and --hard.",
      answer: "--soft moves HEAD keeping changes staged. --mixed (default) keeps changes unstaged in the working tree. --hard discards both staged and working edits immediately.",
      level: "Intermediate",
    },
    {
      question: "What should you do if a secret key is accidentally committed and pushed?",
      answer: "Immediately revoke and rotate the secret first, then purge it from repository history carefully — simply deleting it in a new commit leaves it visible in old commits.",
      level: "Advanced",
    },
    {
      question: "What is a merge conflict and how do you resolve it?",
      answer: "A conflict occurs when two branches modify the same lines differently. Open marked files, pick or combine the intended code, remove conflict markers, run tests, stage, and finish the merge.",
      level: "Beginner",
    },
  ],
  roadmap: [
    { step: 1, title: "Snapshots & .gitignore", description: "Init repos, stage hunks, commit cleanly, and ignore build/env files.", topics: ["init", "add -p", "commit", ".gitignore"] },
    { step: 2, title: "Branches & Merging", description: "Isolate features cleanly and resolve merge conflicts calmly.", topics: ["switch", "merge", "Conflicts"] },
    { step: 3, title: "Remotes & Collaboration", description: "Fetch, pull, push, and keep PRs concise.", topics: ["fetch/pull", "push -u", "Reviews"] },
    { step: 4, title: "History & Recovery", description: "Undo safely with revert, restore, stash, and reflog.", topics: ["revert", "restore", "stash", "reflog"] },
    { step: 5, title: "Workflows & Releases", description: "Tag versions and use interactive rebase carefully.", topics: ["Tags", "Interactive rebase", "Bisect"] },
  ],
  projects: {
    beginner: [
      { title: "Personal Notes Repository", description: "Practice staging partial edits, branching, merging, and ignoring temp files.", skills: ["add -p", "Branches", ".gitignore"], estimatedTime: "2 hours" },
    ],
    intermediate: [
      { title: "Intentional Conflict Practice", description: "Create two conflicting edits on separate branches, resolve cleanly, and verify with log --graph.", skills: ["Conflicts", "revert", "stash"], estimatedTime: "3 hours" },
    ],
    advanced: [
      { title: "Bug Hunting with git bisect", description: "Simulate a regression across 20 commits and locate the exact breaking commit using git bisect.", skills: ["bisect", "reflog", "Tags"], estimatedTime: "4 hours" },
    ],
  },
};
