import type { ReactNode } from "react";

type EntityCardProps = {
  entityId: string;
  entityName: string;
  description: string;
  icon: ReactNode;
};

export function EntityCard({ entityId, entityName, description, icon }: EntityCardProps) {
  return (
    <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:border-cyan-400 hover:shadow-md dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-300/30 dark:hover:bg-white/[0.05]">
      <div className="mb-4 flex items-center justify-between">
        <span className="grid size-10 place-items-center rounded-xl bg-cyan-50 text-cyan-600 dark:bg-cyan-400/10 dark:text-cyan-300">
          {icon}
        </span>
        <code className="font-mono text-xs text-zinc-500">{entityId}</code>
      </div>
      <h3 className="font-semibold text-zinc-950 dark:text-white">{entityName}</h3>
      <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{description}</p>
    </article>
  );
}
