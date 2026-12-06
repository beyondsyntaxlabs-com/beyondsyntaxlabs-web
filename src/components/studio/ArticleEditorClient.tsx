"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Columns2,
  Eye,
  Heading2,
  PenLine,
  Save,
  Send,
  Settings2,
  ShieldCheck,
  Table2,
  Terminal,
  Undo2,
} from "lucide-react";
import { LearnCard, TechBadge } from "@/components/common";
import {
  extractMarkdownHeadings,
  renderMarkdownToHtml,
} from "@/lib/markdown";
import type {
  ArticleCategory,
  ArticleRecord,
  ArticleStatus,
} from "@/lib/articleStore";
import type { StudioUser } from "@/lib/auth";

interface ArticleEditorClientProps {
  initialArticle: ArticleRecord | null;
  isNew: boolean;
  user: StudioUser;
}

const categories: { value: ArticleCategory; label: string }[] = [
  { value: "java", label: "Java & JVM" },
  { value: "spring", label: "Spring & Cloud" },
  { value: "systems", label: "Distributed Systems" },
  { value: "ai", label: "Agentic AI" },
  { value: "frontend", label: "React & Web" },
  { value: "foundations", label: "Core Foundations" },
];

const STARTER_MARKDOWN = `## The Production Failure

Describe the real engineering bottleneck or outage first — before showing any syntax.

> [!PITFALL] Common Anti-Pattern
> Explain why the naive approach breaks under real load, memory pressure, or concurrency.

## First-Principles Architecture

\`\`\`java
// Replace with production-ready code
try (var scope = new StructuredTaskScope.ShutdownOnFailure()) {
  var result = scope.fork(() -> service.execute());
  scope.join().throwIfFailed();
  return result.get();
}
\`\`\`

> [!INVARIANT] Production Invariant
> State the exact rule engineers should enforce in code review.
`;

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function ArticleEditorClient({
  initialArticle,
  isNew,
  user,
}: ArticleEditorClientProps) {
  const router = useRouter();
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const [title, setTitle] = useState(initialArticle?.title ?? "");
  const [slug, setSlug] = useState(initialArticle?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [excerpt, setExcerpt] = useState(initialArticle?.excerpt ?? "");
  const [category, setCategory] = useState<ArticleCategory>(
    initialArticle?.category ?? "systems"
  );
  const [badge, setBadge] = useState(initialArticle?.badge ?? "ENGINEERING");
  const [learningText, setLearningText] = useState(
    (initialArticle?.learningPoints ?? []).join("\n")
  );
  const [contentMarkdown, setContentMarkdown] = useState(
    initialArticle?.contentMarkdown ?? STARTER_MARKDOWN
  );
  const [status, setStatus] = useState<ArticleStatus>(
    initialArticle?.status ?? "draft"
  );

  const [paneMode, setPaneMode] = useState<"split" | "edit" | "preview">("split");
  const [showMeta, setShowMeta] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const canPublish = user.permissions.includes("article:publish");

  const effectiveSlug = isNew ? (slugTouched ? toSlug(slug) : toSlug(title)) : slug;

  const learningPoints = useMemo(
    () =>
      learningText
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean),
    [learningText]
  );

  const previewHtml = useMemo(
    () => renderMarkdownToHtml(contentMarkdown),
    [contentMarkdown]
  );

  const headings = useMemo(
    () => extractMarkdownHeadings(contentMarkdown),
    [contentMarkdown]
  );

  const wordCount = useMemo(
    () =>
      contentMarkdown
        .replace(/```[\s\S]*?```/g, " ")
        .split(/\s+/)
        .filter(Boolean).length,
    [contentMarkdown]
  );
  const readMinutes = Math.max(1, Math.round(wordCount / 200));

  function insertSnippet(snippet: string) {
    const el = textareaRef.current;
    if (!el) {
      setContentMarkdown((prev) => `${prev}\n\n${snippet}`);
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const next =
      contentMarkdown.slice(0, start) + snippet + contentMarkdown.slice(end);
    setContentMarkdown(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + snippet.length, start + snippet.length);
    });
  }

  async function persist(targetStatus: ArticleStatus) {
    if (!title.trim()) {
      setMessage({ type: "err", text: "Please enter an article title first." });
      return;
    }

    setSaving(true);
    setMessage(null);

    try {
      const payload = {
        title: title.trim(),
        slug: effectiveSlug,
        excerpt: excerpt.trim(),
        category,
        badge: badge.trim().toUpperCase() || "ENGINEERING",
        status: targetStatus,
        learningPoints,
        contentMarkdown,
      };

      const url = isNew
        ? "/api/studio/articles"
        : `/api/studio/articles/${encodeURIComponent(slug)}`;
      const method = isNew ? "POST" : "PATCH";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as {
        article?: ArticleRecord;
        error?: string;
        storageMode?: string;
      };

      if (!res.ok || !data.article) {
        setMessage({
          type: "err",
          text: data.error || "Failed to save article.",
        });
        setSaving(false);
        return;
      }

      setStatus(data.article.status);
      setSlug(data.article.slug);
      setMessage({
        type: "ok",
        text:
          data.article.status === "published"
            ? `Published live at /articles/${data.article.slug}`
            : `Draft saved (${data.storageMode === "github" ? "committed to GitHub" : "local Markdown"}).`,
      });

      if (isNew) {
        router.replace(`/studio/editor/${data.article.slug}`);
      }
      router.refresh();
    } catch {
      setMessage({ type: "err", text: "Network error while saving." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-col min-h-[calc(100vh-3.5rem)] bg-white dark:bg-[#0b101b]">
      {/* Studio Top Toolbar */}
      <div className="sticky top-14 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 py-2.5 backdrop-blur-md dark:border-slate-800 dark:bg-[#0f1624]/95">
        <div className="flex items-center gap-2.5 min-w-0">
          <Link
            href="/studio"
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white shrink-0"
          >
            <ArrowLeft size={13} />
            <span>Studio</span>
          </Link>

          <TechBadge variant={status === "published" ? "emerald" : "amber"} size="xs">
            {status === "published" ? "PUBLISHED" : "DRAFT"}
          </TechBadge>

          <span className="hidden md:inline truncate font-mono text-[11px] text-slate-400">
            /articles/{effectiveSlug || "untitled"}
          </span>

          <span className="hidden lg:inline font-mono text-[11px] text-slate-400">
            · {wordCount} words · {readMinutes}m read
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Split / Editor / Preview Toggle */}
          <div className="flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-[11px] dark:border-slate-700 dark:bg-slate-900">
            {[
              { id: "edit", label: "Editor", icon: PenLine },
              { id: "split", label: "Split", icon: Columns2 },
              { id: "preview", label: "Preview", icon: Eye },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setPaneMode(id as typeof paneMode)}
                className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium cursor-pointer ${
                  paneMode === id
                    ? "bg-white text-indigo-700 font-semibold shadow-xs dark:bg-slate-800 dark:text-sky-300"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                <Icon size={11} />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowMeta((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
          >
            <Settings2 size={12} />
            <span className="hidden sm:inline">Metadata</span>
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={() => persist("draft")}
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 hover:border-sky-400 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white cursor-pointer"
          >
            <Save size={12} />
            <span>{saving ? "Saving..." : "Save Draft"}</span>
          </button>

          {canPublish && (
            <button
              type="button"
              disabled={saving}
              onClick={() => persist(status === "published" ? "draft" : "published")}
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-xs disabled:opacity-50 cursor-pointer ${
                status === "published"
                  ? "border border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300"
                  : "bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              }`}
            >
              {status === "published" ? <Undo2 size={12} /> : <Send size={12} />}
              <span>{status === "published" ? "Unpublish" : "Publish"}</span>
            </button>
          )}

          {status === "published" && effectiveSlug && (
            <Link
              href={`/articles/${effectiveSlug}`}
              target="_blank"
              className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
            >
              <span>Live</span>
              <ArrowUpRight size={11} />
            </Link>
          )}
        </div>
      </div>

      {/* Status Feedback Banner */}
      {message && (
        <div
          className={`flex items-center justify-between border-b px-4 py-2 text-xs font-medium ${
            message.type === "ok"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"
              : "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300"
          }`}
        >
          <span>{message.text}</span>
          <button
            type="button"
            onClick={() => setMessage(null)}
            className="font-mono text-[11px] opacity-70 hover:opacity-100 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Collapsible Metadata Drawer */}
      {showMeta && (
        <div className="border-b border-slate-200 bg-slate-50/70 px-4 py-4 dark:border-slate-800 dark:bg-[#0e1422]">
          <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2">
              <label className="block font-mono text-[10px] font-bold uppercase text-slate-500">
                Article Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Fixing Carrier Thread Pinning in Java 21"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-950 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] font-bold uppercase text-slate-500">
                URL Slug {isNew ? "" : "(locked)"}
              </label>
              <input
                type="text"
                disabled={!isNew}
                value={effectiveSlug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(e.target.value);
                }}
                placeholder="fixing-carrier-thread-pinning"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs text-slate-800 outline-none focus:border-sky-500 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase text-slate-500">
                  Track
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ArticleCategory)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  {categories.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase text-slate-500">
                  Badge
                </label>
                <input
                  type="text"
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                  placeholder="JAVA 21"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-xs uppercase text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block font-mono text-[10px] font-bold uppercase text-slate-500">
                Short Excerpt (Shown on /articles card)
              </label>
              <input
                type="text"
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="One-sentence summary of the engineering problem and solution."
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-800 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-mono text-[10px] font-bold uppercase text-slate-500">
                &quot;You will learn&quot; bullets (one per line)
              </label>
              <textarea
                rows={2}
                value={learningText}
                onChange={(e) => setLearningText(e.target.value)}
                placeholder={"Why synchronized pins carrier threads\nHow to detect pinning in production"}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-800 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              />
            </div>
          </div>
        </div>
      )}

      {/* Split-Pane Editor + Live Preview */}
      <div className="grid flex-1 grid-cols-12">
        {/* Left Pane: Markdown Editor */}
        {paneMode !== "preview" && (
          <div
            className={`flex flex-col border-r border-slate-200 dark:border-slate-800 ${
              paneMode === "split" ? "col-span-12 lg:col-span-6" : "col-span-12"
            }`}
          >
            {/* Quick-Insert Snippet Bar */}
            <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-slate-50/70 px-3 py-1.5 font-mono text-[11px] dark:border-slate-800 dark:bg-[#0f1624]">
              <span className="mr-1 text-[10px] font-bold uppercase text-slate-400">
                Insert:
              </span>
              {[
                { label: "H2", icon: Heading2, snippet: "\n## Section Heading\n" },
                {
                  label: "Java Code",
                  icon: Code2,
                  snippet: "\n```java\n// Production code\n```\n",
                },
                {
                  label: "Pitfall",
                  icon: AlertTriangle,
                  snippet: "\n> [!PITFALL] Pitfall to Avoid\n> Describe what breaks in production.\n",
                },
                {
                  label: "Invariant",
                  icon: ShieldCheck,
                  snippet: "\n> [!INVARIANT] Production Invariant\n> Always enforce this rule.\n",
                },
                {
                  label: "Diagram",
                  icon: Terminal,
                  snippet: "\n```diagram\n[Client] --> [API Gateway] --> [Service] --> [Kafka]\n```\n",
                },
                {
                  label: "Table",
                  icon: Table2,
                  snippet: "\n| Approach | Latency | Memory |\n| --- | --- | --- |\n| Naive | 4800ms | OOM |\n| Optimized | 0.8ms | 1.2MB |\n",
                },
              ].map(({ label, icon: Icon, snippet }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => insertSnippet(snippet)}
                  className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-0.5 text-slate-700 hover:border-sky-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-sky-300 cursor-pointer"
                >
                  <Icon size={11} />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            <textarea
              ref={textareaRef}
              value={contentMarkdown}
              onChange={(e) => setContentMarkdown(e.target.value)}
              spellCheck={false}
              className="min-h-[65vh] w-full flex-1 resize-none bg-white p-5 font-mono text-xs leading-relaxed text-slate-900 outline-none dark:bg-[#0b101b] dark:text-slate-200"
              placeholder="Write your engineering article in Markdown..."
            />
          </div>
        )}

        {/* Right Pane: Live Stripe Docs × React.dev Preview */}
        {paneMode !== "edit" && (
          <div
            className={`overflow-y-auto bg-slate-50/40 p-6 lg:p-8 dark:bg-[#0d121f]/60 ${
              paneMode === "split" ? "col-span-12 lg:col-span-6" : "col-span-12"
            }`}
          >
            <div className="mx-auto max-w-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <TechBadge variant="blue" size="xs">
                    {badge || "ENGINEERING"}
                  </TechBadge>
                  <span className="font-mono text-[11px] text-slate-400">
                    {readMinutes} min read · Live Preview
                  </span>
                </div>
                {headings.length > 0 && (
                  <span className="font-mono text-[10px] text-slate-400">
                    {headings.length} sections
                  </span>
                )}
              </div>

              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                  {title || "Untitled Engineering Article"}
                </h1>
                {excerpt && (
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {excerpt}
                  </p>
                )}
              </div>

              {learningPoints.length > 0 && <LearnCard items={learningPoints} />}

              <div
                className="book-article-content text-slate-800 dark:text-slate-200"
                dangerouslySetInnerHTML={{ __html: previewHtml }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
