import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ChevronRight, Clock3 } from "lucide-react";
import { Container, LearnCard, TechBadge } from "@/components/common";
import { getArticleBySlug } from "@/lib/articleStore";
import { extractMarkdownHeadings, renderMarkdownToHtml } from "@/lib/markdown";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.status !== "published") {
    return { title: "Article Not Found | Beyond Syntax Labs" };
  }

  return {
    title: `${article.title} | Beyond Syntax Labs`,
    description: article.excerpt || article.title,
  };
}

export default async function PublishedArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  // Strictly block drafts or missing articles from public visitors
  if (!article || article.status !== "published") {
    notFound();
  }

  const html = renderMarkdownToHtml(article.contentMarkdown);
  const headings = extractMarkdownHeadings(article.contentMarkdown);

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-white dark:bg-[#0b101b]">
      {/* Breadcrumb Bar */}
      <div className="border-b border-slate-200 bg-slate-50/70 py-2.5 dark:border-slate-800 dark:bg-[#0f1624]">
        <Container className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 truncate">
            <Link
              href="/articles"
              className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-sky-400"
            >
              <ArrowLeft size={12} />
              <span>Articles</span>
            </Link>
            <ChevronRight size={12} className="text-slate-400" />
            <TechBadge variant="blue" size="xs">
              {article.badge}
            </TechBadge>
            <span className="truncate font-semibold text-slate-900 dark:text-white">
              {article.title}
            </span>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
            <Clock3 size={11} /> {article.readMinutes} min read
          </span>
        </Container>
      </div>

      {/* Stripe Docs × React.dev Article Body + Sticky Right Rail */}
      <Container className="py-8 sm:py-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Center Prose Column (8 cols) */}
          <article className="lg:col-span-8 space-y-6">
            <header className="space-y-3 border-b border-slate-200 pb-6 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                <TechBadge variant="blue" size="xs">
                  {article.badge}
                </TechBadge>
                <span>·</span>
                <span>By {article.authorName}</span>
                <span>·</span>
                <span>{article.readMinutes} min read</span>
                <span>·</span>
                <span>{article.wordCount.toLocaleString()} words</span>
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
                {article.title}
              </h1>

              {article.excerpt && (
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {article.excerpt}
                </p>
              )}
            </header>

            {article.learningPoints.length > 0 && (
              <LearnCard items={article.learningPoints} />
            )}

            <div
              className="book-article-content text-slate-800 dark:text-slate-200"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </article>

          {/* Right Sticky Rail (4 cols): On This Page + Native Sponsor */}
          <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-5">
            {headings.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-900/50">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  On this page
                </p>
                <ul className="mt-2.5 space-y-1.5 border-l border-slate-200 pl-3 text-xs dark:border-slate-800">
                  {headings.map((h) => (
                    <li key={h.id} className={h.level === 3 ? "pl-2.5" : ""}>
                      <a
                        href={`#${h.id}`}
                        className="block truncate text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-sky-400"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]">
              <div className="flex items-center justify-between">
                <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  Sponsored
                </span>
                <span className="font-mono text-[10px] text-slate-400">Partner</span>
              </div>
              <p className="mt-2 text-xs font-bold text-slate-950 dark:text-white">
                Partner with Beyond Syntax Labs
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                Reach senior engineers and staff architects reading our courses and articles.
              </p>
              <Link
                href="/contact"
                className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-indigo-600 hover:underline dark:text-sky-400"
              >
                Partner Inquiries <ArrowUpRight size={11} />
              </Link>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}
