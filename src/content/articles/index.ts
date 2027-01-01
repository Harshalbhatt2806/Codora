import type { ArticleContent, ArticleTopicId, ArticleTopicMeta } from "@/types/extras";
import { algoArticles, dbmsArticles, dsArticles, oopArticles } from "./part-a";
import { aptitudeArticles, networkArticles, osArticles, systemDesignArticles } from "./part-b";

export const ARTICLE_TOPICS: ArticleTopicMeta[] = [
  { id: "data-structures", name: "Data Structures", description: "Arrays, linked lists, trees, and trade-offs.", accent: "#0d9488" },
  { id: "algorithms", name: "Algorithms", description: "Search, sorting, complexity, and divide-and-conquer.", accent: "#4f46e5" },
  { id: "oop", name: "OOP", description: "Four pillars, clean abstractions, and design patterns.", accent: "#9333ea" },
  { id: "dbms", name: "DBMS", description: "ACID transactions, isolation levels, and indexing.", accent: "#0284c7" },
  { id: "operating-systems", name: "Operating Systems", description: "Process lifecycles, threads, and CPU scheduling.", accent: "#ea580c" },
  { id: "computer-networks", name: "Computer Networks", description: "TCP handshakes, HTTP lifecycle, and caching.", accent: "#16a34a" },
  { id: "system-design", name: "System Design", description: "Load balancing, horizontal scaling, and LRU caches.", accent: "#db2777" },
  { id: "aptitude", name: "Aptitude", description: "Speed-distance shortcuts and probability formulas.", accent: "#d97706" },
];

export const ALL_ARTICLES: ArticleContent[] = [
  ...dsArticles,
  ...algoArticles,
  ...oopArticles,
  ...dbmsArticles,
  ...osArticles,
  ...networkArticles,
  ...systemDesignArticles,
  ...aptitudeArticles,
];

export function getArticleTopic(id: ArticleTopicId): ArticleTopicMeta | undefined {
  return ARTICLE_TOPICS.find((t) => t.id === id);
}

export function getArticleBySlug(slug: string): ArticleContent | undefined {
  return ALL_ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(article: ArticleContent): ArticleContent[] {
  return article.relatedSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((a): a is ArticleContent => Boolean(a));
}
