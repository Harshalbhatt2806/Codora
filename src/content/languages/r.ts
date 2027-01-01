import type { LanguageContent } from "@/types/content";

export const rContent: LanguageContent = {
  slug: "r",
  name: "R",
  shortName: "R",
  category: "others",
  difficulty: "Intermediate",
  estimatedMinutes: 55,
  badgeColor: "#2563eb",
  tagline: "Statistical programming language for data analysis and visualization.",
  summary:
    "R is built specifically for statistics, exploratory data analysis, reproducible reports, and publication-quality charts. Its vectorized operations and data frames make transforming tabular datasets remarkably concise.",
  uses: [
    "Statistical testing, regression, and forecasting",
    "Exploratory data analysis and cleaning messy spreadsheets",
    "Publication-ready charts and interactive dashboards",
    "Academic research and reproducible analytical notebooks",
    "Time-series analysis and survey reporting",
  ],
  theory: [
    {
      title: "1. Vectors & Vectorized Math",
      content:
        "Almost everything in R operates on vectors at once — you rarely need explicit loops for arithmetic or filtering. Remember that R indexing starts at 1, not 0, and missing values are represented by NA.",
      keyPoints: [
        "Use <- as the idiomatic assignment operator.",
        "Pass na.rm = TRUE to summary functions like mean() and sum().",
        "Check data types with str() and summary().",
      ],
    },
    {
      title: "2. Data Frames & Pipe Pipelines",
      content:
        "Data frames store tabular columns of equal length. Modern R ships with the native pipe operator (|>) to pass datasets clearly from one transformation step to the next.",
      keyPoints: [
        "Keep raw input data untouched; write cleaned outputs separately.",
        "Use factors for ordered categorical variables.",
        "Subset cleanly by column name or logical vector mask.",
      ],
    },
    {
      title: "3. Reproducible Reports & Visualization",
      content:
        "Pair analysis scripts with parameterized report templates so tables and plots regenerate automatically whenever input CSV data updates.",
      keyPoints: [
        "Label chart axes, titles, and units explicitly.",
        "Always check distributions visually before trusting averages.",
        "Use set.seed() whenever simulations involve random sampling.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Summarizing Scores with Vectorized Functions",
      language: "r",
      code: `scores <- c(78, 85, 92, NA, 88, 95)

avg_score <- mean(scores, na.rm = TRUE)
top_scores <- scores[!is.na(scores) & scores >= 85]

cat("Average:", round(avg_score, 1), "\n")
cat("Scores >= 85:", paste(top_scores, collapse = ", "), "\n")`,
      explanation:
        "na.rm = TRUE ignores missing values, and logical indexing filters values cleanly without writing a single loop.",
      output: "Average: 87.6\nScores >= 85: 85, 92, 88, 95",
    },
    {
      title: "Grouping a Data Frame with Native Pipe",
      language: "r",
      code: `lessons <- data.frame(
  track = c("frontend", "frontend", "backend", "backend"),
  minutes = c(45, 60, 70, 55)
)

summary_tbl <- lessons |>
  aggregate(minutes ~ track, FUN = mean)

print(summary_tbl)`,
      explanation:
        "The native |> pipe passes lessons smoothly into aggregate(), computing average minutes per track.",
      output: "     track minutes\n1  backend    62.5\n2 frontend    52.5",
    },
  ],
  cheatSheet: [
    { topic: "Assign / Vector", syntax: "x <- c(1, 2, 3)", note: "1-based indexing" },
    { topic: "Ignore NA", syntax: "mean(x, na.rm = TRUE)", note: "Prevents NA result" },
    { topic: "Native pipe", syntax: "df |> head(5)", note: "Readable step chaining" },
    { topic: "Inspect table", syntax: "str(df); summary(df)", note: "Types & quartiles" },
    { topic: "Read CSV", syntax: "df <- read.csv(\"data.csv\")", note: "Loads tabular file" },
    { topic: "Reproducibility", syntax: "set.seed(42)", note: "Repeatable random draws" },
  ],
  quiz: [
    {
      question: "Where does vector and list indexing start in R?",
      options: ["0", "1", "-1", "2"],
      correctIndex: 1,
      explanation: "R uses 1-based indexing, so x[1] returns the first element.",
    },
    {
      question: "What does mean(c(10, 20, NA)) return without extra arguments?",
      options: ["15", "10", "NA", "0"],
      correctIndex: 2,
      explanation: "Unknown values propagate unless you explicitly set na.rm = TRUE.",
    },
    {
      question: "What is the purpose of set.seed()?",
      options: [
        "Encrypting CSV files",
        "Making random sampling and simulations repeatable",
        "Sorting data frames",
        "Installing packages",
      ],
      correctIndex: 1,
      explanation: "Setting a fixed seed lets anyone reproduce identical random results.",
    },
    {
      question: "What does the native pipe operator |> do?",
      options: [
        "Compares two strings",
        "Passes the left-hand value as the first argument of the right-hand call",
        "Deletes missing values",
        "Creates loops",
      ],
      correctIndex: 1,
      explanation: "Pipes make chained data cleaning steps read naturally from top to bottom.",
    },
  ],
  interviewQuestions: [
    {
      question: "Explain the difference between a vector, matrix, and data frame.",
      answer: "Vectors are 1D homogeneous sequences. Matrices are 2D homogeneous grids. Data frames are 2D tables where each column can hold a different type (numeric, character, factor).",
      level: "Beginner",
    },
    {
      question: "Why should you vectorize calculations instead of writing for-loops in R?",
      answer: "Vectorized primitives run inside compiled C/Fortran routines under the hood, making them dramatically faster and shorter than interpreted R loops.",
      level: "Intermediate",
    },
    {
      question: "How do factors help statistical modeling?",
      answer: "Factors store discrete categories with explicit levels (and optional ordering), letting plots and regression functions treat categorical predictors accurately.",
      level: "Intermediate",
    },
    {
      question: "How do you distinguish NA, NaN, and NULL in R?",
      answer: "NA marks a missing value inside a vector. NaN represents an undefined math result (like 0/0). NULL denotes an empty or absent object.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Vectors & Data Types", description: "Master c(), 1-based slicing, NA handling, and lists.", topics: ["Vectors", "NA", "Factors", "Functions"] },
    { step: 2, title: "Data Frames & Pipes", description: "Clean, filter, join, and summarize tabular files.", topics: ["read.csv", "Pipes", "aggregate", "Merging"] },
    { step: 3, title: "Visualization", description: "Build clear histograms, scatter plots, and faceted trends.", topics: ["Labels", "Distributions", "Box plots"] },
    { step: 4, title: "Statistics & Models", description: "Run hypothesis tests and linear regressions responsibly.", topics: ["lm()", "Correlations", "Residuals"] },
    { step: 5, title: "Reproducible Reports", description: "Automate clean summary exports.", topics: ["set.seed", "Parameterized reports", "Scripts"] },
  ],
  projects: {
    beginner: [
      { title: "Survey Data Cleaner", description: "Load a messy CSV, handle NAs, standardize categories, and print summary stats.", skills: ["read.csv", "NA handling", "Factors"], estimatedTime: "4 hours" },
    ],
    intermediate: [
      { title: "Study Time Regression Report", description: "Analyze practice hours vs quiz scores, visualize trend lines, and document assumptions.", skills: ["lm()", "Plots", "Pipes"], estimatedTime: "8 hours" },
    ],
    advanced: [
      { title: "Automated Monthly KPI Deck", description: "Generate repeatable multi-chart reports straight from updated CSV drops.", skills: ["Automation", "Visualizations", "Reproducibility"], estimatedTime: "14 hours" },
    ],
  },
};
