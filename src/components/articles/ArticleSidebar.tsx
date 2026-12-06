"use client";

import { useEffect, useState } from "react";
import { AdSlot } from "@/components/common/AdSlot";

const contents = [
  ["problem", "Problem"],
  ["story", "Business Story"],
  ["engineering-problem", "Engineering Problem"],
  ["solution", "Solution"],
  ["code", "Code"],
  ["summary", "Summary"],
] as const;

export function ArticleSidebar({
  technology = "React",
  duration = "18 min",
  difficulty = "★★☆☆☆",
}: {
  technology?: string;
  duration?: string;
  difficulty?: string;
}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function updateProgress() {
      const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(pageHeight > 0 ? Math.min(100, Math.round((window.scrollY / pageHeight) * 100)) : 0);
    }
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div className="sticky top-24 space-y-4">
      <aside
        className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.03]"
        aria-label="Article information"
      >
        <p className="font-bold text-zinc-950 dark:text-white">{technology}</p>
        <dl className="mt-4 grid gap-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-zinc-500">Difficulty</dt>
            <dd className="font-medium text-amber-600 dark:text-amber-300">{difficulty}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-zinc-500">Time</dt>
            <dd className="font-medium text-zinc-800 dark:text-zinc-300">{duration}</dd>
          </div>
        </dl>
        <div className="mt-7 border-t border-zinc-200 pt-5 dark:border-white/10">
          <p className="text-sm font-semibold text-zinc-950 dark:text-white">Contents</p>
          <nav className="mt-3 grid gap-2" aria-label="On this page">
            {contents.map(([anchor, label]) => (
              <a
                key={anchor}
                href={`#${anchor}`}
                className="text-sm text-zinc-600 transition-colors hover:text-cyan-700 dark:text-zinc-400 dark:hover:text-cyan-300"
              >
                ○ {label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-7 border-t border-zinc-200 pt-5 dark:border-white/10">
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500 dark:text-zinc-400">Reading progress</span>
            <span className="font-mono text-cyan-700 dark:text-cyan-300">{progress}%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
            <div
              className="h-full bg-cyan-500 transition-[width] dark:bg-cyan-400"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </aside>

      {/* Reusable Sidebar Sponsor / Advertisement Slot */}
      <AdSlot
        variant="sidebar"
        sponsorName="Beyond Retail Cloud"
        badgeText="Sponsor"
        title="High-Scale Supply Chain APIs"
        description="Learn how Delhi warehouses synchronize 50,000 orders/sec with zero latency."
        ctaText="View Architecture"
        href="/beyond-retail"
      />
    </div>
  );
}
