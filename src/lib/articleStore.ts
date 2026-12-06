import fs from "fs";
import path from "path";

export type ArticleStatus = "draft" | "published";

export type ArticleCategory =
  | "java"
  | "spring"
  | "systems"
  | "ai"
  | "frontend"
  | "foundations";

export interface ArticleRecord {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  badge: string;
  status: ArticleStatus;
  learningPoints: string[];
  contentMarkdown: string;
  authorId: string;
  authorName: string;
  wordCount: number;
  readMinutes: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

export function getStorageMode(): "github" | "local" {
  return process.env.GITHUB_TOKEN && process.env.GITHUB_REPO
    ? "github"
    : "local";
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function computeReadingStats(markdown: string): {
  wordCount: number;
  readMinutes: number;
} {
  const words = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*`_\-\[\]()]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const wordCount = words.length;
  const readMinutes = Math.max(1, Math.round(wordCount / 200));
  return { wordCount, readMinutes };
}

function serializeFrontmatter(record: ArticleRecord): string {
  const meta = {
    slug: record.slug,
    title: record.title,
    excerpt: record.excerpt,
    category: record.category,
    badge: record.badge,
    status: record.status,
    learningPoints: record.learningPoints,
    authorId: record.authorId,
    authorName: record.authorName,
    wordCount: record.wordCount,
    readMinutes: record.readMinutes,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
    publishedAt: record.publishedAt,
  };

  return `---\n${JSON.stringify(meta, null, 2)}\n---\n\n${record.contentMarkdown.trim()}\n`;
}

function parseMarkdownFile(raw: string, fallbackSlug: string): ArticleRecord | null {
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);
  if (!match) return null;

  try {
    const meta = JSON.parse(match[1]) as Partial<ArticleRecord>;
    const contentMarkdown = (match[2] || "").trim();
    const stats = computeReadingStats(contentMarkdown);

    return {
      slug: meta.slug || fallbackSlug,
      title: meta.title || fallbackSlug,
      excerpt: meta.excerpt || "",
      category: meta.category || "systems",
      badge: meta.badge || "ENGINEERING",
      status: meta.status === "published" ? "published" : "draft",
      learningPoints: Array.isArray(meta.learningPoints) ? meta.learningPoints : [],
      contentMarkdown,
      authorId: meta.authorId || "admin-local",
      authorName: meta.authorName || "Beyond Syntax Labs",
      wordCount: meta.wordCount ?? stats.wordCount,
      readMinutes: meta.readMinutes ?? stats.readMinutes,
      createdAt: meta.createdAt || new Date().toISOString(),
      updatedAt: meta.updatedAt || new Date().toISOString(),
      publishedAt: meta.publishedAt ?? null,
    };
  } catch {
    return null;
  }
}

function ensureLocalDir() {
  if (!fs.existsSync(ARTICLES_DIR)) {
    fs.mkdirSync(ARTICLES_DIR, { recursive: true });
  }
}

export function listAllArticles(): ArticleRecord[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const files = fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("."));

  const records: ArticleRecord[] = [];
  for (const file of files) {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8");
    const parsed = parseMarkdownFile(raw, slug);
    if (parsed) records.push(parsed);
  }

  return records.sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

export function listPublishedArticles(): ArticleRecord[] {
  return listAllArticles()
    .filter((a) => a.status === "published")
    .sort(
      (a, b) =>
        new Date(b.publishedAt || b.updatedAt).getTime() -
        new Date(a.publishedAt || a.updatedAt).getTime()
    );
}

export function getArticleBySlug(slug: string): ArticleRecord | null {
  const safeSlug = slugify(slug);
  if (!safeSlug) return null;
  const filePath = path.join(ARTICLES_DIR, `${safeSlug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  return parseMarkdownFile(raw, safeSlug);
}

async function syncToGitHub(
  slug: string,
  content: string | null,
  commitMessage: string
): Promise<void> {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO;
  const branch = process.env.GITHUB_BRANCH || "main";
  if (!token || !repo) return;

  const repoPath = `content/articles/${slug}.md`;
  const url = `https://api.github.com/repos/${repo}/contents/${repoPath}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
  };

  // Check if file already exists to get its SHA
  let existingSha: string | undefined;
  const getRes = await fetch(`${url}?ref=${encodeURIComponent(branch)}`, { headers });
  if (getRes.ok) {
    const data = (await getRes.json()) as { sha?: string };
    existingSha = data.sha;
  }

  if (content === null) {
    if (!existingSha) return;
    const delRes = await fetch(url, {
      method: "DELETE",
      headers,
      body: JSON.stringify({
        message: commitMessage,
        sha: existingSha,
        branch,
      }),
    });
    if (!delRes.ok) {
      throw new Error(`GitHub delete failed (${delRes.status})`);
    }
    return;
  }

  const putRes = await fetch(url, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message: commitMessage,
      content: Buffer.from(content, "utf8").toString("base64"),
      branch,
      ...(existingSha ? { sha: existingSha } : {}),
    }),
  });

  if (!putRes.ok) {
    throw new Error(`GitHub commit failed (${putRes.status})`);
  }
}

export async function saveArticle(
  record: ArticleRecord
): Promise<{ record: ArticleRecord; mode: "github" | "local" }> {
  const safeSlug = slugify(record.slug || record.title);
  if (!safeSlug) {
    throw new Error("A valid article title or slug is required.");
  }

  const stats = computeReadingStats(record.contentMarkdown);
  const normalized: ArticleRecord = {
    ...record,
    slug: safeSlug,
    wordCount: stats.wordCount,
    readMinutes: stats.readMinutes,
    updatedAt: new Date().toISOString(),
  };

  const fileContent = serializeFrontmatter(normalized);
  const mode = getStorageMode();

  if (mode === "github") {
    await syncToGitHub(
      safeSlug,
      fileContent,
      `${normalized.status === "published" ? "publish" : "draft"}(article): ${normalized.title}`
    );
  }

  // Write locally when filesystem is writable (local dev / self-hosted)
  try {
    ensureLocalDir();
    fs.writeFileSync(path.join(ARTICLES_DIR, `${safeSlug}.md`), fileContent, "utf8");
  } catch (err) {
    if (mode === "local") {
      throw err;
    }
  }

  return { record: normalized, mode };
}

export async function deleteArticle(
  slug: string
): Promise<{ mode: "github" | "local" }> {
  const safeSlug = slugify(slug);
  const mode = getStorageMode();

  if (mode === "github") {
    await syncToGitHub(safeSlug, null, `delete(article): ${safeSlug}`);
  }

  try {
    const filePath = path.join(ARTICLES_DIR, `${safeSlug}.md`);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch (err) {
    if (mode === "local") throw err;
  }

  return { mode };
}
