// Safe markdown → HTML for the shared context pages. Escapes HTML first, then
// applies a small subset: headings, lists, tables, links, emphasis, code.

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function safeHref(raw: string) {
  const href = raw.trim();
  if (href.startsWith("/") && !href.startsWith("//")) {
    return href;
  }
  if (/^https?:\/\//i.test(href)) {
    return href;
  }
  if (href.startsWith("mailto:")) {
    return href;
  }
  return null;
}

function renderInline(value: string) {
  let html = escapeHtml(value);
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/(^|[^*])\*(?!\*)(.+?)\*(?!\*)/g, "$1<em>$2</em>");
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, text: string, href: string) => {
    const safe = safeHref(href.replaceAll("&amp;", "&"));
    if (!safe) {
      return text;
    }
    const external = /^https?:\/\//i.test(safe);
    const extra = external ? ' target="_blank" rel="noreferrer"' : "";
    return `<a href="${escapeHtml(safe)}"${extra}>${text}</a>`;
  });
  return html;
}

function isTableSeparator(line: string) {
  return /^\|?[\s:|-]+\|[\s:|-]*\|?$/.test(line.trim()) && line.includes("-");
}

function splitTableRow(line: string) {
  return line
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((cell) => cell.trim());
}

export function contextMarkdownToHtml(markdown: string) {
  const lines = markdown.split(/\r?\n/);
  const out: string[] = [];
  let i = 0;
  let paragraph: string[] = [];
  let listType: "ul" | "ol" | null = null;
  let inCode = false;
  let codeLines: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      out.push(`<p>${renderInline(paragraph.join(" "))}</p>`);
      paragraph = [];
    }
  };

  const closeList = () => {
    if (listType) {
      out.push(listType === "ul" ? "</ul>" : "</ol>");
      listType = null;
    }
  };

  while (i < lines.length) {
    const raw = lines[i] ?? "";
    const stripped = raw.trim();

    if (inCode) {
      if (stripped.startsWith("```")) {
        out.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
        inCode = false;
        codeLines = [];
      } else {
        codeLines.push(raw);
      }
      i += 1;
      continue;
    }

    if (stripped.startsWith("```")) {
      flushParagraph();
      closeList();
      inCode = true;
      i += 1;
      continue;
    }

    if (!stripped) {
      flushParagraph();
      closeList();
      i += 1;
      continue;
    }

    if (stripped === "---") {
      flushParagraph();
      closeList();
      out.push("<hr />");
      i += 1;
      continue;
    }

    if (stripped.startsWith("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1] ?? "")) {
      flushParagraph();
      closeList();
      const headers = splitTableRow(stripped);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && (lines[i] ?? "").trim().startsWith("|")) {
        rows.push(splitTableRow(lines[i] ?? ""));
        i += 1;
      }
      out.push("<table><thead><tr>");
      for (const header of headers) {
        out.push(`<th>${renderInline(header)}</th>`);
      }
      out.push("</tr></thead><tbody>");
      for (const row of rows) {
        out.push("<tr>");
        for (let c = 0; c < headers.length; c += 1) {
          out.push(`<td>${renderInline(row[c] ?? "")}</td>`);
        }
        out.push("</tr>");
      }
      out.push("</tbody></table>");
      continue;
    }

    const heading = stripped.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      flushParagraph();
      closeList();
      const level = heading[1].length;
      out.push(`<h${level}>${renderInline(heading[2])}</h${level}>`);
      i += 1;
      continue;
    }

    const ul = stripped.match(/^[-*]\s+(.+)$/);
    if (ul) {
      flushParagraph();
      if (listType !== "ul") {
        closeList();
        out.push("<ul>");
        listType = "ul";
      }
      out.push(`<li>${renderInline(ul[1])}</li>`);
      i += 1;
      continue;
    }

    const ol = stripped.match(/^\d+\.\s+(.+)$/);
    if (ol) {
      flushParagraph();
      if (listType !== "ol") {
        closeList();
        out.push("<ol>");
        listType = "ol";
      }
      out.push(`<li>${renderInline(ol[1])}</li>`);
      i += 1;
      continue;
    }

    if (stripped.startsWith("> ")) {
      flushParagraph();
      closeList();
      out.push(`<blockquote><p>${renderInline(stripped.slice(2))}</p></blockquote>`);
      i += 1;
      continue;
    }

    closeList();
    paragraph.push(stripped);
    i += 1;
  }

  if (inCode) {
    out.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
  }
  flushParagraph();
  closeList();
  return out.join("\n");
}
