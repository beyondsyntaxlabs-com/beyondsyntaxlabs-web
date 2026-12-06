import Link from "next/link";
import { ArrowLeft, ArrowRight, GraduationCap, Sparkles } from "lucide-react";
import { Container } from "@/components/common/Container";

export function ComingSoon({
  title,
  description,
  eyebrow = "Coming Soon",
}: {
  title: string;
  description: string;
  eyebrow?: string;
}) {
  return (
    <Container className="flex min-h-[65vh] items-center justify-center py-16">
      <section className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs dark:border-slate-800 dark:bg-[#111827]">
        <div className="mx-auto mb-5 flex size-11 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-indigo-600 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-400">
          <Sparkles size={18} />
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-700 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-300">
          {eyebrow}
        </span>

        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
          {title}
        </h1>

        <p className="mx-auto mt-3 max-w-md text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {description}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <Link
            href="/learn"
            className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:bg-indigo-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            <GraduationCap size={13} />
            <span>Explore Courses</span>
            <ArrowRight size={11} />
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-sky-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-500/60 dark:hover:text-sky-300"
          >
            <ArrowLeft size={12} />
            <span>Back Home</span>
          </Link>
        </div>
      </section>
    </Container>
  );
}
