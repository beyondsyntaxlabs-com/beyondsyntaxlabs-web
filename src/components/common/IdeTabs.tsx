"use client";

import type { ReactNode } from "react";

export interface TabItem {
  id: string;
  label: string;
  count?: number | string;
  icon?: ReactNode;
}

interface IdeTabsProps {
  tabs: readonly TabItem[] | TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
  variant?: "pill" | "file";
}

export function IdeTabs({
  tabs,
  activeId,
  onChange,
  className = "",
  variant = "pill",
}: IdeTabsProps) {
  if (variant === "file") {
    return (
      <div
        className={`flex items-center overflow-x-auto border-b border-zinc-200 bg-zinc-100/70 px-2 text-xs dark:border-white/5 dark:bg-[#18191c] ${className}`}
        role="tablist"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(tab.id)}
              className={`flex items-center gap-2 border-b-2 px-3.5 py-2 font-mono text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? "border-violet-600 bg-white text-zinc-950 dark:border-violet-500 dark:bg-[#1e1f22] dark:text-white"
                  : "border-transparent text-zinc-600 hover:bg-zinc-200/50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-zinc-200"
              }`}
            >
              {tab.icon && <span className="shrink-0">{tab.icon}</span>}
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span
                  className={`rounded px-1.5 py-0.2 text-[9px] font-bold ${
                    isActive
                      ? "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300"
                      : "bg-zinc-200/60 text-zinc-600 dark:bg-white/10 dark:text-zinc-400"
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className={`flex flex-wrap items-center gap-1 ${className}`}
      role="tablist"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`flex items-center gap-2 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-all cursor-pointer ${
              isActive
                ? "bg-indigo-600 text-white shadow-xs dark:bg-sky-500 dark:text-slate-950"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
            }`}
          >
            {tab.icon && <span className="shrink-0">{tab.icon}</span>}
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span
                className={`rounded px-1.5 py-0.2 text-[10px] ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-zinc-200/60 text-zinc-600 dark:bg-white/10 dark:text-zinc-400"
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
