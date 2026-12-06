import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Sparkles } from "lucide-react";
import { ArticleCallout } from "@/components/articles/ArticleCallout";
import { CodeExample } from "@/components/articles/CodeExample";
import { ProblemVisual } from "@/components/articles/ProblemVisual";
import { SolutionVisual } from "@/components/articles/SolutionVisual";
import { AdSlot } from "@/components/common/AdSlot";
import { Container } from "@/components/common/Container";

export type FoundationArticle = {
  title: string;
  technology: string;
  duration: string;
  description: string;
  prerequisites: string[];
  learning: string[];
  story: string;
  engineeringProblem: string;
  solution: string;
  diagram: string[];
  code: string;
  codeFile: string;
  insight: string;
  mistake: string;
  summary: string[];
  previous?: { title: string; href: string };
  next: { title: string; href: string; duration: string };
};

export function FoundationArticlePage({ article }: { article: FoundationArticle }) {
  const topic = article.technology.toLowerCase();

  return (
    <div className="pb-20">
      {/* 1. JetBrains IDE Header with TL;DR */}
      <header className="border-b border-zinc-200/80 bg-zinc-50/70 py-6 sm:py-8 dark:border-white/8 dark:bg-[#18191c]">
        <Container>
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-500">
              <Link href="/articles" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                ← Articles
              </Link>
              <span>/</span>
              <span className="text-violet-600 dark:text-violet-400 font-semibold">{article.technology}</span>
              <span>/</span>
              <span>{article.duration} read</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
              {article.title}
            </h1>
            <p className="text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {article.description}
            </p>

            {/* 30-Second TL;DR Box */}
            <div className="mt-3 rounded-xl border border-violet-500/25 bg-violet-500/5 p-3.5 text-xs dark:bg-violet-500/10">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300 flex items-center gap-1.5">
                <Sparkles size={12} />
                TL;DR in 30 Seconds
              </span>
              <p className="mt-1 text-zinc-700 dark:text-zinc-300 leading-relaxed text-xs">
                {article.insight}
              </p>
            </div>
          </div>
        </Container>
      </header>

      {/* 2. Split Master-Detail Layout */}
      <Container className="py-8 sm:py-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Focused First-Principles Prose (7 cols) */}
          <article className="lg:col-span-7 space-y-12 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {/* Section 1: The Problem */}
            <section id="problem">
              <p className="font-mono text-xs font-semibold text-violet-600 uppercase tracking-wider dark:text-violet-400">
                01 · The Problem
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Technology begins with a real failure.
              </h2>
              <p className="mt-3 leading-7">{article.engineeringProblem}</p>
              <ProblemVisual title={article.title} description={article.story} href={`/labs/problems/${topic}`} />
            </section>

            {/* Section 2: Beyond Retail Story */}
            <section id="story">
              <p className="font-mono text-xs font-semibold text-violet-600 uppercase tracking-wider dark:text-violet-400">
                02 · Beyond Retail Domain
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                A business scenario in Delhi
              </h2>
              <p className="mt-3 leading-7">{article.story}</p>
            </section>

            {/* Section 3: Engineering Common Mistake */}
            <section id="mistake">
              <ArticleCallout variant="warning" title="The Common Anti-Pattern">
                <p>{article.mistake}</p>
              </ArticleCallout>
            </section>

            {/* Section 4: Production Solution */}
            <section id="solution">
              <p className="font-mono text-xs font-semibold text-emerald-600 uppercase tracking-wider dark:text-emerald-400">
                03 · Production Remedy
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Use the right layer for the job.
              </h2>
              <p className="mt-3 leading-7">{article.solution}</p>
              <SolutionVisual title={article.title} description={article.solution} href={`/labs/solutions/${topic}`} />
            </section>

            {/* Section 5: Key Takeaways */}
            <section id="summary" className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-6 dark:bg-emerald-500/10">
              <h3 className="font-bold text-emerald-900 dark:text-emerald-300">
                Key Takeaways
              </h3>
              <ul className="mt-3 space-y-2">
                {article.summary.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-zinc-800 dark:text-zinc-200">
                    <Check size={16} className="text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Navigation to Next Article */}
            <nav className="flex items-center justify-between border-t border-zinc-200 pt-6 dark:border-white/8">
              {article.previous ? (
                <Link
                  href={article.previous.href}
                  className="text-xs font-mono text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
                >
                  ← {article.previous.title}
                </Link>
              ) : (
                <div />
              )}
              <Link
                href={article.next.href}
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 font-mono text-xs font-semibold text-white shadow-sm transition-all hover:bg-zinc-800 dark:bg-white dark:text-zinc-950"
              >
                <span>Next: {article.next.title}</span>
                <ArrowRight size={13} />
              </Link>
            </nav>
          </article>

          {/* Right Column: Sticky Code Example & Sponsor Note (5 cols) */}
          <aside className="lg:col-span-5 sticky top-20 space-y-6">
            <div>
              <p className="font-mono text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">
                Interactive Companion Code
              </p>
              <CodeExample fileName={article.codeFile} code={article.code} />
            </div>

            {/* Single Quiet Sidebar Sponsor Card */}
            <AdSlot
              variant="sidebar"
              sponsorName="Beyond Retail Cloud"
              badgeText="Sponsor"
              title="High-Scale Retail APIs in Delhi"
              description="See how 50k orders/sec are synchronized across Okhla & Bawana warehouses with sub-millisecond latencies."
              ctaText="Explore Architecture"
              href="/beyond-retail"
            />
          </aside>
        </div>
      </Container>
    </div>
  );
}
