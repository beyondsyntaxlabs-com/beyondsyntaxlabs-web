"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  FolderGit2,
  GraduationCap,
  Search,
} from "lucide-react";
import { IdeTabs, TechBadge, type TabItem } from "@/components/common";
import { COURSES } from "@/content/courses";

const tracks: readonly TabItem[] = [
  { id: "all", label: "All 16 Courses", count: 16 },
  { id: "backend", label: "Backend & Systems", count: 7 },
  { id: "architecture", label: "Architecture & SRE", count: 5 },
  { id: "ai", label: "AI & Modern Frontend", count: 4 },
];

export function CourseCatalog() {
  const [activeTrack, setActiveTrack] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const filteredCourses = useMemo(() => {
    return COURSES.filter((course) => {
      let matchesTrack = true;
      if (activeTrack === "backend") {
        matchesTrack = ["java", "spring", "perf"].includes(course.category);
      } else if (activeTrack === "architecture") {
        matchesTrack = ["systems", "architecture", "perf"].includes(course.category);
      } else if (activeTrack === "ai") {
        matchesTrack = ["ai", "frontend"].includes(course.category);
      }

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q) ||
        course.badge.toLowerCase().includes(q);

      return matchesTrack && matchesSearch;
    });
  }, [activeTrack, searchQuery]);

  return (
    <div className="space-y-5">
      {/* Stripe × React.dev Filter & Search Bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-2 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-[#111827]">
        <IdeTabs
          tabs={tracks}
          activeId={activeTrack}
          onChange={setActiveTrack}
          variant="pill"
        />

        <div className="relative w-full sm:w-72">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses by topic..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50/70 py-1.5 pl-8 pr-3 text-xs text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>
      </div>

      {/* Course Count Breadcrumb */}
      <div className="flex items-center justify-between px-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <FolderGit2 size={13} className="text-indigo-600 dark:text-sky-400" />
          <span>Showing {filteredCourses.length} of 16 Structured Courses</span>
        </div>
        <span className="hidden sm:inline">Interactive Lessons · Code Examples · Progress Tracking</span>
      </div>

      {/* Compact 2-Column Course Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredCourses.map((course, idx) => {
          const isExpanded = expandedSlug === course.slug;
          const courseNum = idx + 1 < 10 ? `0${idx + 1}` : idx + 1;
          const lessonLabel = course.chapters.replace(/Chapters/i, "Lessons").replace(/Chapter/i, "Lesson");

          return (
            <div
              key={course.slug}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4.5 shadow-xs transition-all hover:border-sky-400 hover:shadow-sm dark:border-slate-800 dark:bg-[#111827] dark:hover:border-sky-500/50"
            >
              <div>
                {/* Card Header */}
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="text-base" role="img" aria-hidden="true">
                      {course.icon}
                    </span>
                    <TechBadge variant="blue" size="xs">
                      {course.badge}
                    </TechBadge>
                    <span className="font-mono text-[10px] text-slate-400">
                      #{courseNum}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {lessonLabel}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="mt-3 text-sm font-bold text-slate-950 group-hover:text-indigo-600 transition-colors dark:text-white dark:group-hover:text-sky-300">
                  {course.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
                  {course.description}
                </p>

                {/* Expandable Syllabus Drawer */}
                {isExpanded && course.curriculum && (
                  <div className="mt-3.5 rounded-lg border border-slate-200 bg-slate-50/80 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-slate-200/70 dark:border-slate-800 font-mono text-[10px] font-bold uppercase text-slate-500">
                      <span>Course Syllabus</span>
                      <span>{course.curriculum.length} Modules</span>
                    </div>
                    <ul className="space-y-1.5 text-slate-700 dark:text-slate-300 max-h-48 overflow-y-auto pr-1">
                      {course.curriculum.map((item, cIdx) => (
                        <li key={cIdx} className="flex items-start gap-1.5 font-mono text-[11px]">
                          <span className="text-indigo-600 dark:text-sky-400 shrink-0 mt-0.5">
                            {cIdx + 1 < 10 ? `0${cIdx + 1}` : cIdx + 1}.
                          </span>
                          <span className="truncate">{item.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Bottom Actions */}
              <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                <button
                  type="button"
                  onClick={() => setExpandedSlug(isExpanded ? null : course.slug)}
                  className="inline-flex items-center gap-1 font-mono font-semibold text-slate-500 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
                >
                  <span>{isExpanded ? "Hide Syllabus" : "Syllabus"}</span>
                  {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                </button>

                <Link
                  href={`/learn/${course.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-all hover:bg-indigo-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  <GraduationCap size={12} />
                  <span>Start Course</span>
                  <ArrowRight size={11} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
