"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Container as ContainerIcon,
  Globe,
  Layers,
  Network,
  Search,
  Server,
} from "lucide-react";
import { TechBadge } from "@/components/common";

interface CourseLink {
  name: string;
  href: string;
  soon?: boolean;
}

interface DomainCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: typeof Code2;
  courses: CourseLink[];
}

const categories: DomainCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Core language internals & concurrency",
    icon: Code2,
    courses: [
      { name: "Java (9 to 21 LTS)", href: "/learn/modern-java-9-to-21-mastery" },
      { name: "Java LLD & Machine Coding", href: "/learn/staff-java-low-level-design-machine-coding" },
      { name: "JavaScript & TypeScript", href: "/learn/react-18-to-19-full-stack-mastery" },
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks & Persistence",
    subtitle: "Enterprise backend & data access",
    icon: Server,
    courses: [
      { name: "Spring & Spring Boot 3", href: "/learn/spring-boot-3-java-17-21-microservices-eip-mastery" },
      { name: "Spring Data JPA", href: "/learn", soon: true },
      { name: "Spring Batch Scale", href: "/learn/spring-batch-high-throughput-scale-mastery" },
      { name: "Apache Camel 4", href: "/learn/apache-camel-4-enterprise-integration-patterns-eip" },
    ],
  },
  {
    id: "web",
    title: "Web & Frontend",
    subtitle: "Modern UI & full-stack web",
    icon: Globe,
    courses: [
      { name: "React 18 & 19 Full-Stack", href: "/learn/react-18-to-19-full-stack-mastery" },
      { name: "HTML, DOM & State Labs", href: "/labs" },
      { name: "Next.js App Router", href: "/learn", soon: true },
    ],
  },
  {
    id: "architecture",
    title: "Architecture & Patterns",
    subtitle: "Microservices & event-driven systems",
    icon: Layers,
    courses: [
      { name: "Microservices Architecture", href: "/learn/spring-boot-3-java-17-21-microservices-eip-mastery" },
      { name: "Apache Kafka & Event Bus", href: "/learn/enterprise-apache-kafka-with-spring-boot-3-google-cloud-gcp" },
      { name: "RabbitMQ & Messaging", href: "/learn/enterprise-rabbitmq-spring-boot-3-3-mastery" },
      { name: "Enterprise Integration (EIP)", href: "/learn/apache-camel-4-enterprise-integration-patterns-eip" },
    ],
  },
  {
    id: "systems",
    title: "System Design & Scale",
    subtitle: "Distributed consensus & throughput",
    icon: Network,
    courses: [
      { name: "System Design & Distributed", href: "/learn/system-design-distributed-systems-mastery" },
      { name: "High-Volume Performance", href: "/learn/high-volume-high-throughput-java-performance-engineering" },
      { name: "Real-World Case Studies", href: "/learn/real-world-engineering-case-studies-mastery" },
    ],
  },
  {
    id: "devops",
    title: "DevOps, Cloud & SRE",
    subtitle: "Containers, orchestration & reliability",
    icon: ContainerIcon,
    courses: [
      { name: "Docker & Containers", href: "/learn", soon: true },
      { name: "Kubernetes", href: "/learn", soon: true },
      { name: "GCP Cloud Architecture", href: "/learn/cost-optimized-gcp-cloud-architecture-for-java" },
      { name: "Prometheus & Grafana", href: "/learn/spring-boot-3-microservices-observability-with-prometheus-grafana" },
      { name: "SRE & Chaos Engineering", href: "/learn/sre-observability-chaos-engineering" },
    ],
  },
];

const aiCourses: CourseLink[] = [
  { name: "Agentic Java Enterprise AI", href: "/learn/agentic-java-enterprise-ai-systems" },
  { name: "Practical Enterprise GenAI", href: "/learn/practical-enterprise-genai-engineering" },
];

export function CourseDirectory() {
  const [query, setQuery] = useState("");

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return categories;
    return categories
      .map((cat) => {
        const catMatches =
          cat.title.toLowerCase().includes(q) || cat.subtitle.toLowerCase().includes(q);
        const matchingCourses = catMatches
          ? cat.courses
          : cat.courses.filter((c) => c.name.toLowerCase().includes(q));
        return { ...cat, courses: matchingCourses };
      })
      .filter((cat) => cat.courses.length > 0);
  }, [query]);

  const filteredAi = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || "ai agentic genai llm".includes(q)) return aiCourses;
    return aiCourses.filter((c) => c.name.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="space-y-6">
      {/* Compact Search Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
          Select a technology or engineering domain to open its structured course.
        </p>
        <div className="relative w-full sm:w-72">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by Java, Spring, Docker, React..."
            className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>
      </div>

      {/* Section-Wise 6-Card Domain Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCategories.map(({ id, title, subtitle, icon: Icon, courses }) => (
          <div
            key={id}
            className="flex flex-col rounded-xl border border-slate-200 bg-white p-4.5 shadow-xs dark:border-slate-800 dark:bg-[#111827]"
          >
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-800">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-sky-500/10 dark:text-sky-400">
                <Icon size={15} />
              </span>
              <div>
                <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                  {title}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {subtitle}
                </p>
              </div>
            </div>

            <ul className="mt-3 space-y-1.5">
              {courses.map((course) => (
                <li key={course.name}>
                  <Link
                    href={course.href}
                    className="group flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-sky-300"
                  >
                    <span className="truncate">{course.name}</span>
                    {course.soon ? (
                      <TechBadge variant="zinc" size="xs">
                        Soon
                      </TechBadge>
                    ) : (
                      <ArrowRight
                        size={12}
                        className="shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-600 dark:group-hover:text-sky-400"
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* AI & Agentic Systems Strip */}
      {filteredAi.length > 0 && (
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900/50">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-sky-500/10 dark:text-sky-400">
              <BrainCircuit size={15} />
            </span>
            <div>
              <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                AI &amp; Agentic Systems
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Production LLM engineering, autonomous Java agents &amp; Temporal workflows
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filteredAi.map((course) => (
              <Link
                key={course.name}
                href={course.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-sky-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500/60 dark:hover:text-sky-300"
              >
                <span>{course.name}</span>
                <ArrowRight size={11} />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
