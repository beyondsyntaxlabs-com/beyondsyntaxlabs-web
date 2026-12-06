import Link from "next/link";
import { ArrowUpRight, CircleAlert } from "lucide-react";
import { IdeWindow, TechBadge } from "@/components/common";

export function ProblemVisual({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href: string;
}) {
  return (
    <figure className="my-6">
      <IdeWindow
        title={
          <span className="flex items-center gap-1.5 text-rose-700 dark:text-rose-400">
            <CircleAlert size={13} />
            <span>Problem Simulation</span>
          </span>
        }
        headerRight={
          <TechBadge variant="rose" size="xs">
            Failure Mode
          </TechBadge>
        }
      >
        <div className="grid gap-3 p-4 sm:grid-cols-[1.1fr_.9fr] text-xs">
          <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3.5 dark:border-white/10 dark:bg-white/[0.02]">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              Beyond Retail Incident
            </p>
            <p className="mt-1 font-bold text-zinc-950 dark:text-white">{title}</p>
            <div className="mt-3 rounded border border-rose-300/80 bg-rose-50/80 p-2.5 text-xs text-rose-900 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">
              The page state drifts from backend inventory reality.
            </div>
          </div>
          <figcaption className="flex flex-col justify-between gap-3 rounded-lg bg-zinc-50/50 p-3.5 dark:bg-white/[0.01]">
            <p className="leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>
            <Link
              href={href}
              className="inline-flex items-center gap-1 self-start rounded-md bg-rose-700 px-3 py-1.5 font-mono text-xs font-semibold text-white shadow-xs transition-colors hover:bg-rose-800 dark:bg-rose-600 dark:hover:bg-rose-500"
            >
              <span>Inspect Failure</span>
              <ArrowUpRight size={11} />
            </Link>
          </figcaption>
        </div>
      </IdeWindow>
    </figure>
  );
}
