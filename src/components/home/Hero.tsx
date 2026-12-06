"use client";

import Link from "next/link";
import { ArrowRight, FileText, GraduationCap, PlayCircle } from "lucide-react";
import { CodePanel, Container, type CodeTab } from "@/components/common";

const heroCodeTabs: CodeTab[] = [
  {
    id: "production",
    label: "KeysetSeek.java",
    code: `// Production Fix: Constant-time B-Tree index seek
@GetMapping("/inventory/stream")
public List<Product> getStreamWindow(@RequestParam Long lastSeenId) {
  return productRepository.findNextBatch(lastSeenId, 500);
}`,
    statusText: "✓ PASS · 0.82ms P99 · 1.2 MB heap · 50k RPS sustained",
    statusTone: "success",
  },
  {
    id: "antipattern",
    label: "AntiPattern.java",
    code: `// Naive Anti-Pattern: Loads 50,000 rows into JVM heap
@GetMapping("/inventory/all")
public List<Product> getAllWarehouseStock() {
  return productRepository.findAll(); // OOM under concurrency
}`,
    statusText: "✗ OOM CRASH · Java heap exhausted · 4,820ms latency spike",
    statusTone: "error",
  },
  {
    id: "benchmark",
    label: "Benchmark",
    code: `$ wrk -t12 -c1000 -d30s https://api.beyondretail.in/inventory/stream
Requests/sec:   52,418.20
Latency P50:     0.41 ms
Latency P99:     0.82 ms
Pinned Carriers: 0`,
    statusText: "● Live Production Telemetry · ap-south-delhi · JDK 21 LTS",
    statusTone: "neutral",
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-50/80 via-white to-white dark:border-slate-800 dark:from-[#0f1624] dark:via-[#0b101b] dark:to-[#0b101b]">
      <Container className="py-10 sm:py-14 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: React.dev Clarity + Value Proposition (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 font-mono text-[11px] font-semibold text-sky-700 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-300">
              <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Courses · Articles · Video Masterclasses · On-Demand Project Development</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white leading-[1.12]">
              Keep Learning.
              <br />
              <span className="text-indigo-600 dark:text-sky-400">
                Keep Evolving.
              </span>
            </h1>

            <p className="max-w-xl text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Master Java 21, Spring Boot 3, Distributed Systems, React 19, and Agentic AI through structured courses, deep engineering articles, and on-demand video masterclasses built on the Beyond Retail architecture.
            </p>

            {/* React.dev Pill CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                href="/learn"
                className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:bg-indigo-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <GraduationCap size={14} />
                <span>Explore 16 Courses</span>
                <ArrowRight size={12} />
              </Link>

              <Link
                href="/masterclasses"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-xs transition-all hover:border-sky-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500/60 dark:hover:text-sky-300"
              >
                <PlayCircle size={14} className="text-indigo-600 dark:text-sky-400" />
                <span>Video Masterclasses</span>
              </Link>

              <Link
                href="/articles"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-sky-400"
              >
                <FileText size={13} />
                <span>131+ Articles</span>
              </Link>
            </div>

            {/* Compact Metrics Strip */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
              <span>
                <strong className="text-slate-900 dark:text-white">16</strong> Structured Courses
              </span>
              <span>·</span>
              <span>
                <strong className="text-slate-900 dark:text-white">On-Demand</strong> App &amp; Project Development
              </span>
              <span>·</span>
              <span>
                <strong className="text-slate-900 dark:text-white">Video</strong> Masterclasses (Soon)
              </span>
            </div>
          </div>

          {/* Right Column: Reusable Stripe Docs CodePanel (5 cols) */}
          <div className="lg:col-span-5">
            <CodePanel tabs={heroCodeTabs} />
          </div>
        </div>
      </Container>
    </section>
  );
}
