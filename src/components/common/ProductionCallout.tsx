import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2, Flame, Lightbulb, TriangleAlert } from "lucide-react";

export type CalloutVariant = "disaster" | "invariant" | "insight" | "warning";

interface ProductionCalloutProps {
  variant?: CalloutVariant;
  title: string;
  children: ReactNode;
  className?: string;
}

const variantConfig: Record<
  CalloutVariant,
  {
    icon: typeof AlertCircle;
    borderColor: string;
    bgColor: string;
    titleColor: string;
    badgeText: string;
  }
> = {
  disaster: {
    icon: Flame,
    borderColor: "border-rose-500/30 dark:border-rose-500/20",
    bgColor: "bg-rose-50/60 dark:bg-rose-500/10",
    titleColor: "text-rose-800 dark:text-rose-300",
    badgeText: "The Disaster / Anti-Pattern",
  },
  invariant: {
    icon: CheckCircle2,
    borderColor: "border-emerald-500/30 dark:border-emerald-500/20",
    bgColor: "bg-emerald-50/60 dark:bg-emerald-500/10",
    titleColor: "text-emerald-800 dark:text-emerald-300",
    badgeText: "The Production Invariant",
  },
  insight: {
    icon: Lightbulb,
    borderColor: "border-violet-500/30 dark:border-violet-500/20",
    bgColor: "bg-violet-50/60 dark:bg-violet-500/10",
    titleColor: "text-violet-800 dark:text-violet-300",
    badgeText: "First-Principles Insight",
  },
  warning: {
    icon: TriangleAlert,
    borderColor: "border-amber-500/30 dark:border-amber-500/20",
    bgColor: "bg-amber-50/60 dark:bg-amber-500/10",
    titleColor: "text-amber-800 dark:text-amber-300",
    badgeText: "Architectural Caution",
  },
};

export function ProductionCallout({
  variant = "disaster",
  title,
  children,
  className = "",
}: ProductionCalloutProps) {
  const config = variantConfig[variant];
  const Icon = config.icon;

  return (
    <aside
      className={`rounded-xl border ${config.borderColor} ${config.bgColor} p-4 text-xs leading-relaxed ${className}`}
    >
      <div className="flex items-center gap-2">
        <Icon size={14} className={config.titleColor} />
        <span
          className={`font-mono text-[10px] font-bold uppercase tracking-wider ${config.titleColor}`}
        >
          {config.badgeText}
        </span>
      </div>

      <h4 className={`mt-1 font-bold text-sm ${config.titleColor}`}>{title}</h4>

      <div className="mt-1.5 text-zinc-700 dark:text-zinc-300 space-y-2">
        {children}
      </div>
    </aside>
  );
}
