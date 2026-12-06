"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Minus } from "lucide-react";

type Topic = "html" | "javascript" | "dom" | "react";
const labels: Record<
  Topic,
  { title: string; description: string; articleHref: string; articleTitle: string }
> = {
  html: {
    title: "A product without meaningful structure",
    description: "Use this small Beyond Retail scenario to see the product information that HTML needs to describe.",
    articleHref: "/articles/why-html-exists",
    articleTitle: "Why HTML Exists",
  },
  javascript: {
    title: "A product page without behavior",
    description: "Use this scenario to see why a customer action must update the page information.",
    articleHref: "/articles/why-javascript-exists",
    articleTitle: "Why JavaScript Exists",
  },
  dom: {
    title: "Data changed, but the page did not",
    description: "Use this scenario to see why JavaScript needs a page model to update the visible stock value.",
    articleHref: "/articles/why-dom-exists",
    articleTitle: "Why the DOM Exists",
  },
  react: {
    title: "Manual updates lose synchronization",
    description: "Use this scenario to see why a changing inventory value must keep every related UI element aligned.",
    articleHref: "/articles/why-react-exists",
    articleTitle: "Why React Exists",
  },
};

export function ProblemLab({ topic }: { topic: Topic }) {
  const [inventoryQuantity, setInventoryQuantity] = useState(150);
  const content = labels[topic];
  const isAvailable = inventoryQuantity > 0;
  function recordSale() {
    setInventoryQuantity((value) => Math.max(0, value - 5));
  }

  return (
    <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xl transition-all sm:p-8 dark:border-cyan-300/20 dark:bg-[#0b1020] dark:shadow-[0_24px_70px_-30px_rgba(6,182,212,0.38)]">
      <Link
        href={content.articleHref}
        className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-cyan-700 transition-colors hover:text-cyan-800 dark:text-cyan-300 dark:hover:text-cyan-200"
      >
        <ArrowLeft size={15} /> Back to {content.articleTitle}
      </Link>
      <p className="mt-8 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
        Live problem demo
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
        {content.title}
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {content.description}
      </p>

      <main className="mt-8 max-w-md rounded-2xl border border-zinc-200 bg-zinc-50 p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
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
                ? "border border-cyan-500/20 bg-cyan-100 text-cyan-800 dark:border-cyan-400/20 dark:bg-cyan-400/15 dark:text-cyan-200"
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
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-cyan-700 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-cyan-300 dark:text-slate-950 dark:hover:bg-cyan-200"
        >
          <Minus size={16} /> Record sale of 5
        </button>
        <p className="mt-5 rounded-xl border border-cyan-300/40 bg-cyan-50 p-3 text-xs font-medium text-cyan-900 dark:border-cyan-300/20 dark:bg-cyan-400/10 dark:text-cyan-100">
          The challenge is keeping every affected part of a larger application synchronized with this changing value.
        </p>
      </main>
    </section>
  );
}
