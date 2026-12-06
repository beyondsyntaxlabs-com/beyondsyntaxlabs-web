"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  PlayCircle,
  Search,
  Share2,
  Video,
} from "lucide-react";
import { TechBadge } from "@/components/common";
import type { BookArticle } from "@/lib/bookArticles";
import type { Course } from "@/content/courses";

interface BookArticleReaderProps {
  course: Course;
  articles: BookArticle[];
  rawReaderUrl: string;
}

function formatLessonTitle(rawTitle: string): string {
  return rawTitle
    .replace(/^\d+\.\s*/, "")
    .replace(/^(?:Day|Chapter|Module|Lesson)\s*0?\d+\s*(?:Deep Dive)?\s*[:–—-]\s*/i, "")
    .trim();
}

export function BookArticleReader({
  course,
  articles,
}: BookArticleReaderProps) {
  const searchParams = useSearchParams();
  const initialArticleId = searchParams.get("article");

  const initialIndex = useMemo(() => {
    if (!initialArticleId || articles.length === 0) return 0;
    const foundIdx = articles.findIndex((a) => a.id === initialArticleId);
    return foundIdx !== -1 ? foundIdx : 0;
  }, [initialArticleId, articles]);

  const [activeIdx, setActiveIdx] = useState<number>(initialIndex);
  const [completedIds, setCompletedIds] = useState<Set<string>>(() => new Set());
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedUrl, setCopiedUrl] = useState(false);

  const activeArticle = articles[activeIdx] || articles[0];

  const filteredArticles = useMemo(() => {
    if (!searchQuery.trim()) return articles;
    const q = searchQuery.toLowerCase();
    return articles.filter(
      (a) => a.title.toLowerCase().includes(q) || a.id.toLowerCase().includes(q)
    );
  }, [articles, searchQuery]);

  // Extract H2 headings from current article HTML for right-rail "On this page" TOC
  const sectionHeadings = useMemo(() => {
    if (!activeArticle?.html) return [];
    const matches = [...activeArticle.html.matchAll(/<h2[^>]*id=["']([^"']+)["'][^>]*>([\s\S]*?)<\/h2>/gi)];
    return matches.slice(0, 8).map((m) => ({
      id: m[1],
      text: m[2]
        .replace(/<[^>]+>/g, "")
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&#x27;/g, "'")
        .replace(/&#39;/g, "'")
        .trim(),
    }));
  }, [activeArticle]);

  // Global copy handler for code blocks inside lesson HTML
  useEffect(() => {
    function handleCopyClick(e: MouseEvent) {
      const target = (e.target as HTMLElement).closest(".copy-btn");
      if (!target) return;

      const codeWrapper = target.closest(".code-block-wrapper");
      if (!codeWrapper) return;

      const codeElement = codeWrapper.querySelector("pre code");
      if (!codeElement) return;

      const text = codeElement.textContent || "";
      navigator.clipboard.writeText(text).then(() => {
        const label = target.querySelector(".copy-label");
        if (label) {
          const original = label.textContent;
          label.textContent = "Copied!";
          setTimeout(() => {
            label.textContent = original;
          }, 1500);
        }
      });
    }

    document.addEventListener("click", handleCopyClick);
    return () => document.removeEventListener("click", handleCopyClick);
  }, []);

  function selectLesson(idx: number) {
    setActiveIdx(idx);
    const art = articles[idx];
    if (typeof window !== "undefined" && art) {
      const url = new URL(window.location.href);
      url.searchParams.set("article", art.id);
      window.history.replaceState({}, "", url.toString());
    }
  }

  function toggleComplete(id: string) {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function copyArticleLink() {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (activeArticle) {
      url.searchParams.set("article", activeArticle.id);
    }
    navigator.clipboard.writeText(url.toString());
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 1800);
  }

  const completedCount = completedIds.size;
  const progressPct =
    articles.length > 0 ? Math.round((completedCount / articles.length) * 100) : 0;

  return (
    <div className="flex flex-col min-h-[calc(100vh-3.5rem)] bg-white dark:bg-[#0b101b]">
      {/* Stripe Docs Clean Sub-Header */}
      <div className="sticky top-14 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 py-2.5 backdrop-blur-md sm:px-6 dark:border-slate-800 dark:bg-[#0f1624]/95">
        <div className="flex items-center gap-2 truncate text-xs">
          <Link
            href="/learn"
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white shrink-0"
          >
            <ArrowLeft size={13} />
            <span>Courses</span>
          </Link>
          <ChevronRight size={12} className="text-slate-400 shrink-0" />
          <TechBadge variant="blue" size="xs">
            {course.badge}
          </TechBadge>
          <span className="truncate font-semibold text-slate-950 dark:text-white">
            {course.title}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {activeArticle && (
            <button
              type="button"
              onClick={() => toggleComplete(activeArticle.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                completedIds.has(activeArticle.id)
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              }`}
            >
              <CheckCircle2 size={12} />
              <span>{completedIds.has(activeArticle.id) ? "Completed" : "Mark Complete"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={copyArticleLink}
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-white/5 cursor-pointer"
            title="Copy direct link to this lesson"
          >
            {copiedUrl ? <Check size={12} className="text-emerald-500" /> : <Share2 size={12} />}
            <span className="hidden sm:inline">{copiedUrl ? "Copied" : "Share"}</span>
          </button>
        </div>
      </div>

      {/* 3-Column Stripe Docs × React.dev Workspace */}
      <div className="grid grid-cols-12 flex-1">
        {/* Left Column: Course Progress & Lesson Tree (3 cols on xl, 4 on md) */}
        <aside className="col-span-12 md:col-span-4 xl:col-span-3 border-r border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-[#0e1422]/60">
          <div className="md:sticky md:top-28 space-y-4">
            {/* React.dev Progress Bar */}
            <div className="space-y-1.5 px-1">
              <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <span>Course Progress</span>
                <span className="text-indigo-600 dark:text-sky-400">
                  {completedCount} / {articles.length} Done
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-sky-500 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Filter Lessons */}
            <div className="relative">
              <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter lessons..."
                className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-7 pr-2.5 text-xs text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            {/* Lesson List */}
            <nav
              aria-label="Course lessons"
              className="space-y-1 max-h-[calc(100vh-16rem)] overflow-y-auto pr-1"
            >
              {filteredArticles.map((art) => {
                const originalIdx = articles.findIndex((a) => a.id === art.id);
                const isActive = originalIdx === activeIdx;
                const isDone = completedIds.has(art.id);
                const num = originalIdx + 1 < 10 ? `0${originalIdx + 1}` : originalIdx + 1;

                return (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => selectLesson(originalIdx)}
                    className={`flex w-full items-start justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-all cursor-pointer ${
                      isActive
                        ? "bg-sky-50 font-semibold text-sky-700 dark:bg-sky-500/15 dark:text-sky-300"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
                    }`}
                  >
                    <div className="flex items-start gap-2 truncate">
                      <CheckCircle2
                        size={13}
                        className={`mt-0.5 shrink-0 ${
                          isDone
                            ? "text-emerald-500"
                            : isActive
                              ? "text-sky-500"
                              : "text-slate-300 dark:text-slate-700"
                        }`}
                      />
                      <span className="truncate">
                        <span className="font-mono text-[10px] opacity-60 mr-1.5">{num}</span>
                        {formatLessonTitle(art.title)}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] text-slate-400">
                      {art.duration}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Center Column: Focused Article Reader (6 cols on xl, 8 on md) */}
        <main className="col-span-12 md:col-span-8 xl:col-span-6 p-6 lg:p-10">
          {activeArticle ? (
            <article className="mx-auto max-w-3xl space-y-6">
              {/* Lesson Metadata Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4 text-xs dark:border-slate-800">
                <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-indigo-600 dark:text-sky-400">
                    Lesson {activeIdx + 1} of {articles.length}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock size={11} /> {activeArticle.duration} read
                  </span>
                  <span>·</span>
                  <span>{activeArticle.wordCount.toLocaleString()} words</span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <FileText size={12} /> Interactive Article
                </span>
              </div>

              {/* Compact On-Demand Video Companion Callout */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-900/50">
                <div className="flex items-center gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-sky-500/15 dark:text-sky-400">
                    <PlayCircle size={16} />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-950 dark:text-white">
                      On-Demand Video Walkthrough
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Video masterclass &amp; live interactive Q&amp;A room for this module.
                    </p>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-indigo-600 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-sky-400"
                >
                  <Video size={11} /> Request Access
                </Link>
              </div>

              {/* Rendered Article Content */}
              <div
                className="book-article-content text-slate-800 dark:text-slate-200"
                dangerouslySetInnerHTML={{ __html: activeArticle.html }}
              />

              {/* React.dev-Style Prev / Next Lesson Cards */}
              <div className="mt-10 grid gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2 dark:border-slate-800">
                {activeIdx > 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      selectLesson(activeIdx - 1);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="rounded-xl border border-slate-200 p-4 text-left transition-all hover:border-sky-400 dark:border-slate-800 dark:hover:border-sky-500/50 cursor-pointer"
                  >
                    <span className="font-mono text-[10px] text-slate-400">← Previous Lesson</span>
                    <p className="mt-1 text-xs font-bold text-slate-950 dark:text-white truncate">
                      {formatLessonTitle(articles[activeIdx - 1]?.title || "")}
                    </p>
                  </button>
                ) : (
                  <div />
                )}

                {activeIdx < articles.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      selectLesson(activeIdx + 1);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="rounded-xl border border-slate-200 p-4 text-right transition-all hover:border-sky-400 dark:border-slate-800 dark:hover:border-sky-500/50 cursor-pointer"
                  >
                    <span className="font-mono text-[10px] font-semibold text-indigo-600 dark:text-sky-400">
                      Next Lesson →
                    </span>
                    <p className="mt-1 text-xs font-bold text-slate-950 dark:text-white truncate">
                      {formatLessonTitle(articles[activeIdx + 1]?.title || "")}
                    </p>
                  </button>
                ) : (
                  <Link
                    href="/learn"
                    className="rounded-xl border border-slate-200 p-4 text-right transition-all hover:border-sky-400 dark:border-slate-800 dark:hover:border-sky-500/50"
                  >
                    <span className="font-mono text-[10px] font-semibold text-indigo-600 dark:text-sky-400">
                      Course Complete →
                    </span>
                    <p className="mt-1 text-xs font-bold text-slate-950 dark:text-white">
                      Explore All 16 Courses
                    </p>
                  </Link>
                )}
              </div>
            </article>
          ) : (
            <div className="py-20 text-center font-mono text-xs text-slate-500">
              Select a lesson from the left directory to begin.
            </div>
          )}
        </main>

        {/* Right Sticky Rail (3 cols on xl): On This Page + Native Sponsor */}
        <aside className="hidden xl:block xl:col-span-3 border-l border-slate-200 bg-slate-50/40 p-5 dark:border-slate-800 dark:bg-[#0e1422]/40">
          <div className="sticky top-28 space-y-6">
            {/* On This Page TOC */}
            {sectionHeadings.length > 0 && (
              <div className="space-y-2">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  On this page
                </p>
                <ul className="space-y-1.5 border-l border-slate-200 pl-3 text-[11px] dark:border-slate-800">
                  {sectionHeadings.map((h) => (
                    <li key={h.id}>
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

            {/* Native Sponsor Card (Stripe Docs style) */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="flex items-center justify-between">
                <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  Sponsored
                </span>
                <span className="font-mono text-[10px] text-slate-400">Cloud Partner</span>
              </div>
              <p className="mt-2 text-xs font-bold text-slate-950 dark:text-white">
                Production Observability for JVM &amp; Kafka
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                Detect virtual thread pinning, GC stalls, and consumer lag in real time.
              </p>
              <Link
                href="/contact"
                className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-indigo-600 hover:underline dark:text-sky-400"
              >
                Partner with Us <ArrowUpRight size={11} />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
