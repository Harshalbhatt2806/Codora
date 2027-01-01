import type { Metadata } from "next";
import { SearchClient } from "@/components/SearchClient";

export const metadata: Metadata = {
  title: "Search",
  description: "Search across all programming tutorials, code examples, interview questions, cheat sheets, and projects.",
};

export default function SearchPage() {
  return <SearchClient />;
}
