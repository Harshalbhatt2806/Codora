import type { Metadata } from "next";
import { QuizzesClient } from "@/components/QuizzesClient";

export const metadata: Metadata = {
  title: "Quizzes",
  description: "Interactive programming quizzes with instant explanations and browser-saved best scores.",
};

export default function QuizzesPage() {
  return <QuizzesClient />;
}
