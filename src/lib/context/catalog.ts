import { BUNDLED_CONTEXT_FILES } from "@/lib/context/bundled";

export type ContextFileMeta = {
  path: string;
  title: string;
  owner: string | null;
  lastUpdated: string | null;
  purpose: string | null;
  folder: string;
};

export type ContextFile = ContextFileMeta & {
  markdown: string;
};

const HEADER_FIELD = /^\s*-\s+\*\*(Owner|Last updated|Purpose):\*\*\s*(.+?)\s*$/i;

function folderFor(filePath: string) {
  const slash = filePath.lastIndexOf("/");
  return slash === -1 ? "" : filePath.slice(0, slash);
}

export function parseContextHeader(markdown: string): Omit<ContextFileMeta, "path" | "folder"> {
  const lines = markdown.split(/\r?\n/);
  let title = "Untitled";
  let owner: string | null = null;
  let lastUpdated: string | null = null;
  let purpose: string | null = null;

  for (const line of lines) {
    const heading = line.match(/^#\s+(.+)$/);
    if (heading && title === "Untitled") {
      title = heading[1].trim();
      continue;
    }
    const field = line.match(HEADER_FIELD);
    if (!field) {
      if (line.startsWith("#") && title !== "Untitled") {
        break;
      }
      continue;
    }
    const key = field[1].toLowerCase();
    const value = field[2].trim();
    if (key === "owner") owner = value;
    if (key === "last updated") lastUpdated = value;
    if (key === "purpose") purpose = value;
  }

  return { title, owner, lastUpdated, purpose };
}

export function normalizeContextPath(raw: unknown): string | null {
  if (typeof raw !== "string") {
    return null;
  }
  let value = raw.trim().replaceAll("\\", "/");
  if (value.startsWith("context/")) {
    value = value.slice("context/".length);
  }
  if (!value || value.startsWith("/") || value.includes("..") || value.includes("\0")) {
    return null;
  }
  if (!value.endsWith(".md")) {
    value = `${value}.md`;
  }
  if (!/^[A-Za-z0-9._/-]+\.md$/.test(value)) {
    return null;
  }
  return value;
}

export function listContextFiles(): ContextFileMeta[] {
  return Object.keys(BUNDLED_CONTEXT_FILES)
    .sort((a, b) => a.localeCompare(b))
    .map((filePath) => ({
      path: filePath,
      folder: folderFor(filePath),
      ...parseContextHeader(BUNDLED_CONTEXT_FILES[filePath] ?? ""),
    }));
}

export function getContextFile(rawPath: unknown): ContextFile | null {
  const filePath = normalizeContextPath(rawPath);
  if (!filePath) {
    return null;
  }
  const markdown = BUNDLED_CONTEXT_FILES[filePath];
  if (typeof markdown !== "string") {
    return null;
  }
  return {
    path: filePath,
    folder: folderFor(filePath),
    markdown,
    ...parseContextHeader(markdown),
  };
}

export function contextHref(filePath: string) {
  return `/context/${filePath.replace(/\.md$/, "")}`;
}

/** Drop the title and Owner/Last updated/Purpose lines the page already shows. */
export function stripContextHeader(markdown: string) {
  const lines = markdown.split(/\r?\n/);
  let index = 0;
  if (lines[index]?.startsWith("# ")) {
    index += 1;
  }
  while (index < lines.length && lines[index]?.trim() === "") {
    index += 1;
  }
  while (
    index < lines.length &&
    /^\s*-\s+\*\*(Owner|Last updated|Purpose):\*\*/i.test(lines[index] ?? "")
  ) {
    index += 1;
  }
  while (index < lines.length && lines[index]?.trim() === "") {
    index += 1;
  }
  return lines.slice(index).join("\n");
}
