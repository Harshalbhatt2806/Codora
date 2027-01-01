import type { LanguageContent } from "@/types/content";

export const dockerContent: LanguageContent = {
  slug: "docker",
  name: "Docker",
  shortName: "DKR",
  category: "others",
  difficulty: "Intermediate",
  estimatedMinutes: 60,
  badgeColor: "#0284c7",
  tagline: "Package apps and dependencies into portable, repeatable containers.",
  summary:
    "Docker bundles application code, runtime, libraries, and configuration inside lightweight containers that run identically on laptops, CI pipelines, and servers. Images build cleanly in cached layers from a declarative Dockerfile.",
  uses: [
    "Eliminating 'works on my machine' differences across teams",
    "Spinning up local databases and caches in one command",
    "Shipping small, reproducible production images via multi-stage builds",
    "Isolating services inside predictable networks and resource limits",
    "Running repeatable automated tests inside clean CI environments",
  ],
  theory: [
    {
      title: "1. Images, Layers & Containers",
      content:
        "An image is a read-only template built from stacked cached layers; a container is a running instance of that image. Copy lockfiles and install dependencies BEFORE copying source code so edits keep caches warm.",
      keyPoints: [
        "Always add a .dockerignore file excluding node_modules, .git, and .env.",
        "Pin base image tags (for example node:22-alpine) instead of floating :latest.",
        "Keep containers stateless and store persistent files in volumes.",
      ],
    },
    {
      title: "2. Multi-Stage Builds & Security",
      content:
        "Multi-stage Dockerfiles compile assets inside a build stage and copy only final runtime artifacts into a minimal final image. Always switch away from root with a non-root USER instruction.",
      keyPoints: [
        "Smaller images download faster and reduce attack surface.",
        "Never bake API keys or passwords into Dockerfile ENV or ARG layers.",
        "Define HEALTHCHECK so orchestrators know when the service is ready.",
      ],
    },
    {
      title: "3. Compose for Multi-Service Dev",
      content:
        "Compose files describe cooperating services (app, database, cache), named volumes, networks, and health-based startup order in one readable YAML file.",
      keyPoints: [
        "Use depends_on with condition: service_healthy when starting databases.",
        "Bind host ports only when local debugging needs direct access.",
        "Pass runtime secrets via env_file excluded from version control.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Multi-Stage Production Dockerfile",
      language: "dockerfile",
      code: `FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
USER node
COPY --from=builder --chown=node:node /app/.next ./.next
COPY --from=builder --chown=node:node /app/package.json ./package.json
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
EXPOSE 3000
CMD ["npm", "start"]`,
      explanation:
        "Separating dependency installation, build, and runtime keeps layers cached and runs the final container as the non-root node user.",
      output: "Builds a clean, repeatable production container image.",
    },
    {
      title: "Local Multi-Service Compose File",
      language: "yaml",
      code: `services:
  db:
    image: postgres:17-alpine
    environment:
      POSTGRES_DB: app_dev
      POSTGRES_USER: dev
      POSTGRES_PASSWORD: \${DB_PASSWORD:-localdev}
    volumes:
      - pg_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U dev -d app_dev"]
      interval: 5s
      retries: 5

volumes:
  pg_data:`,
      explanation:
        "Named volume pg_data preserves database files across container restarts while the health check reports exact readiness.",
      output: "Starts a persistent local PostgreSQL service with docker compose up -d.",
    },
  ],
  cheatSheet: [
    { topic: "Build image", syntax: "docker build -t app:1.0 .", note: "Builds from Dockerfile" },
    { topic: "Run detached", syntax: "docker run -d -p 3000:3000 app:1.0", note: "Maps host:container port" },
    { topic: "View logs", syntax: "docker logs -f <container>", note: "Follows stdout/stderr" },
    { topic: "Shell inspect", syntax: "docker exec -it <container> sh", note: "Debug inside container" },
    { topic: "Compose up", syntax: "docker compose up -d --build", note: "Starts multi-service stack" },
    { topic: "Clean unused", syntax: "docker system prune", note: "Reclaims stopped data" },
  ],
  quiz: [
    {
      question: "Why copy package.json and run npm ci before COPY . . in a Dockerfile?",
      options: [
        "To disable caching",
        "To reuse the cached dependency layer whenever only source code changes",
        "To hide source files",
        "Because Docker requires alphabetical order",
      ],
      correctIndex: 1,
      explanation: "Layer ordering drastically cuts rebuild times during everyday development.",
    },
    {
      question: "What is the main benefit of a multi-stage Docker build?",
      options: [
        "It adds extra compilers to production",
        "It leaves build tools behind, yielding smaller and safer runtime images",
        "It disables volumes",
        "It replaces Compose",
      ],
      correctIndex: 1,
      explanation: "Only the compiled artifacts ship in the final stage, shrinking size and attack surface.",
    },
    {
      question: "Why should database data live inside a Docker volume instead of the container filesystem?",
      options: [
        "Volumes make SQL faster automatically",
        "Container filesystems are ephemeral and vanish when containers are replaced",
        "Containers cannot store files",
        "Volumes encrypt passwords automatically",
      ],
      correctIndex: 1,
      explanation: "Named volumes persist data cleanly across image upgrades and container recreations.",
    },
    {
      question: "What should never be hardcoded inside a Dockerfile?",
      options: ["WORKDIR", "EXPOSE", "Production passwords or secret API tokens", "CMD"],
      correctIndex: 2,
      explanation: "Image layers remain readable via docker history; always inject secrets at runtime.",
    },
  ],
  interviewQuestions: [
    {
      question: "How do containers differ from virtual machines?",
      answer: "VMs virtualize full hardware and boot separate guest operating systems. Containers share the host OS kernel using namespaces and cgroups, making them start in milliseconds with minimal overhead.",
      level: "Beginner",
    },
    {
      question: "What does a .dockerignore file prevent?",
      answer: "It stops sending huge or sensitive directories (node_modules, .git, .env, local builds) into the Docker build context, speeding builds and preventing leaked secrets.",
      level: "Beginner",
    },
    {
      question: "Explain ENTRYPOINT vs CMD.",
      answer: "ENTRYPOINT defines the fixed executable a container runs. CMD sets default arguments (or default command if no ENTRYPOINT exists) that users can override at runtime.",
      level: "Intermediate",
    },
    {
      question: "Why run containers as a non-root user?",
      answer: "If an attacker exploits the app process, non-root privileges limit damage inside the container and sharply reduce container-escape risk on the host.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Images & Containers", description: "Pull, run, inspect logs, map ports, and exec into containers.", topics: ["run", "ps", "logs", "exec"] },
    { step: 2, title: "Dockerfiles & Caching", description: "Write clean cached builds with .dockerignore and pinned tags.", topics: ["Layers", ".dockerignore", "Tag pinning"] },
    { step: 3, title: "Multi-Stage & Security", description: "Shrink images and run safely as non-root users.", topics: ["Multi-stage", "USER", "HEALTHCHECK"] },
    { step: 4, title: "Volumes & Networks", description: "Persist data safely and isolate service traffic.", topics: ["Volumes", "Bind mounts", "Bridge networks"] },
    { step: 5, title: "Compose Stacks", description: "Orchestrate full local environments in one YAML file.", topics: ["Compose", "Health depends", "env_file"] },
  ],
  projects: {
    beginner: [
      { title: "Containerized Static Site", description: "Package a small HTML/CSS/JS site into a minimal server image with clean .dockerignore.", skills: ["Dockerfile", "Ports", ".dockerignore"], estimatedTime: "3 hours" },
    ],
    intermediate: [
      { title: "Multi-Stage API Container", description: "Build a slim non-root API image with health check endpoint and pinned versions.", skills: ["Multi-stage", "USER", "HEALTHCHECK"], estimatedTime: "6 hours" },
    ],
    advanced: [
      { title: "Full Local Compose Stack", description: "Wire a frontend, backend API, and PostgreSQL database with named volumes and startup health gates.", skills: ["Compose", "Networks", "Volumes"], estimatedTime: "11 hours" },
    ],
  },
};
