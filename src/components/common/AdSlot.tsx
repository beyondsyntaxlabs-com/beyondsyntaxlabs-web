import { ArrowUpRight, Megaphone, Sparkles } from "lucide-react";

export type AdSlotVariant = "banner" | "sidebar" | "in-feed" | "compact";

export interface AdSlotProps {
  variant?: AdSlotVariant;
  sponsorName?: string;
  badgeText?: string;
  title?: string;
  description?: string;
  href?: string;
  ctaText?: string;
  className?: string;
}

export function AdSlot({
  variant = "in-feed",
  sponsorName = "Enterprise Cloud & AI Partners",
  badgeText = "Sponsored",
  title = "Accelerate Your High-Throughput Java & Cloud Infrastructure",
  description = "Deploy hardware-sympathetic batch systems, Kafka topologies, and autonomous agents with enterprise observability and sub-millisecond latencies.",
  href = "/contact",
  ctaText = "Partner with Us",
  className = "",
}: AdSlotProps) {
  if (variant === "banner") {
    return (
      <aside
        className={`w-full border-y border-zinc-200/80 bg-gradient-to-r from-violet-50/70 via-indigo-50/50 to-cyan-50/60 px-4 py-3.5 backdrop-blur-md dark:border-white/10 dark:from-violet-950/20 dark:via-zinc-950/40 dark:to-cyan-950/20 ${className}`}
        aria-label="Sponsored announcement"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 sm:flex-row sm:items-center sm:gap-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="flex items-center gap-1 rounded-md border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-violet-700 dark:border-violet-400/30 dark:text-violet-300">
              <Megaphone size={11} className="shrink-0" />
              {badgeText}
            </span>
            <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{title}</span>
            <span className="hidden text-xs text-zinc-500 md:inline">— {description}</span>
          </div>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="inline-flex shrink-0 items-center gap-1 rounded-md bg-zinc-900 px-3 py-1.5 font-mono text-xs font-semibold text-white shadow-sm transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-violet-200"
          >
            <span>{ctaText}</span>
            <ArrowUpRight size={13} />
          </a>
        </div>
      </aside>
    );
  }

  if (variant === "sidebar") {
    return (
      <aside
        className={`rounded-2xl border border-zinc-200/90 bg-gradient-to-b from-white via-zinc-50/80 to-zinc-50/40 p-5 shadow-sm dark:border-white/10 dark:from-zinc-900/90 dark:via-zinc-950 dark:to-zinc-950 ${className}`}
        aria-label="Sponsored content"
      >
        <div className="flex items-center justify-between">
          <span className="rounded-md border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400">
            {badgeText}
          </span>
          <span className="font-mono text-[11px] text-zinc-500">{sponsorName}</span>
        </div>
        <h4 className="mt-3 text-sm font-bold leading-snug text-zinc-950 dark:text-white">{title}</h4>
        <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-semibold text-zinc-900 shadow-sm transition-all hover:border-violet-500 hover:text-violet-700 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-violet-400 dark:hover:bg-violet-500/10"
        >
          <span>{ctaText}</span>
          <ArrowUpRight size={13} />
        </a>
      </aside>
    );
  }

  if (variant === "compact") {
    return (
      <aside
        className={`flex items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-white/80 p-3 shadow-sm dark:border-white/10 dark:bg-zinc-900/50 ${className}`}
        aria-label="Sponsored message"
      >
        <div className="flex items-center gap-2 truncate">
          <span className="shrink-0 rounded bg-violet-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
            {badgeText}
          </span>
          <span className="truncate text-xs font-medium text-zinc-700 dark:text-zinc-300">{title}</span>
        </div>
        <a
          href={href}
          className="shrink-0 font-mono text-xs font-semibold text-violet-600 hover:underline dark:text-violet-400"
        >
          {ctaText} &rarr;
        </a>
      </aside>
    );
  }

  // Default: "in-feed"
  return (
    <aside
      className={`group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 p-4 shadow-xs transition-all hover:border-sky-400/60 dark:border-slate-800 dark:bg-slate-900/50 ${className}`}
      aria-label="Sponsored showcase"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded border border-indigo-500/20 bg-indigo-50 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:border-sky-400/20 dark:bg-sky-500/10 dark:text-sky-300">
              <Sparkles size={11} />
              {badgeText}
            </span>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              {sponsorName}
            </span>
          </div>
          <h3 className="mt-2 text-sm sm:text-base font-bold tracking-tight text-slate-950 dark:text-white">
            {title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {description}
          </p>
        </div>
        <div className="shrink-0">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white shadow-xs transition-all hover:bg-indigo-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            <span>{ctaText}</span>
            <ArrowUpRight size={12} />
          </a>
        </div>
      </div>
    </aside>
  );
}
