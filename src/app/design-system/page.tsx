"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Command,
  Copy,
  FileText,
  Flame,
  Layers,
  Play,
  Search,
  Sparkles,
  Terminal,
  TrendingUp,
} from "lucide-react";
import { Container } from "@/components/common/Container";

type TemplateId = "stripe-react" | "stripe" | "linear" | "editorial" | "nextjs" | "roadmap";

const templates: { id: TemplateId; label: string; ref: string; tagline: string }[] = [
  {
    id: "stripe-react",
    label: "★ Stripe Docs × React.dev Mix",
    ref: "docs.stripe.com × react.dev",
    tagline:
      "Stripe Docs 3-column precision & sticky code/sponsor rail fused with React.dev's friendly learning cards, progress tree, and inline interactive sandboxes.",
  },
  {
    id: "stripe",
    label: "1 · Stripe Docs",
    ref: "docs.stripe.com",
    tagline: "3-column enterprise precision: nav tree, clean prose, sticky code & sponsor card.",
  },
  {
    id: "linear",
    label: "2 · Linear / Resend",
    ref: "linear.app",
    tagline: "Monochrome pro-tool craft: hairline borders, compact bento grid & tabular article feed.",
  },
  {
    id: "editorial",
    label: "3 · ByteByteGo / Increment",
    ref: "bytebytego.com",
    tagline: "Authoritative engineering publication: diagram-first featured story + sidebar tracks & sponsor.",
  },
  {
    id: "nextjs",
    label: "4 · Next.js / React.dev",
    ref: "nextjs.org/learn",
    tagline: "Minimal Swiss interactive learning: chapter checklist + inline Problem vs. Solution sandbox.",
  },
  {
    id: "roadmap",
    label: "5 · Roadmap.sh / Educative",
    ref: "roadmap.sh",
    tagline: "Structured career & 16-book portal: visual skill tracks + dense filterable course rows.",
  },
];

export default function DesignSystemStudioPage() {
  const [active, setActive] = useState<TemplateId>("stripe-react");
  const currentMeta = templates.find((t) => t.id === active)!;

  return (
    <div className="min-h-screen py-6 pb-24">
      <Container className="space-y-5 max-w-7xl">
        {/* Top Studio Switcher Bar */}
        <div className="flex flex-col gap-4 border-b border-zinc-200 pb-4 dark:border-white/10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-500">
                <Link href="/" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
                  ← Home
                </Link>
                <span>/</span>
                <span className="font-semibold text-violet-600 dark:text-violet-400">
                  5 Leading Website Designs
                </span>
              </div>
              <h1 className="mt-1 text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl dark:text-white">
                Compare 5 Benchmark Architectures Live
              </h1>
            </div>

            <div className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              Benchmark: <span className="font-semibold text-zinc-900 dark:text-white">{currentMeta.ref}</span>
            </div>
          </div>

          {/* 5-Template Selector Pills */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-100/90 p-1.5 dark:border-white/10 dark:bg-zinc-900/90">
            {templates.map((t) => {
              const isActive = active === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActive(t.id)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-white text-zinc-950 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-800 dark:text-white dark:ring-white/10"
                      : "text-zinc-600 hover:text-zinc-950 hover:bg-white/50 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/5"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            <span className="font-mono font-bold text-zinc-900 dark:text-zinc-200 mr-1.5">Design DNA:</span>
            {currentMeta.tagline}
          </p>
        </div>

        {/* Live Preview Frame */}
        {active === "stripe-react" && <StripeReactMixPreview />}
        {active === "stripe" && <StripeDocsPreview />}
        {active === "linear" && <LinearResendPreview />}
        {active === "editorial" && <ByteByteGoEditorialPreview />}
        {active === "nextjs" && <NextjsLearnPreview />}
        {active === "roadmap" && <RoadmapEducativePreview />}
      </Container>
    </div>
  );
}

/* ============================================================================
   ★ HYBRID: STRIPE DOCS × REACT.DEV MIX (Recommended Enterprise Education Hub)
   ============================================================================ */
function StripeReactMixPreview() {
  const [pageView, setPageView] = useState<"reader" | "home">("reader");
  const [selectedChapter, setSelectedChapter] = useState(1);
  const [sandboxFixed, setSandboxFixed] = useState(false);
  const [rightTab, setRightTab] = useState<"java" | "benchmark">("java");
  const [copied, setCopied] = useState(false);

  const navSections = [
    {
      title: "MODERN JAVA 21",
      chapters: [
        { id: 0, label: "01 · Project Loom & Virtual Threads", done: true },
        { id: 1, label: "02 · Structured Concurrency", done: true },
        { id: 2, label: "03 · Scoped Values vs ThreadLocal", done: false },
        { id: 3, label: "04 · Keyset Seek & Zero GC", done: false },
      ],
    },
    {
      title: "SPRING & KAFKA",
      chapters: [
        { id: 4, label: "05 · Transactional Outbox Pattern", done: false },
        { id: 5, label: "06 · Consumer Lag & Rebalancing", done: false },
      ],
    },
  ];

  const rightCode =
    rightTab === "java"
      ? `// Production Pattern: Bounded Task Scope
try (var scope = new StructuredTaskScope.ShutdownOnFailure()) {
  var stock = scope.fork(() -> warehouse.fetch(sku));
  var price = scope.fork(() -> pricing.quote(sku));

  scope.join().throwIfFailed();
  return new OrderQuote(stock.get(), price.get());
}`
      : `# Beyond Retail Load Test (ap-south-delhi)
$ wrk -t12 -c1000 -d30s https://api.beyondretail.in/quote

Requests/sec:  52,418.20
Latency P50:    0.41 ms
Latency P99:    0.82 ms
Pinned Threads: 0 (PASS)
Heap Delta:    +1.2 MB`;

  const books = [
    { badge: "JAVA 21", title: "Modern Java 9 to 21 Mastery", articles: 13, desc: "Project Loom, carrier thread pinning, and algebraic data modeling." },
    { badge: "SPRING 3", title: "Spring Boot 3 Microservices & EIP", articles: 5, desc: "Kafka topologies, Camel 4 routes, and resilient API gateways." },
    { badge: "SYSTEMS", title: "System Design & Distributed Systems", articles: 30, desc: "Raft consensus, storage engines, sharding, and multi-region failover." },
    { badge: "AGENTIC AI", title: "Agentic Java Enterprise AI Systems", articles: 7, desc: "Deterministic ReAct loops, Temporal workflows, and Java Records." },
    { badge: "REACT 19", title: "React 18 to 19 Full-Stack Mastery", articles: 33, desc: "Server Components, Actions, React Compiler, and zero-desync UI." },
    { badge: "SCALE", title: "High-Volume Java Performance", articles: 2, desc: "Keyset pagination, lock-free queues, and sub-millisecond GC." },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-[#0b101b]">
      {/* Unified Stripe × React.dev Top Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-5 py-3 dark:border-slate-800 dark:bg-[#0f1624]/95">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-sky-500 font-mono text-[11px] font-bold text-white shadow-xs">
              BS
            </span>
            <span className="text-sm font-bold tracking-tight text-slate-950 dark:text-white">
              BeyondSyntax <span className="font-normal text-slate-400">Labs</span>
            </span>
          </div>

          {/* Toggle between Home & Reader inside this preview */}
          <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100/80 p-0.5 text-xs dark:border-slate-700 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setPageView("reader")}
              className={`rounded-md px-2.5 py-1 font-medium transition-all cursor-pointer ${
                pageView === "reader"
                  ? "bg-white text-indigo-700 font-semibold shadow-xs dark:bg-slate-800 dark:text-sky-300"
                  : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              Article &amp; Book Reader
            </button>
            <button
              type="button"
              onClick={() => setPageView("home")}
              className={`rounded-md px-2.5 py-1 font-medium transition-all cursor-pointer ${
                pageView === "home"
                  ? "bg-white text-indigo-700 font-semibold shadow-xs dark:bg-slate-800 dark:text-sky-300"
                  : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              Homepage &amp; Catalog
            </button>
          </div>
        </div>

        {/* Stripe-style Search Pill */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-400 dark:border-slate-700 dark:bg-slate-900">
            <Search size={13} />
            <span className="hidden sm:inline">Search 16 books &amp; 131 articles...</span>
            <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.2 font-mono text-[10px] text-slate-500 dark:border-slate-700 dark:bg-slate-800">
              ⌘K
            </kbd>
          </div>
        </div>
      </div>

      {pageView === "reader" ? (
        /* ==============================================================
           READER VIEW: Stripe 3-Column Layout + React.dev Learning Cards
           ============================================================== */
        <div className="grid grid-cols-12">
          {/* Left Column (3 cols): Stripe Tree + React.dev Progress Checks */}
          <aside className="col-span-12 md:col-span-3 border-r border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-[#0e1422]/60 space-y-5">
            <div className="flex items-center justify-between px-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Reading Progress
              </span>
              <span className="font-mono text-[10px] font-semibold text-sky-600 dark:text-sky-400">
                2 / 6 Done
              </span>
            </div>
            <div className="mx-2 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-indigo-600 to-sky-500" />
            </div>

            {navSections.map((sec) => (
              <div key={sec.title} className="space-y-1">
                <p className="px-2 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {sec.title}
                </p>
                <ul className="space-y-0.5">
                  {sec.chapters.map((ch) => {
                    const isActive = selectedChapter === ch.id;
                    return (
                      <li key={ch.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedChapter(ch.id)}
                          className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-all cursor-pointer ${
                            isActive
                              ? "bg-sky-50 font-semibold text-sky-700 dark:bg-sky-500/15 dark:text-sky-300"
                              : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
                          }`}
                        >
                          <CheckCircle2
                            size={13}
                            className={
                              ch.done
                                ? "text-emerald-500 shrink-0"
                                : "text-slate-300 dark:text-slate-700 shrink-0"
                            }
                          />
                          <span className="truncate">{ch.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </aside>

          {/* Center Column (5 cols): React.dev Friendly Prose + Interactive Sandbox */}
          <main className="col-span-12 md:col-span-5 p-6 space-y-5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {/* Breadcrumb */}
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-sky-600 dark:text-sky-400">
              <span>Learn</span>
              <ChevronRight size={12} />
              <span>Modern Java 21</span>
              <ChevronRight size={12} />
              <span className="text-slate-400 font-normal">18 min read</span>
            </div>

            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                Structured Concurrency &amp; Carrier Pinning
              </h2>
              <p className="mt-1.5 text-slate-600 dark:text-slate-400">
                Learn why unmanaged threads leak sockets under partial outages — and how Java 21 enforces lexical lifetimes with zero overhead.
              </p>
            </div>

            {/* React.dev Signature "You will learn" Card */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/50">
              <p className="font-semibold text-slate-900 dark:text-white text-xs">
                You will learn
              </p>
              <ul className="mt-2 space-y-1.5 text-slate-600 dark:text-slate-400 list-disc pl-4">
                <li>Why <code className="font-mono text-[11px] text-indigo-600 dark:text-sky-300">CompletableFuture</code> leaves orphan tasks running</li>
                <li>How <code className="font-mono text-[11px] text-indigo-600 dark:text-sky-300">synchronized</code> pins OS carrier threads</li>
                <li>How to replace intrinsic locks with <code className="font-mono text-[11px] text-indigo-600 dark:text-sky-300">ReentrantLock</code></li>
              </ul>
            </div>

            {/* React.dev Inline Interactive Sandbox */}
            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-3.5 py-2 dark:border-slate-800 dark:bg-slate-900">
                <span className="font-mono text-[11px] font-bold text-slate-800 dark:text-slate-200">
                  Try It: WarehouseLock.java
                </span>
                <button
                  type="button"
                  onClick={() => setSandboxFixed(!sandboxFixed)}
                  className="inline-flex items-center gap-1 rounded-full bg-sky-600 px-3 py-1 font-mono text-[10px] font-bold text-white hover:bg-sky-700 transition-colors cursor-pointer"
                >
                  <Play size={10} />
                  <span>{sandboxFixed ? "Show Buggy Version" : "Apply Production Fix"}</span>
                </button>
              </div>
              <pre className="bg-[#0d121f] p-3.5 font-mono text-[11px] leading-relaxed text-slate-200 overflow-x-auto">
                <code>
                  {sandboxFixed
                    ? `lock.lock(); // Unmounts virtual thread safely\ntry { db.decrementStock(sku); }\nfinally { lock.unlock(); }`
                    : `synchronized (this) {\n  // ❌ Pins OS carrier thread during DB socket I/O!\n  db.decrementStock(sku);\n}`}
                </code>
              </pre>
              <div
                className={`px-3.5 py-2 font-mono text-[10px] font-semibold ${
                  sandboxFixed
                    ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300"
                    : "bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300"
                }`}
              >
                {sandboxFixed
                  ? "✓ PASS · 0 carrier threads pinned · 52k RPS sustained"
                  : "✗ PITFALL · 8/8 OS carriers pinned · throughput drops to 410 RPS"}
              </div>
            </div>

            {/* Stripe-style Pitfall / Invariant Callout */}
            <div className="rounded-xl border border-amber-300/60 bg-amber-50/70 p-3.5 dark:border-amber-500/20 dark:bg-amber-500/10">
              <p className="font-mono text-[10px] font-bold uppercase text-amber-800 dark:text-amber-300">
                Pitfall to Avoid
              </p>
              <p className="mt-1 text-slate-700 dark:text-slate-300">
                Never pool virtual threads with <code className="font-mono text-[11px]">Executors.newFixedThreadPool</code>. Spawn one virtual thread per task instead.
              </p>
            </div>

            {/* Prev / Next Cards */}
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
              <div className="rounded-xl border border-slate-200 p-3 hover:border-sky-400 transition-colors cursor-pointer dark:border-slate-800">
                <span className="font-mono text-[10px] text-slate-400">← Previous</span>
                <p className="mt-0.5 font-semibold text-slate-900 dark:text-white truncate">
                  Project Loom Internals
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 p-3 text-right hover:border-sky-400 transition-colors cursor-pointer dark:border-slate-800">
                <span className="font-mono text-[10px] text-sky-600 dark:text-sky-400 font-semibold">Next →</span>
                <p className="mt-0.5 font-semibold text-slate-900 dark:text-white truncate">
                  Scoped Values
                </p>
              </div>
            </div>
          </main>

          {/* Right Column (4 cols): Stripe Sticky Code + On This Page + Sponsor */}
          <aside className="col-span-12 md:col-span-4 border-l border-slate-200 bg-slate-50/40 p-4 space-y-4 dark:border-slate-800 dark:bg-[#0e1422]/40">
            {/* Sticky Code Panel */}
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0d121f] text-slate-200 shadow-sm">
              <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
                <div className="flex items-center gap-1 font-mono text-[10px]">
                  <button
                    type="button"
                    onClick={() => setRightTab("java")}
                    className={`rounded px-2 py-0.5 cursor-pointer ${
                      rightTab === "java" ? "bg-indigo-600 text-white font-semibold" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    OrderQuote.java
                  </button>
                  <button
                    type="button"
                    onClick={() => setRightTab("benchmark")}
                    className={`rounded px-2 py-0.5 cursor-pointer ${
                      rightTab === "benchmark" ? "bg-indigo-600 text-white font-semibold" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Benchmark
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(rightCode);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1400);
                  }}
                  className="flex items-center gap-1 font-mono text-[10px] text-slate-400 hover:text-white cursor-pointer"
                >
                  {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <pre className="overflow-x-auto p-3.5 font-mono text-[11px] leading-relaxed">
                <code>{rightCode}</code>
              </pre>
            </div>

            {/* On This Page Mini-TOC */}
            <div className="px-1 space-y-1.5 text-[11px]">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                On this page
              </p>
              <ul className="space-y-1 border-l border-slate-200 pl-3 dark:border-slate-800">
                <li className="font-semibold text-sky-600 dark:text-sky-400">Structured Task Scope</li>
                <li className="text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer">
                  Carrier Pinning Sandbox
                </li>
                <li className="text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer">
                  Production Pitfalls
                </li>
              </ul>
            </div>

            {/* Clean Native Sponsor Slot */}
            <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="flex items-center justify-between">
                <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  Sponsored
                </span>
                <span className="font-mono text-[10px] text-slate-400">Cloud Partner</span>
              </div>
              <p className="mt-2 text-xs font-bold text-slate-900 dark:text-white">
                Continuous JVM &amp; Kafka Profiling
              </p>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Spot virtual thread pinning and memory leaks in production with zero overhead.
              </p>
              <span className="mt-2.5 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-indigo-600 dark:text-sky-400">
                Explore Partner <ArrowUpRight size={11} />
              </span>
            </div>
          </aside>
        </div>
      ) : (
        /* ==============================================================
           HOMEPAGE & CATALOG VIEW: Clean React.dev Hero + Stripe Precision
           ============================================================== */
        <div className="p-6 space-y-6">
          {/* Compact Split Hero */}
          <div className="grid gap-6 lg:grid-cols-12 items-center pb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-0.5 font-mono text-[11px] font-semibold text-sky-700 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-300">
                16 Technical Books · 131 First-Principles Articles
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
                Keep Learning.{" "}
                <span className="text-indigo-600 dark:text-sky-400">Keep Evolving.</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
                Master Java 21, Spring Boot 3, Distributed Systems, React 19, and Agentic AI through interactive articles, production post-mortems, and the Beyond Retail architecture.
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setPageView("reader")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-indigo-700 transition-colors cursor-pointer"
                >
                  <BookOpen size={13} />
                  <span>Start Reading</span>
                </button>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer">
                  <span>Browse 131 Articles</span>
                  <ArrowRight size={12} />
                </span>
              </div>
            </div>

            {/* Right Stripe-style Live Metric + Code Card */}
            <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-[#0d121f] p-4 text-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between pb-2.5 border-b border-white/10 font-mono text-[11px]">
                <span className="text-sky-300 font-semibold">KeysetSeek.java</span>
                <span className="text-emerald-400">● 0.82ms P99</span>
              </div>
              <pre className="mt-3 overflow-x-auto font-mono text-[11px] leading-relaxed text-slate-300">
                <code>{`// Constant-time B-Tree seek over 10M rows
List<Order> batch = repo.findAfterId(lastId, 500);
// Memory: 1.2 MB · GC Pauses: 0ms`}</code>
              </pre>
            </div>
          </div>

          {/* Inline Native Sponsor Strip */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-900/50">
            <div className="flex items-center gap-2.5">
              <span className="rounded bg-indigo-100 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                Sponsor
              </span>
              <span className="font-semibold text-slate-900 dark:text-white">
                Reach 50,000+ Senior &amp; Staff Engineers
              </span>
              <span className="hidden md:inline text-slate-500">
                — Native placements across 16 technical books and 131 articles.
              </span>
            </div>
            <span className="font-mono text-[11px] font-semibold text-indigo-600 dark:text-sky-400 shrink-0">
              Partner with Us →
            </span>
          </div>

          {/* Compact 3-Column Book & Track Grid */}
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {books.map((b) => (
              <div
                key={b.title}
                onClick={() => setPageView("reader")}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-sky-400 hover:shadow-sm cursor-pointer dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-sky-500/50"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="rounded bg-sky-50 px-1.5 py-0.5 font-bold text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">
                      {b.badge}
                    </span>
                    <span className="text-slate-400">{b.articles} Articles</span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold text-slate-950 group-hover:text-indigo-600 transition-colors dark:text-white dark:group-hover:text-sky-300">
                    {b.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                    {b.desc}
                  </p>
                </div>
                <div className="mt-3.5 flex items-center justify-between pt-2.5 border-t border-slate-100 dark:border-slate-800 font-mono text-[11px]">
                  <span className="text-slate-400">Free Edition</span>
                  <span className="font-semibold text-indigo-600 dark:text-sky-400 flex items-center gap-0.5">
                    Read <ArrowRight size={11} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   1. STRIPE DOCS + STRIPE PRESS
   ============================================================================ */
function StripeDocsPreview() {
  const [selectedChapter, setSelectedChapter] = useState(1);
  const [codeLang, setCodeLang] = useState<"java" | "curl">("java");
  const [copied, setCopied] = useState(false);

  const navGroups = [
    {
      group: "Modern Java 21",
      items: [
        "01 · Project Loom & Carrier Pinning",
        "02 · Structured Concurrency",
        "03 · Scoped Values vs ThreadLocal",
        "04 · Keyset Seek & Zero GC",
      ],
    },
    {
      group: "Spring & Kafka",
      items: ["05 · Outbox Pattern & Idempotency", "06 · Consumer Lag & Rebalancing"],
    },
  ];

  const codeText =
    codeLang === "java"
      ? `try (var scope = new StructuredTaskScope.ShutdownOnFailure()) {
  Subtask<Stock> stock = scope.fork(() -> warehouse.fetch(sku));
  Subtask<Price> price = scope.fork(() -> pricing.quote(sku));

  scope.join().throwIfFailed();
  return new OrderQuote(stock.get(), price.get());
}`
      : `curl -s https://api.beyondretail.in/v1/quote \\
  -H "X-Region: ap-south-delhi" \\
  -d '{"sku":"BR-9021","qty":4}'
# 200 OK · 0.82ms · 0 pinned carrier threads`;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-slate-800 dark:bg-[#0a0f1a]">
      {/* Stripe Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3 dark:border-slate-800 dark:bg-[#0d1322]">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-md bg-indigo-600 font-mono text-[11px] font-bold text-white">
              BS
            </span>
            <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
              BeyondSyntax <span className="font-normal text-slate-400">Docs</span>
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-400">
            <span className="text-indigo-600 font-semibold dark:text-indigo-400">Books</span>
            <span className="hover:text-slate-900 dark:hover:text-white cursor-pointer">Articles</span>
            <span className="hover:text-slate-900 dark:hover:text-white cursor-pointer">Labs</span>
            <span className="hover:text-slate-900 dark:hover:text-white cursor-pointer">Beyond Retail</span>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-400 dark:border-slate-700 dark:bg-slate-900">
            <Search size={13} />
            <span className="hidden sm:inline">Search 131 articles...</span>
            <kbd className="rounded border border-slate-200 bg-white px-1 font-mono text-[10px] text-slate-500 dark:border-slate-700 dark:bg-slate-800">
              ⌘K
            </kbd>
          </div>
        </div>
      </div>

      {/* 3-Column Stripe Docs Body */}
      <div className="grid grid-cols-12">
        {/* Left Navigation Tree (3 cols) */}
        <aside className="col-span-12 md:col-span-3 border-r border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-[#0d1322]/60 space-y-5">
          {navGroups.map((g) => (
            <div key={g.group}>
              <p className="px-2 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {g.group}
              </p>
              <ul className="mt-2 space-y-0.5">
                {g.items.map((item, i) => {
                  const active = selectedChapter === i && g.group === "Modern Java 21";
                  return (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => setSelectedChapter(i)}
                        className={`w-full rounded-md px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                          active
                            ? "bg-indigo-50 font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
                        }`}
                      >
                        {item}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </aside>

        {/* Center Reading Column (5 cols) */}
        <main className="col-span-12 md:col-span-5 p-6 space-y-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold">
            <span>Modern Java 21</span>
            <ChevronRight size={12} />
            <span>Concurrency</span>
          </div>

          <h2 className="text-xl font-bold tracking-tight text-slate-950 dark:text-white">
            Structured Concurrency &amp; Bounded Thread Lifetimes
          </h2>

          <p className="text-slate-600 dark:text-slate-400">
            Unstructured fan-out with <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[11px] text-indigo-700 dark:bg-slate-800 dark:text-indigo-300">CompletableFuture</code> leaks threads whenever a parent request times out. Java 21 binds child task lifetimes strictly to their lexical block.
          </p>

          <div className="rounded-lg border-l-2 border-indigo-600 bg-indigo-50/60 p-3.5 dark:bg-indigo-500/10">
            <p className="font-mono text-[10px] font-bold uppercase text-indigo-700 dark:text-indigo-300">
              Key Production Invariant
            </p>
            <p className="mt-1 text-slate-700 dark:text-slate-300">
              If either the inventory or pricing RPC fails, sibling subtasks cancel immediately — keeping connection pools healthy under partial outages.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <p className="font-mono text-[10px] text-slate-400 uppercase">P99 Latency</p>
              <p className="mt-1 text-base font-bold text-slate-950 dark:text-white">0.82 ms</p>
            </div>
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <p className="font-mono text-[10px] text-slate-400 uppercase">Leaked Threads</p>
              <p className="mt-1 text-base font-bold text-emerald-600 dark:text-emerald-400">0 / 100k RPS</p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800 text-xs font-medium">
            <span className="text-slate-400">← Prev: Project Loom</span>
            <span className="text-indigo-600 dark:text-indigo-400 font-semibold cursor-pointer hover:underline">
              Next: Scoped Values →
            </span>
          </div>
        </main>

        {/* Right Sticky Code + Sponsor Column (4 cols) */}
        <aside className="col-span-12 md:col-span-4 border-l border-slate-200 bg-slate-50/40 p-4 space-y-4 dark:border-slate-800 dark:bg-[#0d1322]/40">
          {/* Sticky Code Card */}
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0f172a] text-slate-200 shadow-sm">
            <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
              <div className="flex items-center gap-1.5 font-mono text-[11px]">
                <button
                  type="button"
                  onClick={() => setCodeLang("java")}
                  className={`rounded px-2 py-0.5 cursor-pointer ${
                    codeLang === "java" ? "bg-indigo-600 text-white font-semibold" : "text-slate-400 hover:text-white"
                  }`}
                >
                  Java 21
                </button>
                <button
                  type="button"
                  onClick={() => setCodeLang("curl")}
                  className={`rounded px-2 py-0.5 cursor-pointer ${
                    codeLang === "curl" ? "bg-indigo-600 text-white font-semibold" : "text-slate-400 hover:text-white"
                  }`}
                >
                  cURL
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(codeText);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1400);
                }}
                className="flex items-center gap-1 font-mono text-[10px] text-slate-400 hover:text-white cursor-pointer"
              >
                {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <pre className="overflow-x-auto p-3.5 font-mono text-[11px] leading-relaxed text-slate-200">
              <code>{codeText}</code>
            </pre>
          </div>

          {/* Native Sponsor Slot */}
          <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-slate-400">
                Sponsored
              </span>
              <span className="font-mono text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold">
                Partner
              </span>
            </div>
            <p className="mt-1.5 text-xs font-bold text-slate-900 dark:text-white">
              Zero-Overhead JVM Profiling in Production
            </p>
            <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              Detect virtual thread pinning and GC pauses with &lt;1% CPU impact.
            </p>
            <span className="mt-2.5 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
              Learn more <ArrowUpRight size={11} />
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ============================================================================
   2. LINEAR + RESEND (Monochrome Pro-Tool Studio)
   ============================================================================ */
function LinearResendPreview() {
  const [mode, setMode] = useState<"bad" | "good">("good");

  const articles = [
    { code: "JV-01", title: "Virtual Threads & Carrier Thread Pinning", tag: "Java 21", time: "18m" },
    { code: "SB-04", title: "Spring Batch Keyset Seek at 10M Rows", tag: "Spring Boot", time: "22m" },
    { code: "SD-09", title: "Raft Consensus & Split-Brain Recovery", tag: "Distributed", time: "26m" },
    { code: "AI-02", title: "Deterministic Agentic Loops with Temporal", tag: "Agentic AI", time: "19m" },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-lg dark:border-white/10 dark:bg-[#09090b]">
      {/* Monochrome Top Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3 dark:border-white/10">
        <div className="flex items-center gap-5">
          <span className="font-mono text-xs font-bold tracking-tight text-zinc-950 dark:text-white">
            ◆ BeyondSyntax
          </span>
          <div className="hidden sm:flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="text-zinc-950 dark:text-white font-medium">Masterclasses</span>
            <span>Articles</span>
            <span>Labs</span>
            <span>Changelog</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1 rounded-md border border-zinc-200 px-2 py-1 font-mono text-[10px] text-zinc-500 dark:border-white/10">
            <Command size={10} /> K
          </span>
          <span className="rounded-md bg-zinc-950 px-3 py-1 text-xs font-semibold text-white dark:bg-white dark:text-zinc-950">
            Start Reading
          </span>
        </div>
      </div>

      {/* Compact Hero + Bento */}
      <div className="p-6 space-y-6">
        <div className="grid gap-6 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
              <span className="size-1.5 rounded-full bg-emerald-500" /> 16 Technical Books · 131 Articles
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white leading-tight">
              First-principles engineering for staff-level systems.
            </h2>
            <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-md">
              Built like a developer tool. Zero fluff, compact code comparisons, and real post-mortems from the Beyond Retail architecture.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <span className="rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white dark:bg-white dark:text-zinc-950">
                Browse 16 Books →
              </span>
              <span className="rounded-lg border border-zinc-200 px-3.5 py-2 text-xs font-medium text-zinc-700 dark:border-white/10 dark:text-zinc-300">
                Read Articles
              </span>
            </div>
          </div>

          {/* Interactive Code Card */}
          <div className="lg:col-span-6 rounded-xl border border-zinc-200 bg-zinc-950 p-4 text-zinc-200 dark:border-white/10">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="font-mono text-[11px] text-zinc-400">InventorySeek.java</span>
              <div className="flex gap-1 rounded-md bg-white/5 p-0.5 font-mono text-[10px]">
                <button
                  type="button"
                  onClick={() => setMode("bad")}
                  className={`rounded px-2 py-0.5 cursor-pointer ${
                    mode === "bad" ? "bg-rose-500/20 text-rose-300" : "text-zinc-400"
                  }`}
                >
                  OFFSET (OOM)
                </button>
                <button
                  type="button"
                  onClick={() => setMode("good")}
                  className={`rounded px-2 py-0.5 cursor-pointer ${
                    mode === "good" ? "bg-emerald-500/20 text-emerald-300" : "text-zinc-400"
                  }`}
                >
                  Keyset Seek
                </button>
              </div>
            </div>
            <pre className="mt-3 overflow-x-auto font-mono text-[11px] leading-relaxed">
              <code>
                {mode === "bad"
                  ? `// Scans & discards 5,000,000 rows on page 10,000\nSELECT * FROM orders ORDER BY id LIMIT 500 OFFSET 5000000;\n-- Latency: 4,820ms · CPU 98%`
                  : `// B-Tree direct index seek — O(log N) constant time\nSELECT * FROM orders WHERE id > :lastId ORDER BY id LIMIT 500;\n-- Latency: 0.74ms · CPU 3%`}
              </code>
            </pre>
          </div>
        </div>

        {/* Dense 3-Column Bento */}
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { label: "Backend & JVM", desc: "Loom, GC tuning, Spring Boot 3, Kafka", count: "7 Books" },
            { label: "Distributed Systems", desc: "Consensus, storage engines, SRE chaos", count: "5 Books" },
            { label: "AI & Modern React", desc: "Agentic Java, RAG, React 19 Compiler", count: "4 Books" },
          ].map((b) => (
            <div
              key={b.label}
              className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-4 dark:border-white/10 dark:bg-white/[0.02]"
            >
              <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
                <span>TRACK</span>
                <span>{b.count}</span>
              </div>
              <p className="mt-2 text-sm font-bold text-zinc-950 dark:text-white">{b.label}</p>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{b.desc}</p>
            </div>
          ))}
        </div>

        {/* Compact Linear-Style Tabular Article Feed */}
        <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-white/10">
          <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-4 py-2 font-mono text-[10px] font-semibold uppercase text-zinc-500 dark:border-white/10 dark:bg-white/[0.03]">
            <span>Latest Engineering Articles</span>
            <span>131 Total →</span>
          </div>
          <div className="divide-y divide-zinc-100 dark:divide-white/5">
            {articles.map((a) => (
              <div
                key={a.code}
                className="flex items-center justify-between px-4 py-2.5 text-xs hover:bg-zinc-50 dark:hover:bg-white/[0.03] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 truncate">
                  <span className="font-mono text-[11px] text-zinc-400">{a.code}</span>
                  <span className="font-medium text-zinc-900 dark:text-zinc-100 truncate">{a.title}</span>
                </div>
                <div className="flex items-center gap-3 shrink-0 font-mono text-[11px]">
                  <span className="rounded border border-zinc-200 px-1.5 py-0.5 text-[10px] text-zinc-600 dark:border-white/10 dark:text-zinc-400">
                    {a.tag}
                  </span>
                  <span className="text-zinc-400">{a.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   3. INCREMENT + BYTEBYTEGO (Editorial & Visual Architecture Publication)
   ============================================================================ */
function ByteByteGoEditorialPreview() {
  const feed = [
    {
      tag: "SYSTEM DESIGN",
      title: "How Kafka Partition Rebalancing Fails Under GC Pauses",
      excerpt: "Understanding CooperativeStickyAssignor and heartbeat timeouts in multi-AZ clusters.",
      read: "14 min",
    },
    {
      tag: "JAVA 21",
      title: "Why synchronized Blocks Pin Virtual Thread Carriers",
      excerpt: "Replacing intrinsic monitor locks with ReentrantLock to unlock 1M concurrent sockets.",
      read: "18 min",
    },
    {
      tag: "REACT 19",
      title: "Eliminating Manual DOM Desync with Server Actions",
      excerpt: "A first-principles look at unidirectional state reconciliation.",
      read: "12 min",
    },
    {
      tag: "AGENTIC AI",
      title: "Building Deterministic Tool-Calling Loops in Java",
      excerpt: "Using Java Records and Temporal workflows so AI agents survive process restarts.",
      read: "20 min",
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-[#fafaf9] shadow-lg dark:border-zinc-800 dark:bg-[#141413]">
      {/* Editorial Masthead */}
      <div className="flex items-center justify-between border-b border-stone-200 bg-white px-6 py-3.5 dark:border-zinc-800 dark:bg-[#1a1a18]">
        <div className="flex items-baseline gap-3">
          <span className="font-serif text-lg font-bold tracking-tight text-stone-950 dark:text-stone-100">
            Beyond Syntax
          </span>
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-widest text-stone-400">
            Engineering Journal &amp; Books
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs font-medium text-stone-600 dark:text-stone-400">
          <span className="text-stone-950 dark:text-white font-semibold">Latest</span>
          <span>16 Books</span>
          <span>Architecture</span>
          <span className="rounded-full bg-amber-600 px-3 py-1 text-white text-[11px] font-semibold">
            Subscribe
          </span>
        </div>
      </div>

      {/* 2-Column Editorial Layout (8 + 4) */}
      <div className="grid grid-cols-12 gap-6 p-6">
        {/* Main Editorial Feed (8 cols) */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          {/* Featured Visual Architecture Deep-Dive */}
          <div className="rounded-xl border border-stone-200 bg-white p-5 dark:border-zinc-800 dark:bg-[#1c1c1a]">
            <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              <Sparkles size={11} />
              <span>Featured Deep Dive · Issue #16</span>
            </div>
            <h2 className="mt-2 font-serif text-xl sm:text-2xl font-bold text-stone-950 dark:text-stone-50">
              How Beyond Retail Processes 50,000 Orders/Sec Without Overselling
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
              A visual walkthrough of Transactional Outbox, Redis Lua reservations, and Kafka consumer idempotency keys across 14 Delhi dark-stores.
            </p>

            {/* Compact Visual Architecture Diagram */}
            <div className="mt-4 rounded-lg border border-stone-200 bg-stone-50 p-3.5 font-mono text-[11px] text-stone-700 dark:border-zinc-800 dark:bg-black/40 dark:text-stone-300 overflow-x-auto">
              <div className="flex items-center justify-between gap-2 min-w-[420px]">
                <span className="rounded border border-stone-300 bg-white px-2.5 py-1.5 font-semibold dark:border-zinc-700 dark:bg-zinc-900">
                  API Gateway
                </span>
                <span className="text-amber-600">──▶</span>
                <span className="rounded border border-amber-400/60 bg-amber-50 px-2.5 py-1.5 font-semibold text-amber-900 dark:bg-amber-500/10 dark:text-amber-300">
                  Java 21 Loom
                </span>
                <span className="text-amber-600">──▶</span>
                <span className="rounded border border-stone-300 bg-white px-2.5 py-1.5 font-semibold dark:border-zinc-700 dark:bg-zinc-900">
                  Postgres Outbox
                </span>
                <span className="text-amber-600">──▶</span>
                <span className="rounded border border-emerald-400/60 bg-emerald-50 px-2.5 py-1.5 font-semibold text-emerald-900 dark:bg-emerald-500/10 dark:text-emerald-300">
                  Kafka Topic
                </span>
              </div>
            </div>
          </div>

          {/* Compact 2-Column Article Feed */}
          <div className="grid gap-3.5 sm:grid-cols-2">
            {feed.map((post) => (
              <div
                key={post.title}
                className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-4 transition-colors hover:border-amber-500/60 dark:border-zinc-800 dark:bg-[#1c1c1a]"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] text-stone-400">
                    <span className="font-bold text-amber-700 dark:text-amber-400">{post.tag}</span>
                    <span>{post.read}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-sm font-bold text-stone-950 dark:text-stone-100 leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-stone-600 dark:text-stone-400 line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-stone-900 dark:text-stone-200">
                  Read article <ArrowRight size={11} />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Editorial Sidebar (4 cols) */}
        <aside className="col-span-12 lg:col-span-4 space-y-4">
          {/* Popular Books */}
          <div className="rounded-xl border border-stone-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#1c1c1a]">
            <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-stone-500">
              <TrendingUp size={12} className="text-amber-600" /> Most Read Books
            </p>
            <ol className="mt-3 space-y-2.5 text-xs">
              {[
                "Modern Java 9 to 21 Mastery",
                "System Design & Distributed Systems",
                "Spring Boot 3 Microservices & EIP",
                "Agentic Java Enterprise AI",
              ].map((title, i) => (
                <li key={title} className="flex items-start gap-2.5">
                  <span className="font-mono text-[11px] font-bold text-amber-600">0{i + 1}</span>
                  <span className="font-medium text-stone-800 dark:text-stone-200 hover:underline cursor-pointer">
                    {title}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Native Editorial Sponsor Card */}
          <div className="rounded-xl border border-dashed border-stone-300 bg-stone-100/70 p-4 dark:border-zinc-700 dark:bg-zinc-900/60">
            <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-stone-500">
              Sponsored by Cloud Partner
            </span>
            <p className="mt-1.5 font-serif text-sm font-bold text-stone-950 dark:text-white">
              Ship Resilient Distributed Systems Faster
            </p>
            <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
              Reach 50,000+ staff engineers and architects reading Beyond Syntax Labs every week.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 rounded-md bg-stone-900 px-3 py-1.5 font-mono text-[11px] font-semibold text-white dark:bg-stone-100 dark:text-stone-950">
              Partner with Us <ArrowUpRight size={11} />
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ============================================================================
   4. NEXT.JS LEARN + REACT.DEV (Minimal Swiss Interactive Learning)
   ============================================================================ */
function NextjsLearnPreview() {
  const [step, setStep] = useState(2);
  const [fixed, setFixed] = useState(false);

  const steps = [
    { num: 1, title: "Why Threads Exhaust Memory", done: true },
    { num: 2, title: "Virtual Threads & Loom", done: true },
    { num: 3, title: "Structured Concurrency", done: false },
    { num: 4, title: "Carrier Pinning Lab", done: false },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-lg dark:border-zinc-800 dark:bg-black">
      {/* Minimal Swiss Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3 dark:border-zinc-800">
        <div className="flex items-center gap-3">
          <span className="text-sm font-extrabold tracking-tight text-black dark:text-white">
            ▲ BeyondSyntax <span className="font-normal text-zinc-400">/ Learn</span>
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs font-medium text-zinc-500">
          <span className="hidden sm:inline">Progress: 2 / 4 Chapters</span>
          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div className="h-full w-1/2 bg-black dark:bg-white" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12">
        {/* Left Chapter Checklist (4 cols) */}
        <aside className="col-span-12 md:col-span-4 border-r border-zinc-200 p-5 dark:border-zinc-800 space-y-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
              Masterclass 01
            </p>
            <h3 className="mt-1 text-sm font-bold text-black dark:text-white">
              Modern Java 9 to 21 Mastery
            </h3>
          </div>

          <div className="space-y-1.5">
            {steps.map((s) => {
              const isCurrent = step === s.num;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setStep(s.num)}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs transition-all cursor-pointer ${
                    isCurrent
                      ? "bg-black text-white font-semibold dark:bg-white dark:text-black"
                      : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
                  }`}
                >
                  <CheckCircle2
                    size={14}
                    className={
                      s.done
                        ? isCurrent
                          ? "text-emerald-400 dark:text-emerald-600"
                          : "text-emerald-600 dark:text-emerald-400"
                        : "opacity-35"
                    }
                  />
                  <span>
                    {s.num}. {s.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-lg border border-zinc-200 p-3 text-[11px] text-zinc-500 dark:border-zinc-800">
            <span className="font-mono text-[9px] uppercase font-bold text-zinc-400">Sponsor</span>
            <p className="mt-1 font-semibold text-black dark:text-white">
              Deploy Java 21 on Cloud Run in 30s
            </p>
          </div>
        </aside>

        {/* Right Interactive Lesson Pane (8 cols) */}
        <main className="col-span-12 md:col-span-8 p-6 space-y-5">
          <div>
            <span className="font-mono text-[11px] text-zinc-400">Chapter 0{step}</span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-black dark:text-white">
              Fix Carrier Thread Pinning
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              In Java 21, calling blocking I/O inside a <code className="font-mono font-semibold text-black dark:text-white">synchronized</code> block pins the virtual thread to its OS carrier thread. Toggle the fix below to observe the throughput difference.
            </p>
          </div>

          {/* Inline Interactive Sandbox */}
          <div className="rounded-xl border border-zinc-200 overflow-hidden dark:border-zinc-800">
            <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-950">
              <span className="font-mono text-xs font-semibold text-black dark:text-white">
                Interactive Checkpoint · WarehouseLock.java
              </span>
              <button
                type="button"
                onClick={() => setFixed(!fixed)}
                className="inline-flex items-center gap-1.5 rounded-md bg-black px-3 py-1 font-mono text-[11px] font-semibold text-white cursor-pointer hover:opacity-85 dark:bg-white dark:text-black"
              >
                <Play size={10} />
                <span>{fixed ? "Reset to Buggy Code" : "Apply ReentrantLock Fix"}</span>
              </button>
            </div>
            <pre className="bg-zinc-950 p-4 font-mono text-[11px] leading-relaxed text-zinc-200 overflow-x-auto">
              <code>
                {fixed
                  ? `private final ReentrantLock lock = new ReentrantLock();\n\npublic void reserveStock(String sku) {\n  lock.lock(); // Unmounts virtual thread safely during I/O\n  try { db.decrement(sku); } finally { lock.unlock(); }\n}`
                  : `public synchronized void reserveStock(String sku) {\n  // ❌ PINS carrier OS thread while waiting on Postgres socket!\n  db.decrement(sku);\n}`}
              </code>
            </pre>
            <div
              className={`px-4 py-2.5 font-mono text-[11px] font-semibold ${
                fixed
                  ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                  : "bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
              }`}
            >
              {fixed
                ? "✓ PASS · 100,000 concurrent virtual threads · 0 pinned carriers · 1.1ms P99"
                : "✗ FAIL · 8 OS carriers pinned · throughput collapsed to 420 RPS"}
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-zinc-200 dark:border-zinc-800 text-xs font-semibold">
            <span className="text-zinc-400">← Previous Chapter</span>
            <span className="rounded-lg bg-black px-3.5 py-2 text-white dark:bg-white dark:text-black cursor-pointer">
              Continue to Chapter 03 →
            </span>
          </div>
        </main>
      </div>
    </div>
  );
}

/* ============================================================================
   5. ROADMAP.SH + EDUCATIVE (Structured Career & 16-Book Portal)
   ============================================================================ */
function RoadmapEducativePreview() {
  const [track, setTrack] = useState<"all" | "backend" | "systems" | "ai">("all");

  const courses = [
    { track: "backend", title: "Modern Java 9 to 21 Mastery", chapters: 13, hours: "6.5h", level: "Core", badge: "JAVA 21" },
    { track: "backend", title: "Spring Boot 3 Microservices & EIP", chapters: 5, hours: "4.0h", level: "Production", badge: "SPRING 3" },
    { track: "backend", title: "Spring Batch High-Throughput Scale", chapters: 2, hours: "2.5h", level: "Staff", badge: "BATCH" },
    { track: "systems", title: "System Design & Distributed Systems", chapters: 30, hours: "14h", level: "Staff", badge: "SYSTEMS" },
    { track: "systems", title: "SRE Observability & Chaos Engineering", chapters: 3, hours: "3.0h", level: "SRE", badge: "SRE" },
    { track: "ai", title: "Agentic Java Enterprise AI Systems", chapters: 7, hours: "5.0h", level: "AI", badge: "AGENTS" },
  ];

  const visible = track === "all" ? courses : courses.filter((c) => c.track === track);

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-lg dark:border-white/10 dark:bg-[#111318]">
      {/* Portal Header */}
      <div className="border-b border-zinc-200 bg-zinc-50/80 px-6 py-5 dark:border-white/10 dark:bg-[#161922]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Structured Engineering Tracks · 16 Masterclasses
            </span>
            <h2 className="mt-1 text-xl font-bold text-zinc-950 dark:text-white">
              Choose Your Engineering Path
            </h2>
          </div>

          {/* Roadmap Track Selector */}
          <div className="flex flex-wrap gap-1.5 font-mono text-xs">
            {[
              { id: "all", label: "All Paths (16)" },
              { id: "backend", label: "Backend & JVM" },
              { id: "systems", label: "Distributed Systems" },
              { id: "ai", label: "Agentic AI" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTrack(t.id as typeof track)}
                className={`rounded-lg px-3 py-1.5 font-semibold transition-all cursor-pointer ${
                  track === t.id
                    ? "bg-blue-600 text-white shadow-xs"
                    : "border border-zinc-200 bg-white text-zinc-600 hover:border-blue-400 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Step-by-Step Roadmap Strip */}
        <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1 font-mono text-[11px]">
          {[
            "1. JVM & Loom",
            "2. Spring & Kafka",
            "3. Distributed Consensus",
            "4. High-Volume Scale",
            "5. Agentic AI",
          ].map((node, i, arr) => (
            <div key={node} className="flex items-center gap-2 shrink-0">
              <span className="rounded-md border border-blue-500/30 bg-blue-50 px-2.5 py-1 font-semibold text-blue-800 dark:bg-blue-500/10 dark:text-blue-300">
                {node}
              </span>
              {i < arr.length - 1 && <span className="text-zinc-400">→</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Dense Course Rows + Compact Sponsor Strip */}
      <div className="p-6 space-y-4">
        {/* Compact Sponsor Strip */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-blue-200 bg-blue-50/50 px-4 py-2.5 text-xs dark:border-blue-500/20 dark:bg-blue-500/10">
          <div className="flex items-center gap-2">
            <span className="rounded bg-blue-600 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-white">
              Partner
            </span>
            <span className="font-medium text-zinc-800 dark:text-zinc-200">
              Enterprise Cloud Labs — Run Kafka &amp; Java 21 benchmarks with zero setup.
            </span>
          </div>
          <span className="font-mono text-[11px] font-semibold text-blue-700 dark:text-blue-300 shrink-0">
            Try Free →
          </span>
        </div>

        {/* Dense Structured Masterclass Rows */}
        <div className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 dark:divide-white/10 dark:border-white/10">
          {visible.map((c) => (
            <div
              key={c.title}
              className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between p-4 hover:bg-zinc-50 dark:hover:bg-white/[0.02] transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="rounded-md border border-zinc-200 bg-zinc-100 px-2 py-1 font-mono text-[10px] font-bold text-zinc-700 dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-300">
                  {c.badge}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-zinc-950 dark:text-white">{c.title}</h3>
                  <div className="mt-0.5 flex items-center gap-3 font-mono text-[11px] text-zinc-500">
                    <span className="flex items-center gap-1">
                      <BookOpen size={11} /> {c.chapters} Articles
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={11} /> {c.hours}
                    </span>
                    <span>Level: {c.level}</span>
                  </div>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg bg-zinc-950 px-3 py-1.5 font-mono text-xs font-semibold text-white hover:bg-blue-600 transition-colors cursor-pointer dark:bg-white dark:text-zinc-950 dark:hover:bg-blue-500 dark:hover:text-white">
                <FileText size={12} />
                <span>Start Track</span>
                <ArrowRight size={11} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
