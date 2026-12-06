import type { ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";

interface LearnCardProps {
  title?: string;
  items: string[];
  footer?: ReactNode;
  className?: string;
}

/**
 * React.dev-inspired "You will learn" summary card.
 * Keeps long-form engineering articles scannable and sets clear expectations.
 */
export function LearnCard({
  title = "You will learn",
  items,
  footer,
  className = "",
}: LearnCardProps) {
  return (
    <div
      className={`rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/60 ${className}`}
    >
      <p className="text-xs font-bold tracking-tight text-slate-900 dark:text-white">
        {title}
      </p>
      <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <CheckCircle2
              size={13}
              className="mt-0.5 shrink-0 text-indigo-600 dark:text-sky-400"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      {footer && (
        <div className="mt-3 border-t border-slate-200/80 pt-2.5 dark:border-slate-800">
          {footer}
        </div>
      )}
    </div>
  );
}
