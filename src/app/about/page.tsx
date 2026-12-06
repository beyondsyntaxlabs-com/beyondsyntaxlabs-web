import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, BrainCircuit, CheckCircle2, ShieldCheck } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";

export const metadata: Metadata = {
  title: "About Beyond Syntax Labs | Engineering Philosophy",
  description:
    "Why Beyond Syntax Labs exists: moving past syntax memorization to understand the hardware realities and business needs behind software.",
};

const pillars = [
  {
    icon: BrainCircuit,
    title: "Why Before How",
    description: "Every technology was created to solve an unbearable pain. We teach the problem and business failure first, then introduce the code.",
  },
  {
    icon: ShieldCheck,
    title: "Hardware Sympathy",
    description: "Evaluate abstractions against CPU cache lines, socket buffers, lock contention, and disk fsync realities—zero-cost abstractions over magic.",
  },
  {
    icon: BookOpen,
    title: "The Canonical World",
    description: "Every article and lab takes place inside the Beyond Retail supply chain in Delhi. Consistent domain rules let engineers focus on architectural principles.",
  },
];

export default function AboutPage() {
  return (
    <div className="py-16 sm:py-24 enterprise-grid">
      <Container className="space-y-16">
        <SectionTitle
          eyebrow="Our Purpose"
          title="Keep Learning. Keep Evolving."
          description="Beyond Syntax Labs was founded to transform how developers transition from senior engineers to staff architects."
        />

        {/* Pillars Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-zinc-950/70"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-400">
                <Icon size={22} />
              </span>
              <h3 className="mt-5 text-lg font-bold text-zinc-950 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {description}
              </p>
            </div>
          ))}
        </div>

        {/* Manifesto Section */}
        <section className="rounded-3xl border border-zinc-200 bg-gradient-to-br from-violet-50/70 via-white to-cyan-50/50 p-8 shadow-sm sm:p-12 dark:border-white/10 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-950">
          <div className="max-w-3xl space-y-6 text-zinc-800 dark:text-zinc-200">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
              The Problem With Modern Developer Education
            </h2>
            <p className="leading-relaxed">
              Most online tutorials teach APIs in isolation: build a todo app, create a generic counter, or wire up a boilerplate CRUD endpoint. When engineers encounter production outages—OOM heap crashes, carrier thread pinning, or Kafka rebalancing loops—syntactic knowledge collapses.
            </p>
            <p className="leading-relaxed">
              At Beyond Syntax Labs, we teach software engineering from the ground up:
            </p>
            <ul className="space-y-2.5 font-medium">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 size={16} className="text-violet-600 dark:text-violet-400" />
                <span>Production-realistic anti-patterns and concrete runtime disasters</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 size={16} className="text-violet-600 dark:text-violet-400" />
                <span>First-principles engineering explanations and hardware mechanics</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 size={16} className="text-violet-600 dark:text-violet-400" />
                <span>Drop-in enterprise code solutions with benchmarked latencies</span>
              </li>
            </ul>

            <div className="pt-4">
              <Link
                href="/learn"
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-xs font-bold text-white shadow-md transition-all hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-violet-200"
              >
                <span>Browse the 16 Masterclasses</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}
