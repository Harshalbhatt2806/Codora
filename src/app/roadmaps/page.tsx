import type { Metadata } from "next";
import { RoadmapsClient } from "@/components/RoadmapsClient";

export const metadata: Metadata = {
  title: "Roadmaps",
  description: "Interactive step-by-step learning roadmaps for every programming language and stack.",
};

export default function RoadmapsPage() {
  return <RoadmapsClient />;
}
