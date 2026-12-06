"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Edit3,
  FileText,
  FolderGit2,
  LogOut,
  Plus,
  Search,
  Send,
  Trash2,
  Undo2,
} from "lucide-react";
import { Container, IdeTabs, TechBadge, type TabItem } from "@/components/common";
import type { ArticleRecord } from "@/lib/articleStore";
import type { StudioUser } from "@/lib/auth";

interface StudioDashboardClientProps {
  initialArticles: ArticleRecord[];
  user: StudioUser;
  storageMode: "github" | "local";
}

export function StudioDashboardClient({
  initialArticles,
  user,
  storageMode,
}: StudioDashboardClientProps) {
  const router = useRouter();
  const [articles, setArticles] = useState<ArticleRecord[]>(initialArticles);
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [busySlug, setBusySlug] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const canPublish = user.permissions.includes("article:publish");
  const canDelete = user.permissions.includes("article:delete");
  const canCreate = user.permissions.includes("article:create");

  const counts = useMemo(() => {
    const published = articles.filter((a) => a.status === "published").length;
    const drafts = articles.length - published;
    return { all: articles.length, published, drafts };
  }, [articles]);

  const filterTabs: TabItem[] = [
    { id: "all", label: "All", count: counts.all },
    { id: "published", label: "Published", count: counts.published },
    { id: "draft", label: "Drafts", count: counts.drafts },
  ];

  const visibleArticles = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter((a) => {
      if (filter !== "all" && a.status !== filter) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.slug.toLowerCase().includes(q) ||
        a.badge.toLowerCase().includes(q)
      );
    });
  }, [articles, filter, search]);

  async function togglePublish(article: ArticleRecord) {
    if (!canPublish) return;
    setBusySlug(article.slug);
    setFeedback(null);

    const nextStatus = article.status === "published" ? "draft" : "published";
    try {
      const res = await fetch(`/api/studio/articles/${encodeURIComponent(article.slug)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = (await res.json()) as { article?: ArticleRecord; error?: string };
      if (!res.ok || !data.article) {
        setFeedback(data.error || "Failed to update status.");
      } else {
        setArticles((prev) =>
          prev.map((a) => (a.slug === article.slug ? data.article! : a))
        );
        setFeedback(
          nextStatus === "published"
            ? `Published "${data.article.title}" live at /articles/${data.article.slug}`
            : `Moved "${data.article.title}" back to Drafts.`
        );
      }
    } finally {
      setBusySlug(null);
    }
  }

  async function handleDelete(article: ArticleRecord) {
    if (!canDelete) return;
    if (!window.confirm(`Delete "${article.title}" permanently?`)) return;

    setBusySlug(article.slug);
    setFeedback(null);
    try {
      const res = await fetch(`/api/studio/articles/${encodeURIComponent(article.slug)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setArticles((prev) => prev.filter((a) => a.slug !== article.slug));
        setFeedback(`Deleted "${article.title}".`);
      } else {
        const data = (await res.json()) as { error?: string };
        setFeedback(data.error || "Failed to delete article.");
      }
    } finally {
      setBusySlug(null);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/studio/login");
    router.refresh();
  }

  return (
    <div className="py-8 sm:py-10">
      <Container className="space-y-6">
        {/* Studio Header */}
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <TechBadge variant="blue" size="xs">
                {user.role}
              </TechBadge>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                {user.name} ({user.email})
              </span>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                <FolderGit2 size={12} />
                {storageMode === "github" ? "GitHub Auto-Deploy Sync" : "Local Markdown Store"}
              </span>
            </div>
            <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Article Publishing Studio
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {canCreate && (
              <Link
                href="/studio/editor/new"
                className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:bg-indigo-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <Plus size={14} />
                <span>New Article</span>
              </Link>
            )}

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-rose-300 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 cursor-pointer"
            >
              <LogOut size={13} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Status Toast */}
        {feedback && (
          <div className="flex items-center justify-between rounded-xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-xs font-medium text-sky-900 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-200">
            <span>{feedback}</span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="font-mono text-[11px] opacity-70 hover:opacity-100 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-2 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-[#111827]">
          <IdeTabs tabs={filterTabs} activeId={filter} onChange={setFilter} variant="pill" />

          <div className="relative w-full sm:w-72">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search drafts & published..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50/70 py-1.5 pl-8 pr-3 text-xs text-slate-900 placeholder-slate-400 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>
        </div>

        {/* Articles Table / Empty State */}
        {visibleArticles.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-[#111827]">
            <FileText size={24} className="mx-auto text-slate-400" />
            <p className="mt-3 text-sm font-bold text-slate-950 dark:text-white">
              No articles yet
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Create your first engineering article in Markdown with live Stripe × React.dev preview.
            </p>
            {canCreate && (
              <Link
                href="/studio/editor/new"
                className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 dark:bg-sky-500 dark:text-slate-950"
              >
                <Plus size={13} />
                <span>Write First Article</span>
              </Link>
            )}
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-[#111827]">
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {visibleArticles.map((article) => {
                const isPublished = article.status === "published";
                const isBusy = busySlug === article.slug;

                return (
                  <div
                    key={article.slug}
                    className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between hover:bg-slate-50/60 dark:hover:bg-white/[0.02] transition-colors"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <TechBadge
                          variant={isPublished ? "emerald" : "amber"}
                          size="xs"
                          icon={isPublished ? <CheckCircle2 size={10} /> : <Clock size={10} />}
                        >
                          {isPublished ? "PUBLISHED" : "DRAFT"}
                        </TechBadge>
                        <TechBadge variant="blue" size="xs">
                          {article.badge}
                        </TechBadge>
                        <span className="font-mono text-[11px] text-slate-400">
                          /articles/{article.slug}
                        </span>
                      </div>

                      <Link
                        href={`/studio/editor/${article.slug}`}
                        className="block truncate text-sm font-bold text-slate-950 hover:text-indigo-600 dark:text-white dark:hover:text-sky-300"
                      >
                        {article.title}
                      </Link>

                      <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {article.authorName} · {article.wordCount} words · {article.readMinutes}m read
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <Link
                        href={`/studio/editor/${article.slug}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-sky-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                      >
                        <Edit3 size={12} />
                        <span>Edit</span>
                      </Link>

                      {isPublished && (
                        <Link
                          href={`/articles/${article.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-sky-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                        >
                          <span>View Live</span>
                          <ArrowUpRight size={12} />
                        </Link>
                      )}

                      {canPublish && (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => togglePublish(article)}
                          className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer ${
                            isPublished
                              ? "border border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300"
                              : "bg-emerald-600 text-white hover:bg-emerald-700"
                          }`}
                        >
                          {isPublished ? <Undo2 size={12} /> : <Send size={12} />}
                          <span>{isPublished ? "Unpublish" : "Publish"}</span>
                        </button>
                      )}

                      {canDelete && (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleDelete(article)}
                          className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-50 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300 cursor-pointer"
                          title="Delete article"
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
