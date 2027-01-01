import type { Metadata } from "next";
import { CheatSheetsClient } from "@/components/CheatSheetsClient";

export const metadata: Metadata = {
  title: "Cheat Sheets",
  description: "Printable quick-reference cheat sheets with copy buttons for all languages and stacks.",
};

export default function CheatSheetsPage() {
  return <CheatSheetsClient />;
}
