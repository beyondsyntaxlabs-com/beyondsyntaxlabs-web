import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, CircleAlert, FlaskConical } from "lucide-react";
import { AdSlot } from "@/components/common/AdSlot";
import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";

export const metadata: Metadata = {
  title: "Interactive Engineering Labs | Beyond Syntax Labs",
  description:
    "Interactive experiments turning abstract frontend and systems engineering concepts into practical intuition with the Beyond Retail world.",
};

const labs = [
  {
    topic: "html",
    name: "Structure Without Semantics",
    technology: "HTML",
    description: "Experience how missing structural meaning breaks screen readers and automated inventory scrapers.",
  },
  {
    topic: "javascript",
    name: "Static Content vs. Live State",
    technology: "JavaScript",
    description: "Explore why dynamic customer purchases demand real-time client-side event loops.",
  },
  {
    topic: "dom",
    name: "Direct DOM Mutations & Desynchronization",
    technology: "DOM API",
    description: "Watch how manual DOM changes drift from database inventory realities under concurrent operations.",
  },
  {
    topic: "react",
    name: "Declarative State Synchronization",
    technology: "React 19",
    description: "Observe how unidirectional data flow and synthetic transitions keep high-scale retail stores perfectly aligned.",
  },
];

export default function LabsPage() {
  return (
    <div className="py-8 sm:py-12">
      <Container className="space-y-8">
        <SectionTitle
          eyebrow="Interactive Engineering Labs"
          title="Build. Break. Understand."
          description="Interactive sandboxes built on the Beyond Retail supply chain. Observe concrete failure states, then run the production solution."
        />

        {/* Sponsor Banner */}
        <AdSlot
          variant="in-feed"
          badgeText="Infrastructure Partner"
          sponsorName="Beyond Retail Cloud Labs"
          title="Simulate High-Throughput Inventory Systems in the Cloud"
          description="Test your microservices resilience against chaos injection, Kafka partitioning, and database failover in realistic environments."
          ctaText="Explore Architecture"
          href="/beyond-retail"
        />

        {/* Labs Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {labs.map((lab) => (
            <div
              key={lab.topic}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4.5 shadow-xs transition-all hover:border-sky-400 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-sky-500/50"
            >
              <div>
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 dark:border-slate-800">
                  <span className="flex items-center gap-1.5 font-mono text-xs font-bold text-indigo-600 dark:text-sky-400">
                    <FlaskConical size={13} />
                    {lab.technology}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Beyond Retail Lab
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold tracking-tight text-slate-950 dark:text-white">
                  {lab.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {lab.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 pt-3 border-t border-slate-100 dark:border-slate-800 font-mono text-xs">
                <Link
                  href={`/labs/problems/${lab.topic}`}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-300 bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-800 shadow-xs transition-colors hover:bg-rose-100 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200 dark:hover:bg-rose-400/20"
                >
                  <CircleAlert size={12} />
                  <span>Problem Demo</span>
                  <ArrowUpRight size={11} />
                </Link>

                <Link
                  href={`/labs/solutions/${lab.topic}`}
                  className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800 shadow-xs transition-colors hover:bg-emerald-100 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200 dark:hover:bg-emerald-400/20"
                >
                  <CheckCircle2 size={12} />
                  <span>Solution Demo</span>
                  <ArrowUpRight size={11} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
