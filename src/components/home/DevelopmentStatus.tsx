import Link from "next/link";
import { ArrowRight, CheckCircle2, CircleDashed, Video } from "lucide-react";
import { Container, TechBadge } from "@/components/common";

const roadmapItems = [
  {
    name: "16 Structured Engineering Courses",
    detail: "Interactive lesson directories, progress tracking & code examples",
    status: "Live",
    complete: true,
  },
  {
    name: "131+ First-Principles Engineering Articles",
    detail: "Searchable knowledge base across Java, Spring, Systems, AI & React",
    status: "Live",
    complete: true,
  },
  {
    name: "Interactive Problem vs. Solution Labs",
    detail: "Hands-on Beyond Retail failure simulations & production fixes",
    status: "Live",
    complete: true,
  },
  {
    name: "On-Demand Video Masterclasses",
    detail: "Deep-dive architecture video sessions with synchronized code walkthroughs",
    status: "Rolling Out",
    complete: false,
  },
  {
    name: "Live Interactive Classes & Engineering Rooms",
    detail: "Built-in live video cohorts, screen sharing & real-time Q&A classrooms",
    status: "Planned",
    complete: false,
  },
];

export function DevelopmentStatus() {
  return (
    <section className="py-12 sm:py-14">
      <Container>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-[#111827]">
          {/* Header */}
          <div className="flex flex-col gap-2 border-b border-slate-200 bg-slate-50/80 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-[#0f1624]">
            <div className="flex items-center gap-2.5">
              <Video size={15} className="text-indigo-600 dark:text-sky-400" />
              <span className="text-xs font-bold text-slate-950 dark:text-white">
                Platform Roadmap &amp; Upcoming Live Classroom
              </span>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-indigo-600 hover:underline dark:text-sky-400"
            >
              <span>Join early access for live cohorts</span>
              <ArrowRight size={11} />
            </Link>
          </div>

          {/* Roadmap List */}
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {roadmapItems.map((item) => (
              <div
                key={item.name}
                className="flex flex-col gap-2 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between hover:bg-slate-50/60 dark:hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 shrink-0">
                    {item.complete ? (
                      <CheckCircle2 size={15} className="text-emerald-500" />
                    ) : (
                      <CircleDashed size={15} className="text-sky-500" />
                    )}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                </div>

                <div className="pl-7 sm:pl-0 shrink-0">
                  <TechBadge variant={item.complete ? "emerald" : "blue"} size="xs">
                    {item.status}
                  </TechBadge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
