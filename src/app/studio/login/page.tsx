"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Lock, ShieldCheck } from "lucide-react";
import { Container } from "@/components/common";

export default function StudioLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Sign-in failed.");
        setLoading(false);
        return;
      }

      router.push("/studio");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
      setLoading(false);
    }
  }

  return (
    <Container className="flex min-h-[72vh] items-center justify-center py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-sky-500/15 dark:text-sky-400">
            <Lock size={17} />
          </span>
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-sky-400">
              Restricted Access
            </p>
            <h1 className="text-lg font-extrabold tracking-tight text-slate-950 dark:text-white">
              Article Studio Sign In
            </h1>
          </div>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          Only authorized Admins and Authors can create, edit, and publish engineering articles.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="studio-email"
              className="block font-mono text-[11px] font-semibold text-slate-700 dark:text-slate-300"
            >
              Email
            </label>
            <input
              id="studio-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@beyondsyntaxlabs.com"
              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs text-slate-950 outline-none transition-colors focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="studio-password"
              className="block font-mono text-[11px] font-semibold text-slate-700 dark:text-slate-300"
            >
              Password
            </label>
            <input
              id="studio-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs text-slate-950 outline-none transition-colors focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-rose-300/70 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-all hover:bg-indigo-700 disabled:opacity-60 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 cursor-pointer"
          >
            {loading ? "Signing in..." : "Sign In to Studio"}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 text-[11px] dark:border-slate-800">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            <ArrowLeft size={12} /> Back to site
          </Link>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
            <ShieldCheck size={12} /> RBAC Protected
          </span>
        </div>
      </div>
    </Container>
  );
}
