import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { canEditArticle, getStudioSession, hasPermission } from "@/lib/auth";
import { getArticleBySlug } from "@/lib/articleStore";
import { ArticleEditorClient } from "@/components/studio/ArticleEditorClient";

export const metadata: Metadata = {
  title: "Article Editor | Beyond Syntax Labs Studio",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function StudioEditorPage({ params }: Props) {
  const user = await getStudioSession();
  if (!user) {
    redirect("/studio/login");
  }

  const { slug } = await params;

  if (slug === "new") {
    if (!hasPermission(user, "article:create")) {
      redirect("/studio");
    }
    return <ArticleEditorClient initialArticle={null} isNew user={user} />;
  }

  const article = getArticleBySlug(slug);
  if (!article) notFound();

  if (!canEditArticle(user, article.authorId)) {
    redirect("/studio");
  }

  return <ArticleEditorClient initialArticle={article} isNew={false} user={user} />;
}
