import Link from "next/link";
import {
  ArrowUpRight,
  BrainCircuit,
  CloudCog,
  Globe,
  Mail,
  Server,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { ProjectInquiryForm } from "@/components/common/ProjectInquiryForm";

const capabilities = [
  {
    icon: Server,
    title: "Backend & Microservices",
    detail: "Java 21, Spring Boot 3, Kafka, RabbitMQ & high-throughput APIs.",
  },
  {
    icon: Globe,
    title: "Web & Full-Stack Products",
    detail: "React 19, Next.js, TypeScript & fast enterprise SaaS platforms.",
  },
  {
    icon: BrainCircuit,
    title: "AI & Agentic Automation",
    detail: "Production GenAI workflows, autonomous agents & enterprise RAG.",
  },
  {
    icon: CloudCog,
    title: "Cloud, DevOps & Scaling",
    detail: "Docker, Kubernetes, GCP/AWS, observability & performance tuning.",
  },
];

export function ProjectDevelopmentSection() {
  return (
    <section
      id="build-with-us"
      className="border-b border-slate-200 bg-slate-50/70 py-12 sm:py-16 dark:border-slate-800 dark:bg-[#0e1422]/70"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Value Prop & Engineering Capabilities (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-sky-400">
                Project Development &amp; Engineering Services
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                Have a Project to Build?{" "}
                <span className="text-indigo-600 dark:text-sky-400">
                  Work With Our Engineers.
                </span>
              </h2>
              <p className="mt-2 max-w-xl text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Beyond education, we partner with startups and enterprises to design, build, and scale mission-critical software — from zero-to-one MVPs to high-throughput distributed backends.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {capabilities.map(({ icon: Icon, title, detail }) => (
                <div
                  key={title}
                  className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs dark:border-slate-800 dark:bg-[#111827]"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-sky-500/10 dark:text-sky-400">
                      <Icon size={14} />
                    </span>
                    <h3 className="text-xs font-bold text-slate-950 dark:text-white">
                      {title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                    {detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
              <a
                href="mailto:beyondsyntaxlabs@gmail.com?subject=Project%20Development%20Inquiry"
                className="inline-flex items-center gap-1.5 font-mono font-semibold text-indigo-600 hover:underline dark:text-sky-400"
              >
                <Mail size={13} />
                <span>beyondsyntaxlabs@gmail.com</span>
              </a>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
              >
                <span>More ways to reach us</span>
                <ArrowUpRight size={12} />
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive Quick Inquiry Form (5 cols) */}
          <div className="lg:col-span-5">
            <ProjectInquiryForm compact />
          </div>
        </div>
      </Container>
    </section>
  );
}
