import fs from "fs";
import path from "path";
import { COURSES, type Course } from "@/content/courses";
import { highlightHtmlCodeBlocks } from "@/lib/syntaxHighlight";

export interface BookArticle {
  id: string;
  title: string;
  wordCount: number;
  duration: string;
  html: string;
  summary: string;
}

export interface MasterclassArticleItem {
  id: string;
  title: string;
  courseSlug: string;
  courseTitle: string;
  category: string;
  badge: string;
  icon: string;
  duration: string;
  wordCount: number;
  summary: string;
  href: string;
}

/**
 * Extracts individual chapter articles from a book's raw HTML file
 * without modifying the underlying book file.
 */
export function extractBookArticles(slug: string): BookArticle[] {
  const filePath = path.join(process.cwd(), "public", "books", slug, "index.html");
  if (!fs.existsSync(filePath)) {
    return [];
  }

  const rawHtml = fs.readFileSync(filePath, "utf8");
  const articles: BookArticle[] = [];

  // Strategy 1: Look for <section id="..." class="chapter-container">
  const secRegex = /<section\s+id=["']([^"']+)["'][^>]*>([\s\S]*?)<\/section>/gi;
  let match;
  while ((match = secRegex.exec(rawHtml)) !== null) {
    const id = match[1];
    if (id === "table-of-contents" || id === "toc") continue;
    const content = match[2];
    const titleMatch =
      content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) ||
      content.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
    const title = titleMatch ? cleanText(titleMatch[1]) : formatSlugToTitle(id);

    // Extract first informative paragraph as summary
    const summaryMatch = content.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
    const summary = summaryMatch ? cleanText(summaryMatch[1]).slice(0, 180) + "..." : "";

    const textOnly = content.replace(/<[^>]+>/g, " ");
    const words = textOnly.split(/\s+/).filter(Boolean);
    const wordCount = words.length;

    if (wordCount > 50) {
      articles.push({
        id,
        title,
        wordCount,
        duration: `${Math.max(2, Math.round(wordCount / 200))}m`,
        html: cleanArticleHtml(content),
        summary,
      });
    }
  }

  // Strategy 2: Fallback split by <h1> if structured <section> wasn't present
  if (articles.length <= 1) {
    articles.length = 0;
    const h1Regex = /<h1[^>]*>([\s\S]*?)<\/h1>/gi;
    const h1Matches = [...rawHtml.matchAll(h1Regex)];

    for (let i = 0; i < h1Matches.length; i++) {
      const currentH1 = h1Matches[i];
      const title = cleanText(currentH1[1]);
      if (title.toLowerCase().includes("table of contents") || title.length < 3) continue;

      const startIndex = currentH1.index;
      const nextIndex =
        i + 1 < h1Matches.length ? h1Matches[i + 1].index : rawHtml.indexOf("</body>");
      const content = rawHtml.substring(startIndex, nextIndex !== -1 ? nextIndex : undefined);

      const summaryMatch = content.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
      const summary = summaryMatch ? cleanText(summaryMatch[1]).slice(0, 180) + "..." : "";

      const textOnly = content.replace(/<[^>]+>/g, " ");
      const words = textOnly.split(/\s+/).filter(Boolean);
      const wordCount = words.length;

      if (wordCount > 50) {
        articles.push({
          id: `chapter-${articles.length + 1}`,
          title,
          wordCount,
          duration: `${Math.max(2, Math.round(wordCount / 200))}m`,
          html: cleanArticleHtml(content),
          summary,
        });
      }
    }
  }

  return articles;
}

/**
 * Returns all articles across all 16 books for cataloging on the /articles index.
 */
export function getAllMasterclassArticles(): MasterclassArticleItem[] {
  const allItems: MasterclassArticleItem[] = [];

  for (const course of COURSES) {
    const articles = extractBookArticles(course.slug);
    for (const art of articles) {
      allItems.push({
        id: art.id,
        title: art.title,
        courseSlug: course.slug,
        courseTitle: course.title,
        category: course.category,
        badge: course.badge,
        icon: course.icon,
        duration: art.duration,
        wordCount: art.wordCount,
        summary: art.summary,
        href: `/learn/${course.slug}?article=${encodeURIComponent(art.id)}`,
      });
    }
  }

  return allItems;
}

function cleanText(str: string): string {
  return str
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .trim();
}

function formatSlugToTitle(slug: string): string {
  return slug
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function cleanArticleHtml(raw: string): string {
  // Strip external script tags to keep reader safe and fast, then colorize plain code blocks
  const sanitized = raw
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/onclick=["'][^"']*["']/gi, "");
  return highlightHtmlCodeBlocks(sanitized);
}
