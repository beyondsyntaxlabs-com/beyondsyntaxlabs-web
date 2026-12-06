import { useState } from "react";
import Link from "next/link";
import { BookOpen, CheckCircle2, ChevronDown, ChevronUp, Layers } from "lucide-react";
import type { Course } from "@/content/courses";

export function CourseCard({ course }: { course: Course }) {
  const [showCurriculum, setShowCurriculum] = useState(false);

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:border-violet-400 hover:shadow-md dark:border-white/10 dark:bg-zinc-950/70 dark:shadow-xl dark:backdrop-blur-sm dark:hover:border-violet-400/30 dark:hover:bg-zinc-900/50">
      <div>
        {/* Top Header: Badge, Chapters, Traffic Lights */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-white/5">
          <div className="flex items-center gap-2">
            <span className="text-2xl" role="img" aria-hidden="true">
              {course.icon}
            </span>
            <span className="rounded-md border border-violet-500/20 bg-violet-50 px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wide text-violet-700 dark:border-violet-400/25 dark:bg-violet-400/10 dark:text-violet-300">
              {course.badge}
            </span>
          </div>
          <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-xs text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400">
            {course.chapters || "Full Curriculum"}
          </span>
        </div>

        {/* Title & Description */}
        <div className="mt-4">
          <h3 className="text-lg font-bold tracking-tight text-zinc-950 transition-colors group-hover:text-violet-700 dark:text-white dark:group-hover:text-violet-300">
            {course.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {course.description}
          </p>
        </div>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {course.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-white/5 dark:bg-white/[0.03] dark:text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Curriculum Highlights Accordion */}
        {course.curriculum && course.curriculum.length > 0 && (
          <div className="mt-5 rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-white/5 dark:bg-black/40">
            <button
              type="button"
              onClick={() => setShowCurriculum(!showCurriculum)}
              className="flex w-full items-center justify-between text-left text-xs font-mono font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              aria-expanded={showCurriculum}
            >
              <span className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[11px] text-violet-700 dark:text-violet-300">
                <Layers size={13} />
                Curriculum Syllabus ({course.curriculum.length} modules)
              </span>
              {showCurriculum ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>

            {showCurriculum && (
              <ul className="mt-3 space-y-2 border-t border-zinc-200 pt-3 dark:border-white/5">
                {course.curriculum.map((lesson, idx) => (
                  <li
                    key={idx}
                    className="flex flex-col gap-0.5 text-xs text-zinc-700 sm:flex-row sm:items-center sm:justify-between dark:text-zinc-300"
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <span className="text-violet-600 dark:text-violet-400">•</span>
                      <span className="truncate">{lesson.title}</span>
                    </span>
                    {lesson.file && (
                      <span className="shrink-0 font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
                        {lesson.file}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-white/5">
        <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 size={13} className="text-emerald-600 dark:text-emerald-400" />
          <span>Curriculum Ready</span>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={`/learn/${course.slug}`}
            className="flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3 py-1 font-mono text-xs font-semibold text-zinc-800 transition-colors hover:bg-violet-100 hover:text-violet-900 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-violet-500/20 dark:hover:text-violet-300"
          >
            <BookOpen size={12} />
            <span>Read Book &rarr;</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
