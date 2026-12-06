import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { canEditArticle, getStudioSession, hasPermission } from "@/lib/auth";
import {
  deleteArticle,
  getArticleBySlug,
  saveArticle,
  type ArticleCategory,
  type ArticleStatus,
} from "@/lib/articleStore";

interface RouteContext {
  params: Promise<{ slug: string }>;
}

export async function GET(_request: Request, { params }: RouteContext) {
  const user = await getStudioSession();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return NextResponse.json({ error: "Article not found." }, { status: 404 });
  }

  if (!canEditArticle(user, article.authorId)) {
    return NextResponse.json(
      { error: "Forbidden: you do not have permission to access this article." },
      { status: 403 }
    );
  }

  return NextResponse.json({ article });
}

export async function PATCH(request: Request, { params }: RouteContext) {
  const user = await getStudioSession();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await params;
  const existing = getArticleBySlug(slug);
  if (!existing) {
    return NextResponse.json({ error: "Article not found." }, { status: 404 });
  }

  if (!canEditArticle(user, existing.authorId)) {
    return NextResponse.json(
      { error: "Forbidden: you cannot edit this article." },
      { status: 403 }
    );
  }

  try {
    const body = (await request.json()) as {
      title?: string;
      excerpt?: string;
      category?: ArticleCategory;
      badge?: string;
      status?: ArticleStatus;
      learningPoints?: string[];
      contentMarkdown?: string;
    };

    const nextStatus: ArticleStatus =
      body.status === "published" || body.status === "draft"
        ? body.status
        : existing.status;

    if (
      nextStatus !== existing.status &&
      !hasPermission(user, "article:publish")
    ) {
      return NextResponse.json(
        { error: "Forbidden: your role does not have article:publish permission." },
        { status: 403 }
      );
    }

    const now = new Date().toISOString();
    const { record, mode } = await saveArticle({
      ...existing,
      title: body.title !== undefined ? body.title.trim() || existing.title : existing.title,
      excerpt: body.excerpt !== undefined ? body.excerpt.trim() : existing.excerpt,
      category: body.category ?? existing.category,
      badge:
        body.badge !== undefined
          ? body.badge.trim().toUpperCase() || existing.badge
          : existing.badge,
      status: nextStatus,
      learningPoints: Array.isArray(body.learningPoints)
        ? body.learningPoints.map((p) => p.trim()).filter(Boolean)
        : existing.learningPoints,
      contentMarkdown:
        body.contentMarkdown !== undefined
          ? body.contentMarkdown
          : existing.contentMarkdown,
      publishedAt:
        nextStatus === "published"
          ? existing.publishedAt || now
          : null,
    });

    revalidatePath("/articles");
    revalidatePath(`/articles/${record.slug}`);

    return NextResponse.json({ article: record, storageMode: mode });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update article." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const user = await getStudioSession();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!hasPermission(user, "article:delete")) {
    return NextResponse.json(
      { error: "Forbidden: only Admin can delete articles." },
      { status: 403 }
    );
  }

  const { slug } = await params;
  const existing = getArticleBySlug(slug);
  if (!existing) {
    return NextResponse.json({ error: "Article not found." }, { status: 404 });
  }

  try {
    const { mode } = await deleteArticle(slug);
    revalidatePath("/articles");
    revalidatePath(`/articles/${slug}`);
    return NextResponse.json({ deleted: slug, storageMode: mode });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to delete article." },
      { status: 500 }
    );
  }
}
