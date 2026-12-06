import Link from "next/link";
import { ArrowRight, FileText, GraduationCap, Video } from "lucide-react";
import { Container } from "@/components/common/Container";

const pillars = [
  {
    icon: GraduationCap,
    eyebrow: "STRUCTURED COURSES",
    title: "16 Production Engineering Courses",
    description:
      "Step-by-step curricula covering Java 21 Loom, Spring Boot 3, Kafka, Distributed Consensus, React 19, and Agentic AI.",
    href: "/learn",
    cta: "Browse courses",
  },
  {
    icon: FileText,
    eyebrow: "DEEP-DIVE ARTICLES",
    title: "131+ First-Principles Articles",
    description:
      "Compact, distraction-free technical guides with real production post-mortems, code comparisons, and hardware physics.",
    href: "/articles",
    cta: "Read articles",
  },
  {
    icon: Video,
    eyebrow: "COMING SOON",
    title: "On-Demand Video Masterclasses",
    description:
      "Recorded architecture walkthroughs and interactive live classroom cohorts are in production.",
    href: "/masterclasses",
    cta: "Learn more",
  },
];

export function Mission() {
  return (
    <section className="border-b border-slate-200 bg-slate-50/50 py-10 dark:border-slate-800 dark:bg-[#0e1422]/60">
      <Container>
        <div className="grid gap-4 md:grid-cols-3">
          {pillars.map(({ icon: Icon, eyebrow, title, description, href, cta }) => (
            <Link
              key={title}
              href={href}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-sky-400 hover:shadow-sm dark:border-slate-800 dark:bg-[#111827] dark:hover:border-sky-500/50"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-sky-500/10 dark:text-sky-400">
                    <Icon size={16} />
                  </span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {eyebrow}
                  </span>
                </div>
                <h2 className="mt-3 text-sm font-bold text-slate-950 group-hover:text-indigo-600 transition-colors dark:text-white dark:group-hover:text-sky-300">
                  {title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-indigo-600 dark:text-sky-400">
                {cta}
                <ArrowRight size={11} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
