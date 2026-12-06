import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getStudioSession, hasPermission } from "@/lib/auth";
import {
  getArticleBySlug,
  getStorageMode,
  listAllArticles,
  saveArticle,
  slugify,
  type ArticleCategory,
  type ArticleStatus,
} from "@/lib/articleStore";

export async function GET() {
  const user = await getStudioSession();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const all = listAllArticles();
  const visible = hasPermission(user, "article:edit_any")
    ? all
    : all.filter((a) => a.authorId === user.id);

  return NextResponse.json({
    articles: visible,
    storageMode: getStorageMode(),
    user,
  });
}

export async function POST(request: Request) {
  const user = await getStudioSession();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!hasPermission(user, "article:create")) {
    return NextResponse.json(
      { error: "Forbidden: missing article:create permission." },
      { status: 403 }
    );
  }

  try {
    const body = (await request.json()) as {
      title?: string;
      slug?: string;
      excerpt?: string;
      category?: ArticleCategory;
      badge?: string;
      status?: ArticleStatus;
      learningPoints?: string[];
      contentMarkdown?: string;
    };

    const title = (body.title || "").trim();
    if (!title) {
      return NextResponse.json(
        { error: "Article title is required." },
        { status: 400 }
      );
    }

    const slug = slugify(body.slug || title);
    if (!slug) {
      return NextResponse.json(
        { error: "A valid URL slug is required." },
        { status: 400 }
      );
    }

    if (getArticleBySlug(slug)) {
      return NextResponse.json(
        { error: `An article with slug "${slug}" already exists.` },
        { status: 409 }
      );
    }

    const requestedStatus: ArticleStatus =
      body.status === "published" ? "published" : "draft";

    if (requestedStatus === "published" && !hasPermission(user, "article:publish")) {
      return NextResponse.json(
        { error: "Forbidden: your role cannot publish directly. Save as Draft instead." },
        { status: 403 }
      );
    }

    const now = new Date().toISOString();
    const { record, mode } = await saveArticle({
      slug,
      title,
      excerpt: (body.excerpt || "").trim(),
      category: body.category || "systems",
      badge: (body.badge || "ENGINEERING").trim().toUpperCase(),
      status: requestedStatus,
      learningPoints: Array.isArray(body.learningPoints)
        ? body.learningPoints.map((p) => p.trim()).filter(Boolean)
        : [],
      contentMarkdown: body.contentMarkdown || "",
      authorId: user.id,
      authorName: user.name,
      wordCount: 0,
      readMinutes: 1,
      createdAt: now,
      updatedAt: now,
      publishedAt: requestedStatus === "published" ? now : null,
    });

    revalidatePath("/articles");
    revalidatePath(`/articles/${record.slug}`);

    return NextResponse.json({ article: record, storageMode: mode }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create article." },
      { status: 500 }
    );
  }
}
