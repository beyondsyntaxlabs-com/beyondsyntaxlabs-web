import { ArrowUpRight, CheckCircle2, Code2 } from "lucide-react";
import { IdeWindow, TechBadge } from "@/components/common";

const repositoryUrl = "https://github.com/beyondsyntaxlabs-com/beyondsyntaxlabs-web";

export function SolutionVisual({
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
          <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 size={13} />
            <span>Production Solution</span>
          </span>
        }
        headerRight={
          <TechBadge variant="emerald" size="xs">
            Invariant Verified
          </TechBadge>
        }
      >
        <div className="grid gap-3 p-4 sm:grid-cols-[1.1fr_.9fr] text-xs">
          <div className="rounded-lg border border-emerald-300/60 bg-emerald-50/50 p-3.5 dark:border-emerald-400/20 dark:bg-emerald-400/[0.03]">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
              Resolved State
            </p>
            <p className="mt-1 font-bold text-zinc-950 dark:text-white">{title}</p>
            <div className="mt-3 rounded border border-emerald-300 bg-emerald-100/70 p-2.5 text-xs text-emerald-950 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200">
              Deterministic synchronization restored across all replicas.
            </div>
          </div>
          <figcaption className="flex flex-col justify-between gap-3 rounded-lg bg-zinc-50/50 p-3.5 dark:bg-white/[0.01]">
            <p className="leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>
            <div className="flex flex-wrap gap-2">
              <a
                href={href}
                className="inline-flex items-center gap-1 rounded-md bg-emerald-700 px-3 py-1.5 font-mono text-xs font-semibold text-white shadow-xs transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                <span>Run Solution</span>
                <ArrowUpRight size={11} />
              </a>
              <a
                href={repositoryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 font-mono text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10"
              >
                <Code2 size={12} /> GitHub
              </a>
            </div>
          </figcaption>
        </div>
      </IdeWindow>
    </figure>
  );
}
