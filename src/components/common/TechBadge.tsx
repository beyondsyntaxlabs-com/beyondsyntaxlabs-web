import type { ReactNode } from "react";

export type TechBadgeVariant =
  | "violet"
  | "emerald"
  | "amber"
  | "rose"
  | "blue"
  | "zinc";

interface TechBadgeProps {
  children: ReactNode;
  variant?: TechBadgeVariant;
  size?: "xs" | "sm";
  icon?: ReactNode;
  className?: string;
}

const variantStyles: Record<TechBadgeVariant, string> = {
  violet:
    "border-violet-500/20 bg-violet-50 text-violet-700 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-300",
  emerald:
    "border-emerald-500/20 bg-emerald-50 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300",
  amber:
    "border-amber-500/20 bg-amber-50 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-300",
  rose:
    "border-rose-500/20 bg-rose-50 text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-300",
  blue:
    "border-sky-500/20 bg-sky-50 text-sky-700 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-300",
  zinc:
    "border-zinc-200 bg-zinc-100 text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300",
};

export function TechBadge({
  children,
  variant = "violet",
  size = "xs",
  icon,
  className = "",
}: TechBadgeProps) {
  const sizeClasses =
    size === "xs"
      ? "px-1.5 py-0.5 text-[10px]"
      : "px-2 py-0.5 text-[11px]";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded font-mono font-bold tracking-tight border ${variantStyles[variant]} ${sizeClasses} ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
