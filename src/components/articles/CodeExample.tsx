"use client";

import { useState } from "react";
import { Check, ChevronDown, ChevronUp, Copy } from "lucide-react";

type CodeExampleProps = { code: string; fileName: string };

export function CodeExample({ code, fileName }: CodeExampleProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  async function copyCode() {
    await navigator.clipboard.writeText(code);
    setIsCopied(true);
    window.setTimeout(() => setIsCopied(false), 1800);
  }

  return (
    <div className="my-8 overflow-hidden rounded-2xl border border-cyan-300/15 bg-[#0b1020] shadow-[0_24px_70px_-30px_rgba(6,182,212,0.38)]">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#10182d] px-4 py-3">
        <div className="flex items-center gap-3"><span className="flex gap-1.5"><span className="size-2.5 rounded-full bg-rose-400/80" /><span className="size-2.5 rounded-full bg-amber-300/80" /><span className="size-2.5 rounded-full bg-emerald-400/80" /></span><code className="text-sm text-cyan-200">{fileName}</code></div>
        <div className="flex items-center gap-1">
          <button type="button" onClick={copyCode} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-zinc-400 hover:bg-white/10 hover:text-white"><>{isCopied ? <Check size={14} /> : <Copy size={14} />}</> {isCopied ? "Copied" : "Copy"}</button>
          <button type="button" onClick={() => setIsCollapsed((value) => !value)} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-zinc-400 hover:bg-white/10 hover:text-white">{isCollapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}{isCollapsed ? "Expand" : "Collapse"}</button>
        </div>
      </div>
      {!isCollapsed && <pre className="overflow-x-auto bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.16),transparent_36%)] py-5 text-sm leading-7"><code>{code.split("\n").map((line, index) => <span key={`${line}-${index}`} className="flex min-w-max"><span className="w-12 shrink-0 select-none border-r border-white/5 pr-4 text-right text-zinc-600">{index + 1}</span><span className="pl-5 pr-8 text-zinc-200">{highlightLine(line)}</span></span>)}</code></pre>}
    </div>
  );
}

function highlightLine(line: string) {
  return line.split(/(\b(?:let|const|function|if|return)\b|\b\d+\b|"[^"]*"|'[^']*'|\b(?:number|string|boolean)\b|\b(?:document|String)\b|[{}()[\].;=])/g).filter(Boolean).map((part, index) => {
    let className = "text-zinc-200";
    if (/^(let|const|function|if|return)$/.test(part)) className = "text-fuchsia-300";
    else if (/^\d+$/.test(part)) className = "text-orange-300";
    else if (/^("[^"]*"|'[^']*')$/.test(part)) className = "text-emerald-300";
    else if (/^(number|string|boolean)$/.test(part)) className = "text-sky-300";
    else if (/^(document|String)$/.test(part)) className = "text-cyan-300";
    else if (/^[{}()[\].;=]$/.test(part)) className = "text-zinc-500";
    return <span key={`${part}-${index}`} className={className}>{part}</span>;
  });
}
