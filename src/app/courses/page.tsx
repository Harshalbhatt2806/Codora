import type { Metadata } from "next";
import { Suspense } from "react";
import { CoursesBrowser } from "@/components/CoursesBrowser";

export const metadata: Metadata = {
  title: "Courses",
  description: "Browse programming tutorials across frontend, backend, databases, mobile, systems, and full stack.",
};

export default function CoursesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-muted sm:px-6 lg:px-8">
          Loading courses...
        </div>
      }
    >
      <CoursesBrowser />
    </Suspense>
  );
}
