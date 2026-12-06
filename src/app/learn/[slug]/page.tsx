import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookArticleReader } from "@/components/learn/BookArticleReader";
import { COURSES } from "@/content/courses";
import { extractBookArticles } from "@/lib/bookArticles";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return COURSES.map((course) => ({
    slug: course.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = COURSES.find((c) => c.slug === slug);
  if (!course) return { title: "Masterclass Not Found" };

  return {
    title: `${course.title} | Engineering Course & Articles`,
    description: course.description,
  };
}

export default async function CourseReaderPage({ params }: Props) {
  const { slug } = await params;
  const course = COURSES.find((c) => c.slug === slug);
  if (!course) notFound();

  // Extract chapters as articles without modifying the underlying raw book
  const articles = extractBookArticles(slug);
  const rawReaderUrl = `/books/${slug}/index.html`;

  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[calc(100vh-3.5rem)] font-mono text-xs text-zinc-500">
          Loading Masterclass Articles...
        </div>
      }
    >
      <BookArticleReader
        course={course}
        articles={articles}
        rawReaderUrl={rawReaderUrl}
      />
    </Suspense>
  );
}
