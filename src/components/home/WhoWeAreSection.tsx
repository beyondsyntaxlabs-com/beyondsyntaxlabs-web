import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Cpu,
  FlaskConical,
  GraduationCap,
  Layers,
  Users,
} from "lucide-react";
import { Container } from "@/components/common/Container";

const whatWeDo = [
  {
    icon: GraduationCap,
    title: "First-Principles Engineering Courses",
    description:
      "We teach how Java, Spring, React, Distributed Systems, DevOps, and AI work under the hood — using real production failure modes instead of surface-level tutorials.",
    href: "/learn",
    linkLabel: "Browse Courses",
  },
  {
    icon: Code2,
    title: "Production Project Development",
    description:
      "We partner with startups and enterprises to architect, build, and scale backend microservices, full-stack web products, and AI automation pipelines.",
    href: "/contact",
    linkLabel: "Build With Us",
  },
  {
    icon: FlaskConical,
    title: "Hands-On Failure & Architecture Labs",
    description:
      "Every concept is grounded in our canonical Beyond Retail supply-chain world so engineers can break systems safely and verify production invariants.",
    href: "/labs",
    linkLabel: "Open Labs",
  },
  {
    icon: Cpu,
    title: "On-Demand Video & Live Engineering Rooms",
    description:
      "We are building recorded architecture deep dives and interactive live classroom sessions so teams can learn directly from practicing architects.",
    href: "/masterclasses",
    linkLabel: "See Roadmap",
  },
];

export function WhoWeAreSection() {
  return (
    <section className="border-b border-slate-200 bg-white py-12 sm:py-16 dark:border-slate-800 dark:bg-[#0b101b]">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Who We Are (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-sky-400">
              <Users size={13} />
              <span>Who We Are</span>
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white leading-tight">
              Practicing engineers building both{" "}
              <span className="text-indigo-600 dark:text-sky-400">
                production software
              </span>{" "}
              and deeper technical education.
            </h2>

            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Beyond Syntax Labs was created by backend, frontend, and distributed-systems engineers who got tired of shallow tutorials and fragile architectures.
            </p>

            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Our motto is simple: <strong className="text-slate-900 dark:text-white">Keep Learning. Keep Evolving.</strong> Whether we are teaching concurrency internals or shipping a client&apos;s microservice platform, we reason from hardware and domain realities first.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-sky-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500/60 dark:hover:text-sky-300"
              >
                <Layers size={13} />
                <span>Read Our Philosophy</span>
                <ArrowRight size={11} />
              </Link>
            </div>
          </div>

          {/* Right Column: What We Do (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400">
              What We Do
            </p>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {whatWeDo.map(({ icon: Icon, title, description, href, linkLabel }) => (
                <Link
                  key={title}
                  href={href}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-4.5 shadow-xs transition-all hover:border-sky-400 hover:bg-white dark:border-slate-800 dark:bg-[#111827] dark:hover:border-sky-500/50"
                >
                  <div>
                    <span className="flex size-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-sky-500/10 dark:text-sky-400">
                      <Icon size={15} />
                    </span>
                    <h3 className="mt-3 text-sm font-bold text-slate-950 group-hover:text-indigo-600 transition-colors dark:text-white dark:group-hover:text-sky-300">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {description}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-indigo-600 dark:text-sky-400">
                    {linkLabel}
                    <ArrowRight size={11} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
