"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, CheckCircle2, Minus } from "lucide-react";

type Topic = "html" | "javascript" | "dom" | "react";
const articleLinks: Record<Topic, { href: string; title: string }> = {
  html: { href: "/articles/why-html-exists", title: "Why HTML Exists" },
  javascript: { href: "/articles/why-javascript-exists", title: "Why JavaScript Exists" },
  dom: { href: "/articles/why-dom-exists", title: "Why the DOM Exists" },
  react: { href: "/articles/why-react-exists", title: "Why React Exists" },
};

export function SolutionLab({ topic }: { topic: Topic }) {
  const [inventoryQuantity, setInventoryQuantity] = useState(150);
  const isAvailable = inventoryQuantity > 0;
  const article = articleLinks[topic];
  function recordSale() {
    setInventoryQuantity((value) => Math.max(0, value - 5));
  }

  return (
    <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xl transition-all sm:p-8 dark:border-emerald-300/20 dark:bg-[#0b1020] dark:shadow-[0_24px_70px_-30px_rgba(16,185,129,0.36)]">
      <Link
        href={article.href}
        className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-emerald-700 transition-colors hover:text-emerald-800 dark:text-emerald-300 dark:hover:text-emerald-200"
      >
        <ArrowLeft size={15} /> Back to {article.title}
      </Link>
      <p className="mt-8 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
        Live solution demo
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
        Inventory stays synchronized
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        Record a sale below. The inventory value and availability message are both derived from the same current value.
      </p>

      <main className="mt-8 max-w-md rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6 shadow-sm dark:border-emerald-300/15 dark:bg-emerald-400/[0.04]">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
          DEL-WH-001 · Okhla Warehouse
        </p>
        <h2 className="mt-2 text-xl font-bold text-zinc-950 dark:text-white">Dell Latitude 5450</h2>
        <div className="mt-5 flex items-end justify-between rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-black/20">
          <div>
            <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">Available inventory</p>
            <p className="mt-1 text-3xl font-black text-zinc-950 dark:text-white">{inventoryQuantity}</p>
          </div>
          <p
            className={`rounded-full px-3 py-1 font-mono text-xs font-bold ${
              isAvailable
                ? "border border-emerald-500/20 bg-emerald-100 text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/15 dark:text-emerald-200"
                : "border border-rose-500/20 bg-rose-100 text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/15 dark:text-rose-200"
            }`}
          >
            {isAvailable ? "In stock" : "Out of stock"}
          </p>
        </div>
        <button
          type="button"
          disabled={!isAvailable}
          onClick={recordSale}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-emerald-300 dark:text-slate-950 dark:hover:bg-emerald-200"
        >
          <Minus size={16} /> Record sale of 5
        </button>
        <p className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-300/40 bg-emerald-100/60 p-3 text-xs font-medium text-emerald-950 dark:border-emerald-300/20 dark:bg-emerald-400/10 dark:text-emerald-100">
          <CheckCircle2 size={16} className="text-emerald-700 dark:text-emerald-400 shrink-0" />
          <span>The inventory count and availability status update together.</span>
        </p>
      </main>
    </section>
  );
}
