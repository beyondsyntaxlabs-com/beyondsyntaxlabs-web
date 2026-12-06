"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock3, FileCode, Layers, Search, Sparkles } from "lucide-react";
import { IdeTabs, TechBadge, type TabItem } from "@/components/common";
import type { MasterclassArticleItem } from "@/lib/bookArticles";

export interface FoundationalArticleItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  href: string;
  technology: string;
  category: string;
}

interface ArticlesDirectoryProps {
  foundationalArticles: FoundationalArticleItem[];
  masterclassArticles: MasterclassArticleItem[];
}

const filterTabs: readonly TabItem[] = [
  { id: "all", label: "All Articles" },
  { id: "foundations", label: "🏛️ Core Foundations" },
  { id: "java", label: "☕ Java & JVM" },
  { id: "spring", label: "🍃 Spring & Cloud" },
  { id: "systems", label: "🏗️ System Design" },
  { id: "ai", label: "🧠 AI & Agents" },
  { id: "frontend", label: "⚛️ React & Web" },
];

export function ArticlesDirectory({
  foundationalArticles,
  masterclassArticles,
}: ArticlesDirectoryProps) {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Combine and filter articles
  const filteredArticles = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    const matchesQuery = (title: string, desc: string, tech: string) => {
      if (!q) return true;
      return (
        title.toLowerCase().includes(q) ||
        desc.toLowerCase().includes(q) ||
        tech.toLowerCase().includes(q)
      );
    };

    const foundMatch = foundationalArticles
      .filter((a) => {
        const matchesCategory =
          activeTab === "all" ||
          activeTab === "foundations" ||
          (activeTab === "frontend" && ["DOM", "React", "HTML", "JavaScript"].includes(a.technology));
        return matchesCategory && matchesQuery(a.title, a.description, a.technology);
      })
      .map((a) => ({
        ...a,
        type: "foundation" as const,
        badge: a.technology,
        subtext: "Core Architecture Principle",
      }));

    const masterMatch = masterclassArticles
      .filter((a) => {
        let matchesCategory = true;
        if (activeTab === "foundations") {
          matchesCategory = false;
        } else if (activeTab === "java") {
          matchesCategory = ["java", "perf"].includes(a.category);
        } else if (activeTab === "spring") {
          matchesCategory = ["spring"].includes(a.category);
        } else if (activeTab === "systems") {
          matchesCategory = ["systems", "architecture"].includes(a.category);
        } else if (activeTab === "ai") {
          matchesCategory = ["ai"].includes(a.category);
        } else if (activeTab === "frontend") {
          matchesCategory = ["frontend"].includes(a.category);
        }

        return matchesCategory && matchesQuery(a.title, a.summary, a.courseTitle);
      })
      .map((a) => ({
        id: a.id,
        title: a.title,
        description: a.summary || `Extracted chapter from ${a.courseTitle}.`,
        duration: a.duration,
        href: a.href,
        technology: a.badge,
        category: a.category,
        type: "masterclass" as const,
        badge: a.badge,
        subtext: a.courseTitle,
      }));

    return [...foundMatch, ...masterMatch];
  }, [activeTab, searchQuery, foundationalArticles, masterclassArticles]);

  const totalCount = foundationalArticles.length + masterclassArticles.length;

  return (
    <div className="space-y-6">
      {/* Control Bar: Category Tabs & Search */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-2 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-[#111827]">
        <IdeTabs
          tabs={filterTabs}
          activeId={activeTab}
          onChange={setActiveTab}
          variant="pill"
        />

        <div className="relative w-full sm:w-72">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${totalCount} articles...`}
            className="w-full rounded-lg border border-slate-200 bg-slate-50/70 py-1.5 pl-8 pr-3 text-xs text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>
      </div>

      {/* Directory Status Breadcrumb */}
      <div className="flex items-center justify-between px-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <FileCode size={13} className="text-indigo-600 dark:text-sky-400" />
          <span>
            Showing {filteredArticles.length} of {totalCount} Technical Articles
          </span>
        </div>
        <span className="hidden sm:inline">
          16 Structured Courses + Core Architecture Foundations
        </span>
      </div>

      {/* Article Grid */}
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredArticles.map((article, idx) => {
          const isFoundation = article.type === "foundation";

          return (
            <Link
              key={`${article.href}-${idx}`}
              href={article.href}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4.5 shadow-xs transition-all hover:border-sky-400 hover:shadow-sm dark:border-slate-800 dark:bg-[#111827] dark:hover:border-sky-500/50"
            >
              <div>
                {/* Header Tag Bar */}
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2 truncate">
                    <TechBadge
                      variant={isFoundation ? "emerald" : "blue"}
                      size="xs"
                    >
                      {article.badge}
                    </TechBadge>
                    <span className="truncate font-mono text-[10px] text-slate-400">
                      {article.subtext}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-slate-500 shrink-0">
                    {article.duration}
                  </span>
                </div>

                {/* Article Title */}
                <h3 className="mt-3 text-sm font-bold text-slate-950 group-hover:text-indigo-600 transition-colors dark:text-white dark:group-hover:text-sky-300 line-clamp-2">
                  {article.title}
                </h3>

                {/* Summary / Excerpt */}
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
                  {article.description}
                </p>
              </div>

              {/* Bottom Action Footer */}
              <div className="mt-4 flex items-center justify-between pt-2.5 border-t border-slate-100 dark:border-slate-800 font-mono text-xs">
                <span className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Clock3 size={11} /> {article.duration} read
                </span>
                <span className="font-semibold text-indigo-600 group-hover:translate-x-0.5 transition-transform dark:text-sky-400 flex items-center gap-1 text-[11px]">
                  <span>Read Article</span>
                  <ArrowRight size={11} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
