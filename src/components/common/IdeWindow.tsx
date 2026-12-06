import type { ReactNode } from "react";

interface IdeWindowProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  trafficLights?: boolean;
  headerRight?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function IdeWindow({
  title,
  subtitle,
  trafficLights = true,
  headerRight,
  children,
  className = "",
  bodyClassName = "",
}: IdeWindowProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xs dark:border-white/10 dark:bg-[#1e1f22] ${className}`}
    >
      {/* JetBrains IDE Window Chrome Header */}
      {(title || trafficLights || headerRight) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 bg-zinc-50/80 px-4 py-2.5 text-xs dark:border-white/5 dark:bg-[#2b2d30]">
          <div className="flex items-center gap-3 truncate">
            {trafficLights && (
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-[#ff5f56]" />
                <span className="size-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="size-2.5 rounded-full bg-[#27c93f]" />
              </div>
            )}
            {title && (
              <div className="flex items-center gap-2 truncate font-mono text-xs font-semibold text-zinc-900 dark:text-white">
                {title}
              </div>
            )}
            {subtitle && (
              <span className="hidden sm:inline font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                {subtitle}
              </span>
            )}
          </div>

          {headerRight && (
            <div className="flex items-center gap-3 shrink-0 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              {headerRight}
            </div>
          )}
        </div>
      )}

      {/* Window Body */}
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}
