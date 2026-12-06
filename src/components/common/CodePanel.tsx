"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export interface CodeTab {
  id: string;
  label: string;
  code: string;
  statusText?: string;
  statusTone?: "success" | "error" | "neutral";
}

interface CodePanelProps {
  tabs: CodeTab[];
  className?: string;
}

/**
 * Stripe Docs-inspired sticky code panel with tab switching and one-click copy.
 */
export function CodePanel({ tabs, className = "" }: CodePanelProps) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "");
  const [copied, setCopied] = useState(false);

  const activeTab = tabs.find((t) => t.id === activeId) ?? tabs[0];
  if (!activeTab) return null;

  async function handleCopy() {
    await navigator.clipboard.writeText(activeTab.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div
      className={`overflow-hidden rounded-xl border border-slate-200 bg-[#0d121f] text-slate-200 shadow-sm dark:border-slate-800 ${className}`}
    >
      {/* Header Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#111827] px-3 py-2">
        <div className="flex items-center gap-1 overflow-x-auto font-mono text-[11px]">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-indigo-600 text-white font-semibold"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex shrink-0 items-center gap-1 rounded px-2 py-1 font-mono text-[10px] text-slate-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
        >
          {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>

      {/* Code Body */}
      <pre className="overflow-x-auto p-3.5 font-mono text-[11px] leading-relaxed text-slate-200">
        <code>{activeTab.code}</code>
      </pre>

      {/* Optional Telemetry / Status Footer */}
      {activeTab.statusText && (
        <div
          className={`border-t border-white/10 px-3.5 py-2 font-mono text-[10px] font-semibold ${
            activeTab.statusTone === "success"
              ? "bg-emerald-500/10 text-emerald-300"
              : activeTab.statusTone === "error"
                ? "bg-rose-500/10 text-rose-300"
                : "bg-white/[0.03] text-slate-400"
          }`}
        >
          {activeTab.statusText}
        </div>
      )}
    </div>
  );
}
