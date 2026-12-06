"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";

const projectTypes = [
  "Microservices & Backend (Java / Spring)",
  "Full-Stack Web App (React / Next.js)",
  "AI & Agentic Automation",
  "Cloud, DevOps & Architecture Review",
  "End-to-End MVP / Product Build",
] as const;

export function ProjectInquiryForm({ compact = false }: { compact?: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState<string>(projectTypes[0]);
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const subject = encodeURIComponent(`[Project Inquiry] ${projectType} — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nProject Type: ${projectType}\n\nProject Details:\n${details || "(No additional notes provided)"}`
    );

    window.location.href = `mailto:beyondsyntaxlabs@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 text-center dark:border-emerald-500/30 dark:bg-emerald-500/10">
        <CheckCircle2 size={22} className="mx-auto text-emerald-600 dark:text-emerald-400" />
        <p className="mt-2 text-sm font-bold text-slate-950 dark:text-white">
          Inquiry Ready in Your Mail Client
        </p>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
          Your project brief has been pre-filled for{" "}
          <span className="font-mono font-semibold">beyondsyntaxlabs@gmail.com</span>. We typically respond within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setDetails("");
          }}
          className="mt-4 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-[#111827] ${
        compact ? "p-4.5 space-y-3" : "p-6 space-y-4"
      }`}
    >
      <div>
        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-sky-400">
          Start a Conversation
        </p>
        <h3 className="mt-0.5 text-sm font-bold text-slate-950 dark:text-white">
          Tell Us About Your Project
        </h3>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="block font-mono text-[10px] font-semibold uppercase text-slate-500">
            Your Name
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Sharma"
            className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-xs text-slate-950 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block font-mono text-[10px] font-semibold uppercase text-slate-500">
            Work Email
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-xs text-slate-950 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>
      </div>

      <div>
        <label className="block font-mono text-[10px] font-semibold uppercase text-slate-500">
          What Are You Building?
        </label>
        <select
          value={projectType}
          onChange={(e) => setProjectType(e.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-xs text-slate-950 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        >
          {projectTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block font-mono text-[10px] font-semibold uppercase text-slate-500">
          Project Brief &amp; Timeline
        </label>
        <textarea
          rows={compact ? 3 : 4}
          required
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Share your goals, tech stack, or scale challenges..."
          className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs text-slate-950 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:bg-indigo-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 cursor-pointer"
      >
        <Send size={12} />
        <span>Send Project Inquiry</span>
      </button>
    </form>
  );
}
