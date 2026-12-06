import { highlightEscapedCode } from "@/lib/syntaxHighlight";

export interface MarkdownHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function toHeadingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function renderInline(text: string): string {
  let out = escapeHtml(text);

  // Inline code
  out = out.replace(/`([^`]+)`/g, "<code>$1</code>");

  // Bold & italic
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");

  // Safe links (http, https, or relative /)
  out = out.replace(
    /\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g,
    '<a href="$2" class="text-indigo-600 underline decoration-indigo-600/30 underline-offset-2 hover:text-indigo-700 dark:text-sky-400 dark:hover:text-sky-300" target="_blank" rel="noopener noreferrer">$1</a>'
  );

  return out;
}

export function extractMarkdownHeadings(markdown: string): MarkdownHeading[] {
  const headings: MarkdownHeading[] = [];
  const lines = markdown.replace(/```[\s\S]*?```/g, "").split("\n");

  for (const line of lines) {
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      const text = h2[1].trim();
      headings.push({ id: toHeadingId(text), text, level: 2 });
      continue;
    }
    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      const text = h3[1].trim();
      headings.push({ id: toHeadingId(text), text, level: 3 });
    }
  }

  return headings;
}

/**
 * Zero-dependency, XSS-safe Markdown renderer tailored for the
 * Stripe Docs × React.dev article layout.
 */
export function renderMarkdownToHtml(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const html: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // 1. Fenced code blocks
    const fenceMatch = line.match(/^```([a-zA-Z0-9_-]*)\s*$/);
    if (fenceMatch) {
      const lang = (fenceMatch[1] || "code").toUpperCase();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      const escapedCode = escapeHtml(codeLines.join("\n"));
      const codeHtml =
        lang === "DIAGRAM" || lang === "TEXT"
          ? escapedCode
          : highlightEscapedCode(escapedCode);
      html.push(
        `<div class="code-block-wrapper"><div class="code-header"><div class="code-header-left"><span class="code-lang-pill">${escapeHtml(lang)}</span></div><div class="code-header-right"><button type="button" class="copy-btn"><span class="copy-label">Copy</span></button></div></div><pre class="code-pre"><code class="code-body">${codeHtml}</code></pre></div>`
      );
      continue;
    }

    // 2. Callout blocks: > [!PITFALL] / > [!INVARIANT] / > [!NOTE] / > [!TIP]
    const calloutMatch = line.match(/^>\s*\[!(PITFALL|INVARIANT|NOTE|TIP|WARNING)\]\s*(.*)$/i);
    if (calloutMatch) {
      const kind = calloutMatch[1].toUpperCase();
      const customTitle = calloutMatch[2]?.trim();
      const bodyLines: string[] = [];
      i++;
      while (i < lines.length && lines[i].startsWith(">")) {
        bodyLines.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }

      const cssClass =
        kind === "PITFALL" || kind === "WARNING"
          ? "callout-warning"
          : kind === "INVARIANT" || kind === "TIP"
            ? "callout-tip"
            : "callout-info";

      const label =
        customTitle ||
        (kind === "PITFALL"
          ? "Pitfall to Avoid"
          : kind === "INVARIANT"
            ? "Production Invariant"
            : kind === "TIP"
              ? "Pro Tip"
              : "Engineering Note");

      html.push(
        `<div class="${cssClass}"><p class="font-mono text-[11px] font-bold uppercase tracking-wider mb-1">${escapeHtml(label)}</p><p>${renderInline(bodyLines.join(" "))}</p></div>`
      );
      continue;
    }

    // 3. Standard blockquote
    if (line.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].startsWith(">")) {
        quoteLines.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      html.push(
        `<blockquote class="my-4 border-l-2 border-indigo-500 pl-4 italic text-slate-600 dark:text-slate-400">${renderInline(quoteLines.join(" "))}</blockquote>`
      );
      continue;
    }

    // 4. Headings
    const h1 = line.match(/^#\s+(.+)$/);
    if (h1) {
      html.push(`<h1 class="chapter-title">${renderInline(h1[1].trim())}</h1>`);
      i++;
      continue;
    }
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      const text = h2[1].trim();
      html.push(`<h2 id="${toHeadingId(text)}">${renderInline(text)}</h2>`);
      i++;
      continue;
    }
    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      const text = h3[1].trim();
      html.push(`<h3 id="${toHeadingId(text)}">${renderInline(text)}</h3>`);
      i++;
      continue;
    }

    // 5. Horizontal rule
    if (/^---+$/.test(line.trim())) {
      html.push('<hr class="divider" />');
      i++;
      continue;
    }

    // 6. Tables
    if (line.includes("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1])) {
      const headerCells = line
        .split("|")
        .map((c) => c.trim())
        .filter(Boolean);
      i += 2; // skip header + separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes("|")) {
        const cells = lines[i]
          .split("|")
          .map((c) => c.trim())
          .filter(Boolean);
        if (cells.length > 0) rows.push(cells);
        i++;
      }
      const thead = `<thead><tr>${headerCells.map((c) => `<th>${renderInline(c)}</th>`).join("")}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join("")}</tr>`)
        .join("")}</tbody>`;
      html.push(`<div class="table-container"><table>${thead}${tbody}</table></div>`);
      continue;
    }

    // 7. Unordered list
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^[-*]\s+/, ""));
        i++;
      }
      html.push(`<ul>${items.map((it) => `<li>${renderInline(it)}</li>`).join("")}</ul>`);
      continue;
    }

    // 8. Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s+/, ""));
        i++;
      }
      html.push(`<ol>${items.map((it) => `<li>${renderInline(it)}</li>`).join("")}</ol>`);
      continue;
    }

    // 9. Empty line
    if (!line.trim()) {
      i++;
      continue;
    }

    // 10. Paragraph
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,3}\s|```|>|[-*]\s|\d+\.\s|---+$)/.test(lines[i])
    ) {
      paraLines.push(lines[i]);
      i++;
    }
    html.push(`<p>${renderInline(paraLines.join(" "))}</p>`);
  }

  return html.join("\n");
}
