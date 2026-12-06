import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import { ComingSoon, Container, SectionTitle, TechBadge } from "@/components/common";
import { listPublishedArticles } from "@/lib/articleStore";

export const metadata: Metadata = {
  title: "Engineering Articles | Beyond Syntax Labs",
  description:
    "First-principles engineering articles and production post-mortems. Keep Learning. Keep Evolving.",
};

export const dynamic = "force-dynamic";

export default function ArticlesPage() {
  const published = listPublishedArticles();

  if (published.length === 0) {
    return (
      <ComingSoon
        eyebrow="Coming Soon"
        title="Engineering Articles"
        description="We are crafting a clean, focused articles experience for deep-dive engineering guides and production post-mortems. Check back soon — or start with our structured courses today."
      />
    );
  }

  return (
    <div className="py-8 sm:py-12">
      <Container className="space-y-8">
        <SectionTitle
          eyebrow="Engineering Knowledge Hub"
          title="First-Principles Engineering Articles"
          description="Deep-dive architecture guides, code comparisons, and production post-mortems published by the Beyond Syntax Labs team."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {published.map((article) => (
            <Link
              key={article.slug}
              href={`/articles/${article.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-sky-400 hover:shadow-sm dark:border-slate-800 dark:bg-[#111827] dark:hover:border-sky-500/50"
            >
              <div>
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 dark:border-slate-800">
                  <TechBadge variant="blue" size="xs">
                    {article.badge}
                  </TechBadge>
                  <span className="font-mono text-[10px] text-slate-400">
                    {article.readMinutes}m read
                  </span>
                </div>

                <h3 className="mt-3 text-sm font-bold text-slate-950 group-hover:text-indigo-600 transition-colors dark:text-white dark:group-hover:text-sky-300 line-clamp-2">
                  {article.title}
                </h3>

                {article.excerpt && (
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
                    {article.excerpt}
                  </p>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between pt-2.5 border-t border-slate-100 dark:border-slate-800 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <Clock3 size={11} /> {article.authorName}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-indigo-600 dark:text-sky-400">
                  Read <ArrowRight size={11} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
