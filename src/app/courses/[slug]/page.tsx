import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_LANGUAGES, getAdjacentLanguages, getLanguageBySlug } from "@/content";
import { LessonView } from "@/components/LessonView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_LANGUAGES.map((lang) => ({ slug: lang.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const lang = getLanguageBySlug(slug);
  if (!lang) return { title: "Lesson Not Found" };
  return {
    title: `${lang.name} Tutorial`,
    description: lang.summary,
  };
}

export default async function LessonPage({ params }: PageProps) {
  const { slug } = await params;
  const lang = getLanguageBySlug(slug);
  if (!lang) notFound();

  const { prev, next } = getAdjacentLanguages(slug);
  return <LessonView lang={lang} prev={prev} next={next} />;
}
