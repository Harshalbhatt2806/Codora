import type { Metadata } from "next";
import { ProjectsClient } from "@/components/ProjectsClient";

export const metadata: Metadata = {
  title: "Projects",
  description: "Filterable beginner, intermediate, and advanced coding project ideas across all topics.",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
